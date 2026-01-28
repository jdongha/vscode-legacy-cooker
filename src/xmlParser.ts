/**
 * Miplatform XML 파싱 모듈
 * XML 파일을 파싱하여 Dataset 정보를 추출합니다.
 */

export interface ColInfo {
  id: string;
  type: string;
  size: string;
  summ?: string;
  possibleValues?: string[]; // record 태그에서 추출한 가능한 값 목록
}

export interface Dataset {
  id: string;
  type: string;
  columns: ColInfo[];
  records?: Record<string, string>[]; // record 태그에서 추출한 전체 레코드 배열
}

export interface ParsedXML {
  windowId: string;
  datasets: Dataset[];
}

/**
 * Miplatform XML 파일을 파싱하여 Dataset 정보를 추출합니다.
 * @param xmlContent - XML 파일의 내용
 * @returns ParsedXML 객체
 */
export function parseXML(xmlContent: string): ParsedXML {
  const result: ParsedXML = {
    windowId: '',
    datasets: [],
  };

  // Window Form ID 추출
  const formIdMatch = xmlContent.match(/<Form[^>]*Id="([^"]+)"/);
  if (formIdMatch) {
    result.windowId = formIdMatch[1];
  }

  // Datasets 섹션 추출
  const datasetsMatch = xmlContent.match(/<Datasets>([\s\S]*?)<\/Datasets>/);
  if (!datasetsMatch) {
    return result;
  }

  const datasetsContent = datasetsMatch[1];

  // 각 Dataset 추출
  const datasetRegex = /<Dataset[^>]*DataSetType="([^"]+)"[^>]*Id="([^"]+)"[^>]*>([\s\S]*?)<\/Dataset>/g;
  let match;

  while ((match = datasetRegex.exec(datasetsContent)) !== null) {
    const datasetType = match[1];
    const datasetId = match[2];
    const contents = match[3];

    const { columns, records } = parseColumns(contents);
    const dataset: Dataset = {
      id: datasetId,
      type: datasetType,
      columns,
      records: records.length > 0 ? records : undefined,
    };

    result.datasets.push(dataset);
  }

  return result;
}

/**
 * colinfo 엘리먼트들을 파싱하여 ColInfo 배열로 변환합니다.
 * record 태그에서 각 컬럼의 가능한 값 목록과 전체 레코드 배열도 추출합니다.
 * @param contentsStr - Contents 섹션의 내용
 * @returns ColInfo 배열과 레코드 배열
 */
function parseColumns(contentsStr: string): {
  columns: ColInfo[];
  records: Record<string, string>[];
} {
  const columns: ColInfo[] = [];
  const colRegex = /<colinfo[^>]*id="([^"]+)"[^>]*size="([^"]+)"[^>]*type="([^"]+)"([^>]*)>/g;
  let match;

  while ((match = colRegex.exec(contentsStr)) !== null) {
    const id = match[1];
    const size = match[2];
    const type = match[3];
    const restAttrs = match[4];

    const colInfo: ColInfo = {
      id,
      type,
      size,
    };

    // summ 속성 추출 (있으면)
    const summMatch = restAttrs.match(/summ="([^"]+)"/);
    if (summMatch) {
      colInfo.summ = summMatch[1];
    }

    columns.push(colInfo);
  }

  // record 태그에서 각 컬럼의 가능한 값 추출
  const { possibleValuesMap, records } = parseRecordValues(contentsStr, columns);
  
  // 각 컬럼에 possibleValues 추가
  columns.forEach((col) => {
    const values = possibleValuesMap.get(col.id);
    if (values && values.size > 0) {
      col.possibleValues = Array.from(values).sort();
    }
  });

  return { columns, records };
}

/**
 * record 태그에서 각 컬럼의 가능한 값들과 전체 레코드 배열을 추출합니다.
 * @param contentsStr - Contents 섹션의 내용
 * @param columns - 이미 파싱된 컬럼 정보
 * @returns 가능한 값 Map과 레코드 배열
 */
function parseRecordValues(
  contentsStr: string,
  columns: ColInfo[],
): {
  possibleValuesMap: Map<string, Set<string>>;
  records: Record<string, string>[];
} {
  const possibleValuesMap = new Map<string, Set<string>>();
  const records: Record<string, string>[] = [];
  
  // 컬럼 ID 목록을 Set으로 변환 (빠른 조회를 위해)
  const columnIds = new Set(columns.map((col) => col.id));

  // record 태그 추출
  const recordRegex = /<record>([\s\S]*?)<\/record>/g;
  let recordMatch;

  while ((recordMatch = recordRegex.exec(contentsStr)) !== null) {
    const recordContent = recordMatch[1];
    const record: Record<string, string> = {};

    // record 내부의 각 컬럼 값 추출
    // 예: <cmmCd>C</cmmCd> -> { id: 'cmmCd', value: 'C' }
    const fieldRegex = /<([^>]+)>([\s\S]*?)<\/\1>/g;
    let fieldMatch;

    while ((fieldMatch = fieldRegex.exec(recordContent)) !== null) {
      const fieldId = fieldMatch[1];
      const fieldValue = fieldMatch[2].trim();

      // 해당 필드가 실제 컬럼인지 확인
      if (columnIds.has(fieldId)) {
        // possibleValuesMap에 추가
        if (fieldValue) {
          if (!possibleValuesMap.has(fieldId)) {
            possibleValuesMap.set(fieldId, new Set<string>());
          }
          possibleValuesMap.get(fieldId)!.add(fieldValue);
        }
        
        // record 객체에 추가 (빈 값도 포함)
        record[fieldId] = fieldValue;
      }
    }

    // record에 값이 하나라도 있으면 추가
    if (Object.keys(record).length > 0) {
      records.push(record);
    }
  }

  return { possibleValuesMap, records };
}

/**
 * 여러 XML 파일을 파싱합니다.
 * @param xmlContents - XML 파일 내용 배열
 * @returns ParsedXML 배열
 */
export function parseMultipleXML(xmlContents: string[]): ParsedXML[] {
  return xmlContents.map((content) => parseXML(content));
}
