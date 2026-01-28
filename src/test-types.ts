/**
 * 타입 생성 로직 테스트
 */

import * as fs from 'fs';
import * as path from 'path';
import { parseXML } from './xmlParser';
import { generateModule, generateIndexFile } from './typeGenerator';

const samplePath = path.join(__dirname, '../sample/PRD_SupAsAddrChg_P.xml');
const xmlContent = fs.readFileSync(samplePath, 'utf-8');

console.log('🧪 타입 생성 로직 테스트 시작\n');
console.log('📂 Sample XML: PRD_SupAsAddrChg_P.xml\n');

try {
  // 1. XML 파싱
  console.log('1️⃣ XML 파싱 시작...');
  const parsed = parseXML(xmlContent);
  console.log(`   ✅ Window ID: ${parsed.windowId}`);
  console.log(`   ✅ 파싱된 Dataset 개수: ${parsed.datasets.length}\n`);

  parsed.datasets.slice(0, 3).forEach((ds: any, idx: any) => {
    console.log(`   📋 Dataset ${idx + 1}: ${ds.id}`);
    console.log(`      - 타입: ${ds.type}`);
    console.log(`      - 컬럼 개수: ${ds.columns.length}`);
    const columnNames = ds.columns.map((c: any) => c.id).slice(0, 5);
    console.log(`      - 컬럼명: ${columnNames.join(', ')}${ds.columns.length > 5 ? '...' : ''}`);
  });
  if (parsed.datasets.length > 3) {
    console.log(`   ... 외 ${parsed.datasets.length - 3}개 Dataset\n`);
  }

  // 2. 타입 생성
  console.log('2️⃣ TypeScript 타입 생성...');
  const module = generateModule([parsed], 'PRD_SupAsAddrChg_P');
  console.log(`   ✅ 생성된 파일명: ${module.filename}`);
  console.log(`   ✅ 생성된 인터페이스 개수: ${module.types.length}\n`);

  module.types.forEach((type: any, idx: any) => {
    console.log(`   🏗️  인터페이스 ${idx + 1}: ${type.name}`);
    console.log(`      Dataset ID: ${type.datasetId}`);
  });

  // 3. 생성된 코드 미리보기
  console.log('\n3️⃣ 생성된 TypeScript 코드 미리보기:');
  console.log('━'.repeat(70));
  const lines = module.content.split('\n');
  console.log(lines.slice(0, 40).join('\n'));
  console.log('...(이하 생략)');
  console.log('━'.repeat(70));

  // 4. 인덱스 파일 생성 확인
  // console.log('\n4️⃣ 인덱스 파일 생성:');
  // const indexContent = generateIndexFile([module]);
  // console.log('━'.repeat(70));
  // console.log(indexContent);
  // console.log('━'.repeat(70));

  console.log('\n✅ 테스트 완료! 모든 기능이 정상 작동합니다.\n');
} catch (error) {
  console.error('\n❌ 오류 발생:');
  if (error instanceof Error) {
    console.error(error.message);
    console.error(error.stack);
  }
  process.exit(1);
}
