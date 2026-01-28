/**
 * 타입 생성 로직으로 실제 파일을 생성하는 스크립트
 */

import * as fs from 'fs';
import * as path from 'path';
import { parseXML } from './xmlParser';
import { generateModule, generateIndexFile } from './typeGenerator';

const samplePath = path.join(__dirname, '../sample/PRD_SupAsAddrChg_P.xml');
const xmlContent = fs.readFileSync(samplePath, 'utf-8');

console.log('📝 TypeScript 타입 파일 생성 중...\n');

try {
  // XML 파싱
  const parsed = parseXML(xmlContent);

  // 타입 생성
  const module = generateModule([parsed], 'PRD_SupAsAddrChg_P');

  // 출력 디렉토리 생성
  const outputDir = path.join(__dirname, '../.legacy-cooker/types');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // 타입 파일 저장
  const typeFilePath = path.join(outputDir, module.filename);
  fs.writeFileSync(typeFilePath, module.content, 'utf-8');
  console.log(`✅ 생성됨: ${typeFilePath}`);
  console.log(`   - 인터페이스 개수: ${module.types.length}`);
  module.types.forEach((type) => {
    console.log(`   - ${type.name}`);
  });

  // 인덱스 파일 저장
  // const indexContent = generateIndexFile([module]);
  // const indexPath = path.join(outputDir, 'index.ts');
  // fs.writeFileSync(indexPath, indexContent, 'utf-8');
  // console.log(`\n✅ 생성됨: ${indexPath}`);

  console.log('\n🎉 타입 파일 생성 완료!');
  console.log(`📂 출력 디렉토리: ${outputDir}`);
} catch (error) {
  console.error('\n❌ 오류 발생:');
  if (error instanceof Error) {
    console.error(error.message);
  }
  process.exit(1);
}
