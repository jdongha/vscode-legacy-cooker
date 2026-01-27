/**
 * Miplatform XML 파싱 모듈
 * XML 파일을 파싱하여 Dataset 정보를 추출합니다.
 */

export interface ColInfo {
  id: string;
  type: string;
  size: string;
  summ?: string;
}

export interface Dataset {
  id: string;
  type: string;
  columns: ColInfo[];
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

    const dataset: Dataset = {
      id: datasetId,
      type: datasetType,
      columns: parseColumns(contents),
    };

    result.datasets.push(dataset);
  }

  return result;
}

/**
 * colinfo 엘리먼트들을 파싱하여 ColInfo 배열로 변환합니다.
 * @param contentsStr - Contents 섹션의 내용
 * @returns ColInfo 배열
 */
function parseColumns(contentsStr: string): ColInfo[] {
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

  return columns;
}

/**
 * 여러 XML 파일을 파싱합니다.
 * @param xmlContents - XML 파일 내용 배열
 * @returns ParsedXML 배열
 */
export function parseMultipleXML(xmlContents: string[]): ParsedXML[] {
  return xmlContents.map((content) => parseXML(content));
}
