# mi-to-ts README

**Miplatform을 TypeScript/React 모던 웹 프로젝트로 전환하는 자동 변환 도구**

## 개요

이 VSCode extension은 Miplatform의 XML 기반 Dataset 정의를 **TypeScript 인터페이스**로 자동 생성합니다.

### 목표
1. ✅ Miplatform XML을 TypeScript 타입으로 변환
2. 🚧 TypeScript 타입을 React 컴포넌트로 변환
3. 🚧 Miplatform JavaScript를 TypeScript로 마이그레이션

## 기능

### 1. XML → TypeScript 타입 생성 (✅ 구현 완료)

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
2. "TypeScript 타입 생성 (mi-to-ts)" 선택
3. 자동으로 `src/types/` 폴더에 타입 파일 생성

**방법 2: Command Palette**
1. `Ctrl+Shift+P` (또는 `Cmd+Shift+P` on Mac)
2. "mi-to-ts: XML에서 TypeScript 타입 생성" 입력
3. XML 파일 선택

### 2. 생성된 타입 사용

생성된 파일은 `src/types/` 폴더에 저장됩니다:

```typescript
// src/types/PRD_SupAsAddrChg_P.ts
export type { SupAsAddrList, SupDtlInfo, ZipcdCdList_P, ... };
```

프로젝트에서 import:
```typescript
import { SupAsAddrList } from '../types';

const data: SupAsAddrList = {
  chk: '1',
  asCentNm: 'AS Center Name',
  supCd: 12345,
};
```

## 구조

```
src/
├── xmlParser.ts          # XML 파싱 로직
├── typeMapper.ts         # Miplatform → TypeScript 타입 매핑
├── typeGenerator.ts      # 인터페이스 코드 생성
├── extension.ts          # VSCode Extension 메인 파일
├── types/                # 생성된 타입 파일
│   ├── index.ts
│   ├── PRD_SupAsAddrChg_P.ts
│   └── ...
└── test/                 # 테스트 파일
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
| BLOB       | Uint8Array|
| CLOB       | string    |
| VARIANT    | any       |

## 확장 기능 (미구현)

- [ ] 2. TypeScript → React 컴포넌트 자동 생성
- [ ] 3. Miplatform Script → TypeScript 자동 변환
- [ ] 4. API 스키마 자동 생성
- [ ] 5. Form 레이아웃 → React 컴포넌트

## 기술 스택

- **Language**: TypeScript 5.9.3
- **Build**: esbuild
- **Linting**: ESLint
- **Framework**: VSCode Extension API
- **Runtime**: Node.js

## Requirements

- VS Code 1.108.1 이상

## Extension Settings

현재 설정 가능한 옵션:
- (추가 예정)

## Known Issues

- 생성된 인터페이스의 모든 속성은 optional(`?`)로 설정됩니다.
- XML의 `size` 속성은 주석으로만 표기됩니다.

## Release Notes

### 0.0.1
- ✅ XML → TypeScript 타입 생성 기능 구현
- ✅ VSCode Extension 통합

Calling out known issues can help limit users opening duplicate issues against your extension.

## Release Notes

Users appreciate release notes as you update your extension.

### 1.0.0

Initial release of ...

### 1.0.1

Fixed issue #.

### 1.1.0

Added features X, Y, and Z.

---

## Following extension guidelines

Ensure that you've read through the extensions guidelines and follow the best practices for creating your extension.

* [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

* Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
* Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
* Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.

## For more information

* [Visual Studio Code's Markdown Support](http://code.visualstudio.com/docs/languages/markdown)
* [Markdown Syntax Reference](https://help.github.com/articles/markdown-basics/)

**Enjoy!**
