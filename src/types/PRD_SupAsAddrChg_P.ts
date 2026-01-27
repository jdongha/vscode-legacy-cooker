/**
 * Auto-generated TypeScript types from Miplatform XML
 * Generated at: 2026-01-27T04:34:51.985Z
 */

interface SupAsAddrList {
  /** chk (256) */
  chk?: string;
  /** modPsblYn (1) */
  modPsblYn?: string;
  /** asCentNm (100) */
  asCentNm?: string;
  /** baseAddr (500) */
  baseAddr?: string;
  /** dtlAddr (500) */
  dtlAddr?: string;
  /** zipcd (6) */
  zipcd?: string;
  /** asignrId (50) */
  asignrId?: string;
  /** asignrNm (50) */
  asignrNm?: string;
  /** dutyNm (50) */
  dutyNm?: string;
  /** celphnNo (20) */
  celphnNo?: string;
  /** telno (20) */
  telno?: string;
  /** extnsTelno (20) */
  extnsTelno?: string;
  /** faxNo (20) */
  faxNo?: string;
  /** intrntMailAddr (500) */
  intrntMailAddr?: string;
  /** asDpoAccntNo (20) */
  asDpoAccntNo?: string;
  /** noteCntnt (4000) */
  noteCntnt?: string;
  /** modDt (8) */
  modDt?: string;
  /** modrId (10) */
  modrId?: string;
  /** modrNm (50) */
  modrNm?: string;
  /** supAddrId (15) */
  supAddrId?: string;
  /** supAddrCd (4) */
  supAddrCd?: string;
  /** cntcTypCd (4) */
  cntcTypCd?: string;
  /** deptNm (50) */
  deptNm?: string;
  /** supCd (22) */
  supCd?: number;
  /** edtYn (0) */
  edtYn?: string;
  /** asCentYn (1) */
  asCentYn?: string;
  /** asCentUseCnt (22) */
  asCentUseCnt?: number;
  /** asCentTelno (20) */
  asCentTelno?: string;
  /** roadNmAddrUseYn (256) */
  roadNmAddrUseYn?: string;
  /** roadNmBaseAddr (256) */
  roadNmBaseAddr?: string;
  /** roadNmDtlAddr (256) */
  roadNmDtlAddr?: string;
  /** useBaseAddr (256) */
  useBaseAddr?: string;
  /** useDtlAddr (256) */
  useDtlAddr?: string;
  /** chgBaseAddr (256) */
  chgBaseAddr?: string;
  /** chgDtlAddr (256) */
  chgDtlAddr?: string;
}

interface SupDtlInfo {
  /** supCd (256) */
  supCd?: string;
}

interface ZipcdCdList_P {
  /** zipcd (256) */
  zipcd?: string;
  /** whlAddr (256) */
  whlAddr?: string;
  /** baseAddr (256) */
  baseAddr?: string;
  /** dtlAddr (256) */
  dtlAddr?: string;
  /** ebmyndnNm (256) */
  ebmyndnNm?: string;
  /** regonTelno (256) */
  regonTelno?: string;
  /** regonNm (256) */
  regonNm?: string;
  /** dlvImpsblYn (256) */
  dlvImpsblYn?: string;
  /** thedayDlvPsblYn (256) */
  thedayDlvPsblYn?: string;
  /** roadNmAddrUseYn (256) */
  roadNmAddrUseYn?: string;
  /** roadNmBaseAddr (256) */
  roadNmBaseAddr?: string;
  /** roadNmDtlAddr (256) */
  roadNmDtlAddr?: string;
}

interface ZipcdCdQryCond_P {
  /** ebmyndnNm (256) */
  ebmyndnNm?: string;
  /** zipcd (256) */
  zipcd?: string;
}

interface UseYn {
  /** cmmCd (256) */
  cmmCd?: string;
  /** cdVal (256) */
  cdVal?: string;
}

interface SupAsAddrListBak {
  /** chk (256) */
  chk?: string;
  /** modPsblYn (1) */
  modPsblYn?: string;
  /** asCentNm (100) */
  asCentNm?: string;
  /** baseAddr (500) */
  baseAddr?: string;
  /** dtlAddr (500) */
  dtlAddr?: string;
  /** zipcd (6) */
  zipcd?: string;
  /** asignrId (50) */
  asignrId?: string;
  /** asignrNm (50) */
  asignrNm?: string;
  /** dutyNm (50) */
  dutyNm?: string;
  /** celphnNo (20) */
  celphnNo?: string;
  /** telno (20) */
  telno?: string;
  /** extnsTelno (20) */
  extnsTelno?: string;
  /** faxNo (20) */
  faxNo?: string;
  /** intrntMailAddr (500) */
  intrntMailAddr?: string;
  /** asDpoAccntNo (20) */
  asDpoAccntNo?: string;
  /** noteCntnt (4000) */
  noteCntnt?: string;
  /** modDt (8) */
  modDt?: string;
  /** modrId (10) */
  modrId?: string;
  /** modrNm (50) */
  modrNm?: string;
  /** supAddrId (15) */
  supAddrId?: string;
  /** supAddrCd (4) */
  supAddrCd?: string;
  /** cntcTypCd (4) */
  cntcTypCd?: string;
  /** deptNm (50) */
  deptNm?: string;
  /** supCd (22) */
  supCd?: number;
  /** edtYn (0) */
  edtYn?: string;
  /** asCentYn (1) */
  asCentYn?: string;
  /** asCentUseCnt (22) */
  asCentUseCnt?: number;
  /** asCentTelno (20) */
  asCentTelno?: string;
}

export type {
  SupAsAddrList,
  SupDtlInfo,
  ZipcdCdList_P,
  ZipcdCdQryCond_P,
  UseYn,
  SupAsAddrListBak
};
