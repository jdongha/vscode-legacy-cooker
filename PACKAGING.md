# VSIX 파일 패키징 가이드

## 사전 준비

### 1. vsce 설치

```bash
npm install
```

또는 전역 설치:

```bash
npm install -g @vscode/vsce
```

### 2. package.json 확인

VSIX 패키징을 위해 다음 필드들이 필요합니다 (이미 설정되어 있음):
- `name`: extension ID
- `version`: 버전 번호
- `displayName`: 표시 이름
- `description`: 설명
- `engines.vscode`: 최소 VSCode 버전

## 패키징 방법

### 방법 1: npm 스크립트 사용 (권장)

```bash
npm run vsce:package
```

이 명령어는 다음을 수행합니다:
1. 타입 체크 및 린트 실행
2. 프로덕션 빌드 (`dist/extension.js` 생성)
3. VSIX 파일 생성

### 방법 2: vsce 직접 사용

```bash
npx vsce package
```

또는 전역 설치한 경우:

```bash
vsce package
```

## 생성된 파일

패키징이 성공하면 프로젝트 루트에 다음 파일이 생성됩니다:

```
legacycooker-0.0.1.vsix
```

## VSIX 파일 설치 방법

### 방법 1: VSCode에서 직접 설치

1. VSCode 열기
2. `Ctrl+Shift+P` (또는 `Cmd+Shift+P` on Mac)
3. "Extensions: Install from VSIX..." 입력
4. 생성된 `.vsix` 파일 선택

### 방법 2: 명령줄에서 설치

```bash
code --install-extension legacycooker-0.0.1.vsix
```

## 배포 옵션

### 로컬 사용
- VSIX 파일을 직접 배포하여 설치

### VSCode 마켓플레이스 배포
마켓플레이스에 배포하려면:

1. **Azure DevOps Personal Access Token 생성**
   - https://dev.azure.com 접속
   - User Settings > Personal Access Tokens
   - "Marketplace" 권한으로 토큰 생성

2. **Publisher 생성**
   ```bash
   vsce create-publisher <publisher-name>
   ```

3. **패키징 및 배포**
   ```bash
   npm run vsce:publish
   ```

   또는 수동으로:
   ```bash
   vsce publish
   ```

## .vscodeignore 파일

`.vscodeignore` 파일에 포함된 파일/폴더는 VSIX에 포함되지 않습니다:
- 소스 파일 (`src/**`)
- 개발 도구 설정 파일
- 테스트 파일
- node_modules

## 문제 해결

### "Missing publisher name" 오류
package.json에 `publisher` 필드를 추가하거나, `--allow-missing-repository` 플래그 사용:

```bash
vsce package --allow-missing-repository
```

### "Missing repository" 경고
로컬 사용만 한다면 무시해도 됩니다. 마켓플레이스 배포 시에는 `repository` 필드가 필요합니다.

### 빌드 오류
먼저 빌드가 성공하는지 확인:

```bash
npm run package
```