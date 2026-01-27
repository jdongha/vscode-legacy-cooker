// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { parseXML } from './xmlParser';
import { generateModule, generateIndexFile } from './typeGenerator';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('🎉 [mi-to-ts] Extension이 활성화되었습니다!');
	console.log('📦 Extension Context:', context.extensionPath);

	// 1. XML 파일을 선택하여 TypeScript 타입 생성
	const generateTypesCommand = vscode.commands.registerCommand(
		'mi-to-ts.generateTypes',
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
				const module = generateModule([parsed], outputFilename);

				// 출력 경로 결정
				const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
				if (!workspaceFolder) {
					vscode.window.showErrorMessage('❌ 활성 워크스페이스 폴더가 없습니다.');
					return;
				}

				const outputDir = path.join(workspaceFolder.uri.fsPath, 'src', 'types');
				if (!fs.existsSync(outputDir)) {
					fs.mkdirSync(outputDir, { recursive: true });
				}

				const outputPath = path.join(outputDir, module.filename);
				fs.writeFileSync(outputPath, module.content, 'utf-8');

				// 인덱스 파일 생성
				const indexPath = path.join(outputDir, 'index.ts');
				const indexContent = generateIndexFile([module]);
				fs.writeFileSync(indexPath, indexContent, 'utf-8');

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
		'mi-to-ts.generateTypesFromExplorer',
		(fileUri: vscode.Uri) => {
			vscode.commands.executeCommand('mi-to-ts.generateTypes', fileUri);
		},
	);

	// 3. 테스트 명령어
	const testCommand = vscode.commands.registerCommand('mi-to-ts.runTest', async () => {
		try {
			// 테스트는 나중에 구현
			vscode.window.showInformationMessage('✅ 테스트 모듈이 로드될 준비가 되었습니다.');
		} catch (error) {
			vscode.window.showErrorMessage('❌ 테스트 실행 중 오류 발생');
		}
	});

	context.subscriptions.push(generateTypesCommand, generateTypesFromExplorerCommand, testCommand);

	// 초기 메시지
	vscode.window.showInformationMessage(
		'🚀 [mi-to-ts] 활성화되었습니다. 마우스 우클릭으로 XML 파일을 선택하세요.',
	);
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

// This method is called when your extension is deactivated
export function deactivate() {
	console.log('👋 [mi-to-ts] Extension이 비활성화되었습니다.');
}
