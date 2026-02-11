// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { parseXML } from './xmlParser';
import { generateModule, GeneratedModule } from './typeGenerator';
import { parseGrids } from './gridParser';
import { generateGridColumns } from './gridColumnGenerator';
import { CookerProvider } from './views';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('🎉 [Legacy Cooker] Extension이 활성화되었습니다!');
	console.log('📦 Extension Context:', context.extensionPath);

	// 1. OS 파일탐색기로 XML 파일을 선택하여 TypeScript 타입 생성
	const generateTypesCommand = vscode.commands.registerCommand(
		'legacycooker.generateTypes',
		async (fileUri?: vscode.Uri) => {
			try {
				const xmlFile = fileUri || (await selectXmlFile());

				if (!xmlFile) {
					vscode.window.showWarningMessage('❌ XML 파일을 선택하지 않았습니다.');
					return;
				}

				const xmlContent = fs.readFileSync(xmlFile.fsPath, 'utf-8');
				const parsed = parseXML(xmlContent);

				if (parsed.datasets.length === 0) {
					vscode.window.showWarningMessage('⚠️  Dataset을 찾을 수 없습니다.');
					return;
				}

				// 타입 생성
				const outputFilename = path.basename(xmlFile.fsPath, '.xml');
				const module = generateModule([parsed], outputFilename, xmlFile.fsPath);

				// 출력 경로 결정
				const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
				if (!workspaceFolder) {
					vscode.window.showErrorMessage('❌ 활성 워크스페이스 폴더가 없습니다.');
					return;
				}

				const outputDir = path.join(workspaceFolder.uri.fsPath, '.legacy-cooker', 'types');
				if (!fs.existsSync(outputDir)) {
					fs.mkdirSync(outputDir, { recursive: true });
				}

				const outputPath = path.join(outputDir, module.filename);
				fs.writeFileSync(outputPath, module.content, 'utf-8');

				// 인덱스 파일 생성 - 기존 파일들도 포함
				// const existingModules = readExistingModules(outputDir);
				// 중복 제거: 새로 생성한 모듈이 이미 있으면 기존 것을 제거하고 새 것으로 교체
				// const existingModulesFiltered = existingModules.filter(
				// 	(m) => m.filename !== module.filename,
				// );
				// const allModules = [...existingModulesFiltered, module];
				// const indexPath = path.join(outputDir, 'index.ts');
				// const indexContent = generateIndexFile(allModules);
				// fs.writeFileSync(indexPath, indexContent, 'utf-8');

				// .gitignore에 .legacy-cooker/ 추가 (git을 사용하는 경우)
				await ensureGitignoreEntry(workspaceFolder.uri.fsPath);

				vscode.window.showInformationMessage(
					`✅ 타입 생성 완료: ${module.filename}`,
				);

				console.log(`📝 타입 생성됨:`);
				console.log(`   파일: ${outputPath}`);
				console.log(`   Dataset 개수: ${parsed.datasets.length}`);
				console.log(`   생성된 인터페이스: ${module.types.length}개`);
			} catch (error) {
				const errorMessage = error instanceof Error ? error.message : '알 수 없는 오류';
				vscode.window.showErrorMessage(`❌ 오류 발생: ${errorMessage}`);
				console.error('Error:', error);
			}
		},
	);

	// 2. 파일 탐색기 우클릭 메뉴를 통한 타입 생성
	const generateTypesFromExplorerCommand = vscode.commands.registerCommand(
		'legacycooker.generateTypesFromExplorer',
		(fileUri: vscode.Uri) => {
			vscode.commands.executeCommand('legacycooker.generateTypes', fileUri);
		},
	);

	// 3. RealGrid 필드/컬럼 정의 생성 (파일 선택 또는 탐색기)
	const generateGridColumnsCommand = vscode.commands.registerCommand(
		'legacycooker.generateGridColumns',
		async (fileUri?: vscode.Uri) => {
			try {
				const xmlFile = fileUri ?? (await selectXmlFile());
				if (!xmlFile) {
					vscode.window.showWarningMessage('❌ XML 파일을 선택하지 않았습니다.');
					return;
				}
				const xmlContent = fs.readFileSync(xmlFile.fsPath, 'utf-8');
				const parsed = parseXML(xmlContent);
				const grids = parseGrids(xmlContent);
				if (grids.length === 0) {
					vscode.window.showWarningMessage('⚠️  Grid(BindDataset)를 찾을 수 없습니다.');
					return;
				}
				const result = generateGridColumns({
					grids,
					datasets: parsed.datasets,
					sourceName: path.basename(xmlFile.fsPath, '.xml'),
				});
				const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
				if (!workspaceFolder) {
					vscode.window.showErrorMessage('❌ 활성 워크스페이스 폴더가 없습니다.');
					return;
				}
				const outputDir = path.join(workspaceFolder.uri.fsPath, '.legacy-cooker', 'grids');
				if (!fs.existsSync(outputDir)) {
					fs.mkdirSync(outputDir, { recursive: true });
				}
				const baseName = path.basename(xmlFile.fsPath, '.xml');
				const outputPath = path.join(outputDir, `${baseName}GridColumns.ts`);
				fs.writeFileSync(outputPath, result.content, 'utf-8');
				await ensureGitignoreEntry(workspaceFolder.uri.fsPath);
				vscode.window.showInformationMessage(
					`✅ RealGrid 필드/컬럼 정의 생성 완료: ${path.basename(outputPath)} (그리드 ${grids.length}개)`,
				);
				console.log(`📝 Grid 컬럼 생성됨: ${outputPath}, export: ${result.exportedNames.join(', ')}`);
			} catch (error) {
				const errMsg = error instanceof Error ? error.message : '알 수 없는 오류';
				vscode.window.showErrorMessage(`❌ 오류 발생: ${errMsg}`);
				console.error('Error:', error);
			}
		},
	);

	const generateGridColumnsFromExplorerCommand = vscode.commands.registerCommand(
		'legacycooker.generateGridColumnsFromExplorer',
		(fileUri: vscode.Uri) => {
			vscode.commands.executeCommand('legacycooker.generateGridColumns', fileUri);
		},
	);

	// 4. 테스트 명령어
	const testCommand = vscode.commands.registerCommand('legacycooker.runTest', async () => {
		try {
			// 테스트는 나중에 구현
			vscode.window.showInformationMessage('✅ 테스트 모듈이 로드될 준비가 되었습니다.');
		} catch (error) {
			vscode.window.showErrorMessage('❌ 테스트 실행 중 오류 발생');
		}
	});

	context.subscriptions.push(
		generateTypesCommand,
		generateTypesFromExplorerCommand,
		generateGridColumnsCommand,
		generateGridColumnsFromExplorerCommand,
		testCommand,
	);

	// 초기 메시지
	vscode.window.showInformationMessage(
		'🚀 [legacycooker] 활성화되었습니다. 마우스 우클릭으로 XML 파일을 선택하세요.',
	);
}

/**
 * types 폴더에서 기존 모듈 파일들을 읽어옵니다.
 * @param typesDir - types 폴더 경로
 * @returns 기존 모듈 배열 (index.ts 제외)
 */
function readExistingModules(typesDir: string): GeneratedModule[] {
	const modules: GeneratedModule[] = [];

	if (!fs.existsSync(typesDir)) {
		return modules;
	}

	const files = fs.readdirSync(typesDir);
	
	for (const file of files) {
		// index.ts는 제외하고, .ts 파일만 처리
		if (file === 'index.ts' || !file.endsWith('.ts')) {
			continue;
		}

		const filePath = path.join(typesDir, file);
		const stats = fs.statSync(filePath);
		
		// 디렉토리가 아닌 파일만 처리
		if (stats.isFile()) {
			modules.push({
				filename: file,
				content: '', // 인덱스 생성에는 filename만 필요
				types: [], // 인덱스 생성에는 filename만 필요
			});
		}
	}

	return modules;
}

/**
 * XML 파일 선택 대화상자를 표시합니다.
 */
async function selectXmlFile(): Promise<vscode.Uri | undefined> {
	const uris = await vscode.window.showOpenDialog({
		canSelectFiles: true,
		canSelectFolders: false,
		filters: { XML: ['xml'] },
		title: 'Miplatform XML 파일 선택',
	});

	return uris?.[0];
}

/**
 * .gitignore 파일에 .legacy-cooker/ 항목이 있는지 확인하고, 없으면 추가합니다.
 * @param workspacePath - 워크스페이스 루트 경로
 */
async function ensureGitignoreEntry(workspacePath: string): Promise<void> {
	const gitignorePath = path.join(workspacePath, '.gitignore');
	const entry = '.legacy-cooker/';

	// .git 폴더가 있는지 확인 (git 저장소인지 확인)
	const gitDir = path.join(workspacePath, '.git');
	if (!fs.existsSync(gitDir)) {
		// git 저장소가 아니면 건너뛰기
		return;
	}

	try {
		// .gitignore 파일이 없으면 생성
		if (!fs.existsSync(gitignorePath)) {
			fs.writeFileSync(gitignorePath, `${entry}\n`, 'utf-8');
			console.log(`✅ .gitignore 파일 생성 및 ${entry} 추가됨`);
			return;
		}

		// .gitignore 파일 읽기
		const gitignoreContent = fs.readFileSync(gitignorePath, 'utf-8');
		const lines = gitignoreContent.split('\n');

		// 이미 항목이 있는지 확인
		const hasEntry = lines.some(
			(line) =>
				line.trim() === entry ||
				line.trim() === '.legacy-cooker' ||
				line.trim().endsWith('/.legacy-cooker') ||
				line.trim().endsWith('/.legacy-cooker/'),
		);

		if (hasEntry) {
			// 이미 있으면 건너뛰기
			return;
		}

		// 항목 추가
		let newContent = gitignoreContent;
		if (!newContent.endsWith('\n') && newContent.length > 0) {
			newContent += '\n';
		}
		newContent += `${entry}\n`;

		fs.writeFileSync(gitignorePath, newContent, 'utf-8');
		console.log(`✅ .gitignore에 ${entry} 추가됨`);
	} catch (error) {
		// .gitignore 파일 수정 실패는 무시 (권한 문제 등)
		console.warn(`⚠️  .gitignore 파일 수정 실패: ${error}`);
	}
}

// This method is called when your extension is deactivated
export function deactivate() {
	console.log('👋 [legacycooker] Extension이 비활성화되었습니다.');
}

export function createTreeView() {
  vscode.window.createTreeView("legacycooker.view", {
    treeDataProvider: new CookerProvider(),
  });
}