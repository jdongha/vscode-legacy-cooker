/**
 * Miplatform 타입을 TypeScript 타입으로 매핑하는 모듈
 */

/**
 * Miplatform 데이터타입을 TypeScript 타입으로 변환합니다.
 * @param miplatformType - Miplatform 타입 (STRING, DECIMAL, INT 등)
 * @returns TypeScript 타입
 */
export function mapTypeToTS(miplatformType: string): string {
  const typeMap: Record<string, string> = {
    STRING: 'string',
    DECIMAL: 'number',
    INT: 'number',
    FLOAT: 'number',
    DOUBLE: 'number',
    DATE: 'string', // ISO 8601 형식
    DATETIME: 'string', // ISO 8601 형식
    TIME: 'string',
    BOOLEAN: 'boolean',
    BLOB: 'string', // base64 인코딩된 문자열
    CLOB: 'string',
    VARIANT: 'any',
  };

  const upperType = miplatformType.toUpperCase().trim();
  return typeMap[upperType] || 'any';
}

/**
 * Miplatform/TypeScript 타입을 RealGrid ValueType 문자열로 변환합니다.
 * @param miplatformType - Miplatform 타입 (STRING, DECIMAL 등) 또는 TS 타입 (string, number 등)
 * @returns RealGrid ValueType (TEXT, NUMBER, DATETIME 등)
 */
export function mapTypeToRealGridValueType(miplatformType: string): string {
  const upper = miplatformType.toUpperCase().trim();
  const typeMap: Record<string, string> = {
    STRING: 'TEXT',
    DECIMAL: 'NUMBER',
    INT: 'NUMBER',
    INTEGER: 'NUMBER',
    FLOAT: 'NUMBER',
    DOUBLE: 'NUMBER',
    NUMBER: 'NUMBER',
    DATE: 'DATE',
    DATETIME: 'DATETIME',
    TIME: 'TIME',
    BOOLEAN: 'BOOLEAN',
    BLOB: 'TEXT',
    CLOB: 'TEXT',
    VARIANT: 'TEXT',
    ANY: 'TEXT',
  };
  return typeMap[upper] ?? 'TEXT';
}

/**
 * 컬럼 ID를 TypeScript의 camelCase 또는 다른 네이밍 컨벤션으로 변환합니다.
 * @param columnId - Miplatform 컬럼 ID
 * @returns 변환된 프로퍼티명
 */
export function toCamelCase(columnId: string): string {
  // 이미 camelCase인 경우
  if (columnId.includes('_')) {
    return columnId
      .split('_')
      .map((part, index) => {
        if (index === 0) {
          return part.toLowerCase();
        }
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
      })
      .join('');
  }

  // 소문자로 시작하는 camelCase 변환
  return columnId.charAt(0).toLowerCase() + columnId.slice(1);
}

/**
 * 컬럼의 크기 정보를 주석으로 변환합니다.
 * @param size - 컬럼 사이즈
 * @returns 주석 문자열
 */
export function sizeToComment(size: string): string {
  const sizeNum = parseInt(size, 10);
  if (isNaN(sizeNum)) {
    return '';
  }

  if (sizeNum <= 10) {
    return `/** max length: ${size} */`;
  }
  return `/** max length: ${size} */`;
}

/**
 * JSDoc 주석을 생성합니다.
 * @param columnId - 컬럼 ID
 * @param type - 데이터 타입
 * @param size - 컬럼 사이즈
 * @param possibleValues - 가능한 값 목록 (record에서 추출)
 * @returns JSDoc 주석
 */
export function generateJSDoc(
  columnId: string,
  type: string,
  size?: string,
  possibleValues?: string[],
): string {
  let doc = `/** ${columnId}`;
  if (size) {
    doc += ` (${size})`;
  }
  if (possibleValues && possibleValues.length > 0) {
    doc += ` - 가능한 값: ${possibleValues.join(', ')}`;
  }
  doc += ` */`;
  return doc;
}
