/**
 * Miplatform Grid XML 파싱 모듈
 * <Grid BindDataset="..."> ... <format><columns><head><body> 추출
 */

export interface GridColumnDef {
  colIndex: number;
  width: number;
  headerText: string;
  colid: string;
  display: string; // text | checkbox | number
  align?: string; // left | center | right
  mask?: string; // e.g. ####-##-## ##:##:##
  edit?: string; // checkbox 등
}

export interface ParsedGrid {
  gridId: string;
  bindDatasetId: string;
  columns: GridColumnDef[];
}

/**
 * XML에서 모든 <Grid> 블록을 찾아 파싱합니다.
 * @param xmlContent - XML 전체 내용
 * @returns 파싱된 그리드 배열
 */
export function parseGrids(xmlContent: string): ParsedGrid[] {
  const grids: ParsedGrid[] = [];
  // <Grid ...> ... </Grid> 블록 추출 (속성 순서 무관)
  const gridBlockRegex = /<Grid\s([^>]*)>([\s\S]*?)<\/Grid>/gi;
  let match;

  while ((match = gridBlockRegex.exec(xmlContent)) !== null) {
    const attrs = match[1];
    const inner = match[2];
    const bindDatasetId = getAttr(attrs, 'BindDataset') ?? getAttr(attrs, 'binddataset') ?? '';
    const gridId = getAttr(attrs, 'Id') ?? getAttr(attrs, 'id') ?? '';
    if (!bindDatasetId || !gridId) {
      continue;
    }
    const parsed = parseGridInner(gridId, bindDatasetId, inner);
    if (parsed.columns.length > 0) {
      grids.push(parsed);
    }
  }

  return grids;
}

/**
 * Grid 내부 <contents><format><columns><head><body> 파싱
 */
function parseGridInner(
  gridId: string,
  bindDatasetId: string,
  inner: string,
): ParsedGrid {
  const columns: GridColumnDef[] = [];

  // <format> 블록 (id="Default" 등) - <contents> 또는 직접 <format>
  const formatMatch = inner.match(
    /<format[^>]*>([\s\S]*?)<\/format>/i,
  );
  const formatContent = formatMatch ? formatMatch[1] : inner;

  // <columns><col width="50"/> ...
  const colWidths: number[] = [];
  const colRegex = /<col\s+width="(\d+)"/gi;
  let colMatch;
  while ((colMatch = colRegex.exec(formatContent)) !== null) {
    colWidths.push(parseInt(colMatch[1], 10));
  }

  // <head><cell col="0" text="동물명"/> ...
  const headCells = parseCells(formatContent, 'head', (cell) =>
    cell.getAttribute('text') ?? '',
  );

  // <body><cell col="0" colid="chk" display="checkbox"/> ...
  const bodyCells = parseCells(formatContent, 'body', (cell) => ({
    colid: cell.getAttribute('colid') ?? '',
    display: cell.getAttribute('display') ?? 'text',
    align: cell.getAttribute('align') ?? undefined,
    mask:
      cell.getAttribute('Mask') ??
      cell.getAttribute('mask') ??
      undefined,
    edit: cell.getAttribute('edit') ?? undefined,
  }));

  for (let i = 0; i < colWidths.length; i++) {
    const width = colWidths[i];
    const headerText = (headCells[i] as string)?.trim() ?? '';
    const body = bodyCells[i];
    const colid = body?.colid ?? '';
    const display = (body?.display ?? 'text').toLowerCase();
    const align = body?.align;
    const mask = body?.mask ? decodeXmlEntity(body.mask) : undefined;
    const edit = body?.edit;

    columns.push({
      colIndex: i,
      width,
      headerText,
      colid,
      display,
      align,
      mask,
      edit,
    });
  }

  return {
    gridId,
    bindDatasetId,
    columns,
  };
}

/** XML 엔티티 디코드 (&#32; -> 공백 등) */
function decodeXmlEntity(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(parseInt(code, 10)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"');
}

/**
 * <head> 또는 <body> 내부의 <cell>들을 파싱합니다.
 * col 인덱스 순서대로 추출합니다.
 */
function parseCells<T>(
  formatContent: string,
  section: 'head' | 'body',
  pick: (attrs: { getAttribute: (name: string) => string | null }) => T,
): T[] {
  const sectionMatch = formatContent.match(
    new RegExp(`<${section}[^>]*>([\\s\\S]*?)<\\/${section}>`, 'i'),
  );
  const sectionContent = sectionMatch ? sectionMatch[1] : '';
  const cells: { col: number; value: T }[] = [];

  const cellRegex = /<cell\s+([^>]*?)>/g;
  let cellMatch;
  while ((cellMatch = cellRegex.exec(sectionContent)) !== null) {
    const attrsStr = cellMatch[1];
    const col = getAttr(attrsStr, 'col');
    const colNum = col !== null ? parseInt(col, 10) : cells.length;
    const getAttribute = (name: string) => getAttr(attrsStr, name);
    const value = pick({ getAttribute });
    cells.push({ col: colNum, value });
  }

  cells.sort((a, b) => a.col - b.col);
  return cells.map((c) => c.value);
}

function getAttr(attrsStr: string, name: string): string | null {
  const re = new RegExp(
    `\\b${name}\\s*=\\s*"([^"]*)"|\\b${name}\\s*=\\s*'([^']*)'`,
    'i',
  );
  const m = attrsStr.match(re);
  if (!m) {
    return null;
  }
  return m[1] ?? m[2] ?? null;
}
