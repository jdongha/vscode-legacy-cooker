/**
 * 타입 생성 로직 테스트
 */

import { parseXML } from '../xmlParser';
import { generateModule } from '../typeGenerator';

// Sample XML 콘텐츠
const sampleXML = `<?xml version="1.0" encoding="utf-8"?>
<Window>
	<Form Height="496" Id="PRD_PrdQry_P" Left="8" OnKeyDown="PRD_PrdQry_P_OnKeyDown" OnLoadCompleted="PRD_PrdQry_P_OnLoadCompleted" OnUnloadCompleted="PRD_PrdQry_P_OnUnloadCompleted" PidAttrib="7" Title="상품팝업조회" ToolTipFont="Default,0" Top="8" Ver="1.0" Width="672" WorkArea="true">
		<Datasets>
			<Dataset DataSetType="Dataset" Id="ds_PrdQryCond" UseClientLayout="1">
				<Contents>
					<colinfo id="prdCd" size="256" type="STRING"/>
					<colinfo id="prdNm" size="256" type="STRING"/>
					<colinfo id="multiCd" size="256" type="STRING"/>
					<colinfo id="qryGbn" size="256" type="STRING"/>
					<colinfo id="qryGbnVal" size="256" type="STRING"/>
				</Contents>
			</Dataset>
			<Dataset DataSetType="Dataset" Id="ds_PrdList" UseClientLayout="1">
				<Contents>
					<colinfo id="prdCd" size="256" type="STRING"/>
					<colinfo id="prdNm" size="256" type="STRING"/>
					<colinfo id="multiCd" size="256" type="STRING"/>
				</Contents>
			</Dataset>
			<Dataset DataSetType="Dataset" Id="ds_PrdList_0" UseClientLayout="1">
				<Contents>
					<colinfo id="prdCd" size="256" summ="default" type="STRING"/>
					<colinfo id="prdNm" size="256" summ="default" type="STRING"/>
					<colinfo id="qryGbn" size="256" summ="default" type="STRING"/>
				</Contents>
			</Dataset>
		</Datasets>
	</Form>
</Window>`;

// 테스트 실행
export function runTests() {
  console.log('🧪 타입 생성 로직 테스트 시작\n');

  // 1. XML 파싱 테스트
  console.log('1️⃣ XML 파싱 테스트');
  const parsed = parseXML(sampleXML);
  console.log(`   ✅ Window ID: ${parsed.windowId}`);
  console.log(`   ✅ Dataset 개수: ${parsed.datasets.length}`);
  parsed.datasets.forEach((ds) => {
    console.log(`   ✅ Dataset: ${ds.id} (컬럼: ${ds.columns.length}개)`);
  });

  // 2. 타입 생성 테스트
  console.log('\n2️⃣ TypeScript 타입 생성 테스트');
  const module = generateModule([parsed], 'prdQry');
  console.log(`   ✅ 파일명: ${module.filename}`);
  console.log(`   ✅ 생성된 타입 개수: ${module.types.length}`);
  module.types.forEach((type) => {
    console.log(`   ✅ 타입: ${type.name}`);
  });

  // 3. 생성된 코드 출력
  console.log('\n3️⃣ 생성된 코드:');
  console.log('----------------------------------------');
  console.log(module.content);
  console.log('----------------------------------------');

  return {
    parsed,
    module,
  };
}
