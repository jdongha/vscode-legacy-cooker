# Legacy Cooker

마이플랫폼(Miplatform) XML을 TypeScript/React 기반 모던 웹으로 전환하기 위한 VS Code 확장입니다. XML의 Dataset·Grid 정의를 해석해 TypeScript 타입과 RealGrid 필드/컬럼 정의를 생성합니다.

---

## 개요

- **대상**: Miplatform XML 기반 업무 화면
- **역할**: Dataset → TypeScript 타입, Grid → RealGrid 필드/컬럼 정의 자동 생성
- **목표(로드맵)**  
  - ✅ Dataset → TypeScript 타입  
  - ✅ Grid → RealGrid 필드/컬럼  
  - 🚧 Miplatform Script → TypeScript 마이그레이션  
  - 🚧 TypeScript → React 컴포넌트 생성  
  - 🚧 API 스키마·Form 레이아웃 변환  

---

## 기능

### 1. Dataset → TypeScript 타입 (✅ 구현 완료)

XML의 `<Dataset>`·`<colinfo>`를 파싱해 TypeScript 인터페이스로 생성합니다.

**입력 예:**

```xml
<Dataset DataSetType="Dataset" Id="ds_SupAsAddrList" UseClientLayout="1">
  <Contents>
    <colinfo id="chk" size="256" type="STRING"/>
    <colinfo id="asCentNm" size="100" type="STRING"/>
    <colinfo id="supCd" size="22" type="DECIMAL"/>
  </Contents>
</Dataset>
```

**출력 예:**

```typescript
interface SupAsAddrList {
  /** chk (256) */
  chk?: string;
  /** asCentNm (100) */
  asCentNm?: string;
  /** supCd (22) */
  supCd?: number;
}
```

### 2. Grid → RealGrid 필드/컬럼 (✅ 구현 완료)

XML의 `<Grid BindDataset="...">` 블록과 BindDataset의 `colinfo`를 사용해 RealGrid용 필드·컬럼 정의 TypeScript 파일을 생성합니다.

| 소스 | 역할 |
|------|------|
| Grid + BindDataset (XML) | 컬럼 목록·순서, 헤더, 너비, 표시 방식(checkbox/text/number), colid, Mask, align |
| BindDataset colinfo | 필드명, 기본 타입 → RealGrid `fields` 후보 |
| (선택) 생성된 타입 파일 | 필드별 정확한 타입 → RealGrid `ValueType` 매핑 보강 |

- **구조**: Grid의 `format`/`head`/`body`·colid 기준으로 추출  
- **출력**: `*Fields`(DataProvider.setFields용), `*Columns`(GridView.setColumns용) — 형식은 `sample/sampleGridColumns.ts` 참고  

---

## 사용 방법

### TypeScript 타입 생성

1. **파일 탐색기**: `.xml` 파일 우클릭 → **Legacy Cooker** → **TypeScript 타입 생성**
2. **명령 팔레트**: `Ctrl+Shift+P` / `Cmd+Shift+P` → "Legacy Cooker: XML에서 TypeScript 타입 생성" → XML 파일 선택

→ 결과: `.legacy-cooker/types/<파일명>.ts`

### RealGrid 필드/컬럼 정의 생성

1. **파일 탐색기**: `.xml` 파일 우클릭 → **Legacy Cooker** → **RealGrid 필드/컬럼 정의 생성**
2. **명령 팔레트**: "Legacy Cooker: RealGrid 필드/컬럼 정의 생성" → XML 파일 선택

→ 결과: `.legacy-cooker/grids/<파일명>GridColumns.ts`

### 생성된 타입 사용 예

```typescript
// .legacy-cooker/types/PRD_List.ts 등에서 export된 타입 사용
import { ProductList } from 'src/types'; // 프로젝트 구조에 맞게 경로 조정

const data: ProductList = {
  name: '주방세제',
  price: 1990,
  brandCd: 12345,
};
```

---

## 참고

### Miplatform → TypeScript 타입 매핑

| Miplatform | TypeScript |
|------------|------------|
| STRING     | string     |
| DECIMAL, INT, FLOAT, DOUBLE | number |
| BOOLEAN    | boolean    |
| DATE, DATETIME, TIME | string |
| BLOB       | string (base64) |
| CLOB       | string     |
| VARIANT    | any        |

### 요구 사항

- VS Code 1.60.0 이상

### 확장 설정

- 현재 설정 옵션 없음 (추가 예정)

### 알려진 제한

- 생성된 인터페이스 속성은 모두 optional(`?`)로 생성됩니다.
- XML의 `size`는 주석으로만 표기됩니다.
