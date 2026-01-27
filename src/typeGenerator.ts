/**
 * TypeScript 인터페이스 생성 모듈
 * ParsedXML을 TypeScript 인터페이스 코드로 변환합니다.
 */

import { ParsedXML, Dataset, ColInfo } from './xmlParser';
import { mapTypeToTS, toCamelCase, generateJSDoc } from './typeMapper';

export interface GeneratedType {
  name: string;
  code: string;
  datasetId: string;
}

export interface GeneratedModule {
  filename: string;
  content: string;
  types: GeneratedType[];
}

/**
 * TypeScript 인터페이스 이름을 생성합니다.
 * Dataset ID를 기반으로 PascalCase로 변환합니다.
 * 예: ds_SupAsAddrList -> SupAsAddrList
 *     ds_QryGbn -> QryGbn
 * @param datasetId - Dataset ID
 * @returns TypeScript 인터페이스 이름
 */
function generateInterfaceName(datasetId: string): string {
  // ds_ 또는 다른 접두사 제거
  let name = datasetId.replace(/^(ds_|tbl_|tb_|in|out)_?/i, '');

  // 이미 camelCase 또는 PascalCase인 경우 첫 글자만 대문자로
  if (name && name[0] === name[0].toLowerCase()) {
    // camelCase -> PascalCase
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  // 이미 대문자로 시작하면 그대로 사용
  return name;
}

/**
 * 하나의 Dataset을 TypeScript 인터페이스로 변환합니다.
 * @param dataset - Dataset 객체
 * @returns 생성된 인터페이스 코드
 */
function generateInterfaceCode(dataset: Dataset): string {
  const interfaceName = generateInterfaceName(dataset.id);

  if (dataset.columns.length === 0) {
    return `interface ${interfaceName} {\n  [key: string]: any;\n}`;
  }

  const properties = dataset.columns
    .map((col) => {
      const propName = toCamelCase(col.id);
      const tsType = mapTypeToTS(col.type);
      const jsdoc = generateJSDoc(col.id, col.type, col.size);
      return `  ${jsdoc}\n  ${propName}?: ${tsType};`;
    })
    .join('\n');

  return `interface ${interfaceName} {\n${properties}\n}`;
}

/**
 * ParsedXML 객체를 기반으로 TypeScript 타입 정의를 생성합니다.
 * @param parsed - ParsedXML 객체
 * @returns 생성된 타입 배열
 */
export function generateTypes(parsed: ParsedXML): GeneratedType[] {
  return parsed.datasets.map((dataset) => ({
    name: generateInterfaceName(dataset.id),
    code: generateInterfaceCode(dataset),
    datasetId: dataset.id,
  }));
}

/**
 * 여러 ParsedXML을 하나의 모듈로 생성합니다.
 * @param parsedArray - ParsedXML 배열
 * @param filename - 생성할 파일명 (확장자 없음)
 * @returns 생성된 모듈
 */
export function generateModule(
  parsedArray: ParsedXML[],
  filename: string = 'types',
): GeneratedModule {
  const allTypes: GeneratedType[] = [];

  for (const parsed of parsedArray) {
    const types = generateTypes(parsed);
    allTypes.push(...types);
  }

  // 중복 제거 (같은 이름의 인터페이스가 있을 경우)
  const uniqueTypes = Array.from(
    new Map(allTypes.map((type) => [type.name, type])).values(),
  );

  // 헤더 작성
  let content = `/**\n`;
  content += ` * Auto-generated TypeScript types from Miplatform XML\n`;
  content += ` * Generated at: ${new Date().toISOString()}\n`;
  content += ` */\n\n`;

  // 인터페이스 코드 합치기
  content += uniqueTypes.map((type) => type.code).join('\n\n');

  // 타입 내보내기
  content += '\n\n';
  content += `export type {\n`;
  uniqueTypes.forEach((type, index) => {
    content += `  ${type.name}`;
    if (index < uniqueTypes.length - 1) {
      content += ',';
    }
    content += '\n';
  });
  content += `};\n`;

  return {
    filename: `${filename}.ts`,
    content,
    types: uniqueTypes,
  };
}

/**
 * 인덱스 파일을 생성합니다.
 * @param modules - 생성된 모듈 배열
 * @returns 생성된 인덱스 파일 내용
 */
export function generateIndexFile(modules: GeneratedModule[]): string {
  let content = `/**\n`;
  content += ` * Auto-generated TypeScript types from Miplatform XML\n`;
  content += ` * Entry point for all types\n`;
  content += ` */\n\n`;

  modules.forEach((module) => {
    const moduleName = module.filename.replace('.ts', '');
    content += `export * from './${moduleName}';\n`;
  });

  return content;
}

/**
 * 타입 정의를 마크다운 문서로 생성합니다.
 * @param modules - 생성된 모듈 배열
 * @returns 생성된 마크다운 내용
 */
export function generateDocumentation(modules: GeneratedModule[]): string {
  let doc = `# Auto-generated TypeScript Types\n\n`;
  doc += `Generated at: ${new Date().toISOString()}\n\n`;

  modules.forEach((module) => {
    doc += `## ${module.filename}\n\n`;

    module.types.forEach((type) => {
      doc += `### ${type.name}\n`;
      doc += `\`\`\`typescript\n`;
      doc += `${type.code}\n`;
      doc += `\`\`\`\n\n`;
    });
  });

  return doc;
}
