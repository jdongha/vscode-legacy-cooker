# Legacy Cooker README

**Miplatform을 TypeScript/React 모던 웹 프로젝트로 전환하는 자동 변환 도구**

## 개요

이 VSCode extension은 Miplatform의 XML 기반의 코드를 해석하고 변환합니다.

### 목표
1. ✅ Miplatform Dataset을 TypeScript 타입으로 변환
2. 🚧 Miplatform Grid를 Realgrid로 변환
3. 🚧 Miplatform JavaScript를 TypeScript로 마이그레이션
4. 🚧 TypeScript → React 컴포넌트 자동 생성
5. 🚧 API 스키마 자동 생성
6. 🚧 Form 레이아웃 → React 컴포넌트

## 기능

### 1. Dataset → TypeScript 타입 생성 (✅ 구현 완료)

Miplatform XML 파일의 Dataset 정의를 TypeScript 인터페이스로 자동 생성합니다.

**예시:**
```xml
<Dataset DataSetType="Dataset" Id="ds_SupAsAddrList" UseClientLayout="1">
  <Contents>
    <colinfo id="chk" size="256" type="STRING"/>
    <colinfo id="asCentNm" size="100" type="STRING"/>
    <colinfo id="supCd" size="22" type="DECIMAL"/>
  </Contents>
</Dataset>
```

↓ 자동 변환 ↓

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

## 사용 방법

### 1. XML 파일에서 TypeScript 타입 생성

**방법 1: 파일 탐색기 우클릭**
1. VSCode 파일 탐색기에서 `.xml` 파일 우클릭
2. "TypeScript 타입 생성 (Legacy Cooker)" 선택
3. 자동으로 `.legacy-cooker/types/` 폴더에 타입 파일 생성

**방법 2: Command Palette**
1. `Ctrl+Shift+P` (또는 `Cmd+Shift+P` on Mac)
2. "Legacy Cooker: XML에서 TypeScript 타입 생성" 입력
3. XML 파일 선택

### 2. 생성된 타입 사용

생성된 파일은 `.legacy-cooker/types/` 폴더에 저장됩니다:

```typescript
// .legacy-cooker/types/PRD_List.ts
export type { ProductList, Product, Brand, ... };
```

프로젝트에서 import:
```typescript
import { ProductList } from '../.legacy-cooker/types';

const data: ProductList = {
  name: '주방세제',
  price: 1990,
  brandCd: 12345,
};
```

```

## 타입 매핑

Miplatform 데이터 타입 → TypeScript 타입:

| Miplatform | TypeScript |
|------------|-----------|
| STRING     | string    |
| DECIMAL    | number    |
| INT        | number    |
| FLOAT      | number    |
| DOUBLE     | number    |
| BOOLEAN    | boolean   |
| DATE       | string    |
| DATETIME   | string    |
| TIME       | string    |
| BLOB       | string (base64) |
| CLOB       | string    |
| VARIANT    | any       |

## Requirements

- VS Code 1.60.0 이상

## Extension Settings

현재 설정 가능한 옵션:
- (추가 예정)

## Known Issues

- 생성된 인터페이스의 모든 속성은 optional(`?`)로 설정됩니다.
- XML의 `size` 속성은 주석으로만 표기됩니다.