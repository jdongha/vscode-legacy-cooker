/**
 * Grid 파싱 결과 + Dataset 정보로 RealGrid 필드/컬럼 TypeScript 코드 생성
 */

import type { ParsedGrid, GridColumnDef } from './gridParser';
import type { Dataset, ColInfo } from './xmlParser';
import { mapTypeToRealGridValueType } from './typeMapper';

export interface GenerateGridColumnsInput {
  grids: ParsedGrid[];
  datasets: Dataset[];
  /** 출력 파일 상단 주석용 (예: 화면명) */
  sourceName?: string;
}

export interface GenerateGridColumnsResult {
  content: string;
  /** 생성된 그리드별 변수명 (예: ['animalListFields', 'animalListColumns']) */
  exportedNames: string[];
}

/**
 * ds_AnimalList -> animalList (접두어 제거 후 camelCase)
 */
function datasetIdToVarName(datasetId: string): string {
  const raw = datasetId.replace(/^ds_/, '');
  if (!raw) {
    return 'grid';
  }
  return raw.charAt(0).toLowerCase() + raw.slice(1);
}

/**
 * 그리드 컬럼 정의 + Dataset colinfo로 필드 데이터 타입 추론
 */
function inferFieldDataType(
  colid: string,
  colinfo: ColInfo | undefined,
  bodyCol: GridColumnDef | undefined,
): { valueType: string; dateFormat?: string } {
  const fromDisplay = bodyCol?.display;
  const mask = bodyCol?.mask;

  if (fromDisplay === 'checkbox') {
    return { valueType: 'TEXT' }; // RealGrid check는 보통 1/0, Y/N 등 TEXT
  }
  if (fromDisplay === 'number') {
    return { valueType: 'NUMBER' };
  }
  if (mask && mask.includes(':') && (mask.includes('-') || mask.includes('#'))) {
    return { valueType: 'DATETIME', dateFormat: 'yyyy-MM-dd HH:mm:ss' };
  }
  if (mask && (mask.includes('-') || /#.*#.*#/.test(mask))) {
    return { valueType: 'DATE', dateFormat: 'yyyy-MM-dd' };
  }

  const fromColinfo = colinfo?.type;
  const valueType = mapTypeToRealGridValueType(fromColinfo ?? 'STRING');
  const dateFormat =
    valueType === 'DATETIME'
      ? 'yyyy-MM-dd HH:mm:ss'
      : valueType === 'DATE'
        ? 'yyyy-MM-dd'
        : undefined;
  return { valueType, dateFormat };
}

/**
 * align -> styleName
 */
function alignToStyleName(align?: string): string {
  if (!align) {
    return 'left-column';
  }
  const a = align.toLowerCase();
  if (a === 'center') {
    return 'center-column';
  }
  if (a === 'right') {
    return 'right-column';
  }
  return 'left-column';
}

/**
 * 필드 한 줄 코드 생성
 */
function fieldLine(col: ColInfo, valueType: string, dateFormat?: string): string {
  const comment = ` // ${col.id}`;
  if (dateFormat) {
    return `  { fieldName: '${col.id}', dataType: ValueType.${valueType}, dateFormat: '${dateFormat}' },${comment}`;
  }
  return `  { fieldName: '${col.id}', dataType: ValueType.${valueType} },${comment}`;
}

/**
 * 컬럼 한 개 코드 생성 (객체 여러 줄)
 */
function columnBlock(
  gridCol: GridColumnDef,
  colinfo: ColInfo | undefined,
  valueType: string,
  dateFormat?: string,
): string {
  const { colid, width, headerText, display, align, mask } = gridCol;
  const styleName = alignToStyleName(align);
  const lines: string[] = [];
  lines.push(`  {`);
  lines.push(`    name: '${colid}',`);
  lines.push(`    fieldName: '${colid}',`);
  lines.push(`    header: { text: '${headerText.replace(/'/g, "\\'")}' },`);
  lines.push(`    width: ${width},`);
  lines.push(`    styleName: '${styleName}',`);

  if (display === 'checkbox') {
    lines.push(`    editable: true,`);
    lines.push(`    renderer: {`);
    lines.push(`      type: 'check',`);
    lines.push(`      trueValues: '1',`);
    lines.push(`      falseValues: '0',`);
    lines.push(`    },`);
  } else {
    lines.push(`    editable: false,`);
    if (valueType === 'NUMBER') {
      lines.push(`    numberFormat: '#,##0',`);
    }
    if (valueType === 'DATETIME' && dateFormat) {
      lines.push(`    datetimeFormat: '${dateFormat}',`);
    }
  }
  lines.push(`  },`);
  return lines.join('\n');
}

/**
 * 한 그리드에 대한 필드/컬럼 코드 생성
 */
function generateOneGrid(
  grid: ParsedGrid,
  dataset: Dataset | undefined,
): { fieldsCode: string; columnsCode: string; varBase: string } {
  const varBase = datasetIdToVarName(grid.bindDatasetId);
  const colinfos = dataset?.columns ?? [];
  const colinfoMap = new Map(colinfos.map((c) => [c.id, c]));
  const gridColByColid = new Map(grid.columns.map((c) => [c.colid, c]));

  // Fields: 그리드에 등장하는 colid 순서대로 + 나머지 dataset 컬럼
  const colidsInOrder = grid.columns.map((c) => c.colid).filter(Boolean);
  const colidsSet = new Set(colidsInOrder);
  const restCols = colinfos.filter((c) => !colidsSet.has(c.id));
  const fieldCols: ColInfo[] = [];
  for (const id of colidsInOrder) {
    const c = colinfos.find((x) => x.id === id);
    if (c) {
      fieldCols.push(c);
    }
  }
  fieldCols.push(...restCols);

  const fieldLines: string[] = [];
  for (const col of fieldCols) {
    const gridCol = gridColByColid.get(col.id);
    const { valueType, dateFormat } = inferFieldDataType(
      col.id,
      col,
      gridCol ?? undefined,
    );
    fieldLines.push(fieldLine(col, valueType, dateFormat));
  }

  const fieldsCode = `export const ${varBase}Fields = [\n${fieldLines.join('\n')}\n];`;

  const columnBlocks: string[] = [];
  for (const gridCol of grid.columns) {
    if (!gridCol.colid) {
      continue;
    }
    const colinfo = colinfoMap.get(gridCol.colid);
    const { valueType, dateFormat } = inferFieldDataType(
      gridCol.colid,
      colinfo,
      gridCol,
    );
    columnBlocks.push(columnBlock(gridCol, colinfo, valueType, dateFormat));
  }

  const columnsCode =
    `export const ${varBase}Columns = [\n` +
    columnBlocks.join('\n') +
    '\n];';

  return { fieldsCode, columnsCode, varBase };
}

/**
 * 여러 그리드에 대한 RealGrid 필드/컬럼 정의 TypeScript 코드 생성
 */
export function generateGridColumns(
  input: GenerateGridColumnsInput,
): GenerateGridColumnsResult {
  const { grids, datasets, sourceName } = input;
  const datasetMap = new Map(datasets.map((d) => [d.id, d]));
  const exportedNames: string[] = [];
  const sections: string[] = [];

  sections.push("import { ValueType } from 'realgrid';");
  sections.push('');
  sections.push('/**');
  sections.push(
    ` * RealGrid 필드/컬럼 정의 (자동 생성)${sourceName ? ` - ${sourceName}` : ''}`,
  );
  sections.push(' */');
  sections.push('');

  for (const grid of grids) {
    const dataset = datasetMap.get(grid.bindDatasetId);
    const { fieldsCode, columnsCode, varBase } = generateOneGrid(
      grid,
      dataset,
    );
    exportedNames.push(`${varBase}Fields`, `${varBase}Columns`);
    sections.push(`// ${grid.gridId} (${grid.bindDatasetId})`);
    sections.push(fieldsCode);
    sections.push('');
    sections.push(columnsCode);
    sections.push('');
  }

  const content = sections.join('\n').trimEnd() + '\n';
  return { content, exportedNames };
}
