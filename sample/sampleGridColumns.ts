import { ValueType } from 'realgrid';

/**
 * 동물농장 관리 시스템 - RealGrid 필드/컬럼 정의
 */

// ============================================================
// 동물 목록 (ds_AnimalList) 필드 및 컬럼 정의
// ============================================================
export const animalListFields = [
  { fieldName: 'chk', dataType: ValueType.TEXT }, // 체크
  { fieldName: 'animalId', dataType: ValueType.TEXT }, // 동물ID
  { fieldName: 'animalName', dataType: ValueType.TEXT }, // 동물명
  { fieldName: 'animalType', dataType: ValueType.TEXT }, // 동물종류
  { fieldName: 'age', dataType: ValueType.NUMBER }, // 나이
  { fieldName: 'weight', dataType: ValueType.NUMBER }, // 체중(kg)
  { fieldName: 'healthStatus', dataType: ValueType.TEXT }, // 건강상태
  { fieldName: 'status', dataType: ValueType.TEXT }, // 상태
  { fieldName: 'statusReason', dataType: ValueType.TEXT }, // 상태사유
  { fieldName: 'statusCode', dataType: ValueType.TEXT }, // 상태코드
  {
    fieldName: 'statusDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd HH:mm:ss',
  }, // 상태변경일시
  { fieldName: 'penNumber', dataType: ValueType.TEXT }, // 우리번호
  { fieldName: 'feedType', dataType: ValueType.TEXT }, // 사료종류
  { fieldName: 'isActive', dataType: ValueType.TEXT }, // 활성여부
];

export const animalListColumns = [
  {
    name: 'chk',
    fieldName: 'chk',
    header: { text: '' },
    width: 50,
    styleName: 'center-column',
    editable: true,
    renderer: {
      type: 'check',
      trueValues: '1',
      falseValues: '0',
    },
  },
  {
    name: 'animalName',
    fieldName: 'animalName',
    header: { text: '동물명' },
    width: 150,
    styleName: 'left-column',
    editable: false,
  },
  {
    name: 'animalId',
    fieldName: 'animalId',
    header: { text: '동물ID' },
    width: 100,
    styleName: 'center-column link-column',
    editable: false,
  },
  {
    name: 'animalType',
    fieldName: 'animalType',
    header: { text: '동물종류' },
    width: 100,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'age',
    fieldName: 'age',
    header: { text: '나이' },
    width: 80,
    styleName: 'right-column',
    editable: false,
    numberFormat: '#,##0',
  },
  {
    name: 'weight',
    fieldName: 'weight',
    header: { text: '체중(kg)' },
    width: 100,
    styleName: 'right-column',
    editable: false,
    numberFormat: '#,##0.0',
  },
  {
    name: 'healthStatus',
    fieldName: 'healthStatus',
    header: { text: '건강상태' },
    width: 100,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'status',
    fieldName: 'status',
    header: { text: '상태' },
    width: 100,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'statusDate',
    fieldName: 'statusDate',
    header: { text: '상태변경일시' },
    width: 150,
    styleName: 'center-column',
    editable: false,
    datetimeFormat: 'yyyy-MM-dd HH:mm:ss',
  },
];

// ============================================================
// 동물 상세 (ds_AnimalDetail) 필드 및 컬럼 정의
// ============================================================
export const animalDetailFields = [
  { fieldName: 'animalId', dataType: ValueType.TEXT }, // 동물ID
  { fieldName: 'animalName', dataType: ValueType.TEXT }, // 동물명
  { fieldName: 'animalType', dataType: ValueType.TEXT }, // 동물종류
  { fieldName: 'age', dataType: ValueType.NUMBER }, // 나이
  { fieldName: 'weight', dataType: ValueType.NUMBER }, // 체중(kg)
  { fieldName: 'healthStatus', dataType: ValueType.TEXT }, // 건강상태
  { fieldName: 'penNumber', dataType: ValueType.TEXT }, // 우리번호
  { fieldName: 'feedType', dataType: ValueType.TEXT }, // 사료종류
  { fieldName: 'feedAmount', dataType: ValueType.NUMBER }, // 사료량(kg)
  { fieldName: 'caretakerId', dataType: ValueType.TEXT }, // 담당자ID
  { fieldName: 'caretakerName', dataType: ValueType.TEXT }, // 담당자명
  { fieldName: 'caretakerPhone', dataType: ValueType.TEXT }, // 담당자연락처
  {
    fieldName: 'birthDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd',
  }, // 출생일
  {
    fieldName: 'arrivalDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd',
  }, // 입소일
  { fieldName: 'vaccinationStatus', dataType: ValueType.TEXT }, // 예방접종상태
  {
    fieldName: 'lastCheckupDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd',
  }, // 최종건강검진일
  {
    fieldName: 'nextCheckupDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd',
  }, // 다음건강검진일
  { fieldName: 'breedingStatus', dataType: ValueType.TEXT }, // 번식상태
  { fieldName: 'milkProduction', dataType: ValueType.NUMBER }, // 우유생산량(L)
  { fieldName: 'eggProduction', dataType: ValueType.NUMBER }, // 달걀생산량(개)
  { fieldName: 'notes', dataType: ValueType.TEXT }, // 비고
  { fieldName: 'isActive', dataType: ValueType.TEXT }, // 활성여부
  { fieldName: 'status', dataType: ValueType.TEXT }, // 상태
  { fieldName: 'statusReason', dataType: ValueType.TEXT }, // 상태사유
  {
    fieldName: 'statusDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd HH:mm:ss',
  }, // 상태변경일시
];

// ============================================================
// 동물 속성 목록 (ds_AnimalAttributeList) 필드 및 컬럼 정의
// ============================================================
export const animalAttributeFields = [
  { fieldName: 'chk', dataType: ValueType.TEXT }, // 체크
  { fieldName: 'attrAnimalId', dataType: ValueType.TEXT }, // 속성ID
  { fieldName: 'attrAnimalName', dataType: ValueType.TEXT }, // 속성명
  { fieldName: 'color', dataType: ValueType.TEXT }, // 색상
  { fieldName: 'size', dataType: ValueType.TEXT }, // 크기
  { fieldName: 'gender', dataType: ValueType.TEXT }, // 성별
  { fieldName: 'breed', dataType: ValueType.TEXT }, // 품종
  { fieldName: 'healthScore', dataType: ValueType.NUMBER }, // 건강점수
  { fieldName: 'activityLevel', dataType: ValueType.TEXT }, // 활동수준
  { fieldName: 'status', dataType: ValueType.TEXT }, // 상태
  {
    fieldName: 'statusDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd HH:mm:ss',
  }, // 상태변경일
  { fieldName: 'statusReason', dataType: ValueType.TEXT }, // 상태사유
  { fieldName: 'statusCode', dataType: ValueType.TEXT }, // 상태코드
  { fieldName: 'attrVal1', dataType: ValueType.TEXT }, // 속성값1
  { fieldName: 'attrVal2', dataType: ValueType.TEXT }, // 속성값2
  { fieldName: 'attrVal3', dataType: ValueType.TEXT }, // 속성값3
  { fieldName: 'attrVal4', dataType: ValueType.TEXT }, // 속성값4
];

export const animalAttributeColumns = [
  {
    name: 'chk',
    fieldName: 'chk',
    header: { text: '' },
    width: 35,
    styleName: 'center-column',
    editable: true,
    renderer: {
      type: 'check',
      trueValues: '1',
      falseValues: '0',
    },
  },
  {
    name: 'attrAnimalId',
    fieldName: 'attrAnimalId',
    header: { text: '속성ID' },
    width: 120,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'attrAnimalName',
    fieldName: 'attrAnimalName',
    header: { text: '속성명' },
    width: 130,
    styleName: 'left-column',
    editable: true,
    editor: { maxLength: 50 },
  },
  {
    name: 'color',
    fieldName: 'color',
    header: { text: '색상' },
    width: 80,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 20 },
  },
  {
    name: 'size',
    fieldName: 'size',
    header: { text: '크기' },
    width: 80,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 20 },
  },
  {
    name: 'gender',
    fieldName: 'gender',
    header: { text: '성별' },
    width: 70,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 10 },
  },
  {
    name: 'breed',
    fieldName: 'breed',
    header: { text: '품종' },
    width: 100,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 30 },
  },
  {
    name: 'healthScore',
    fieldName: 'healthScore',
    header: { text: '건강점수' },
    width: 80,
    styleName: 'right-column',
    editable: true,
    numberFormat: '#,##0',
  },
  {
    name: 'activityLevel',
    fieldName: 'activityLevel',
    header: { text: '활동수준' },
    width: 80,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 20 },
  },
  {
    name: 'status',
    fieldName: 'status',
    header: { text: '상태' },
    width: 80,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'statusDate',
    fieldName: 'statusDate',
    header: { text: '상태변경일' },
    width: 150,
    styleName: 'center-column',
    editable: false,
    datetimeFormat: 'yyyy-MM-dd HH:mm:ss',
  },
];

// ============================================================
// 우리 목록 (ds_PenList) 필드 및 컬럼 정의
// ============================================================
export const penListFields = [
  { fieldName: 'chk', dataType: ValueType.TEXT }, // 체크
  { fieldName: 'penId', dataType: ValueType.TEXT }, // 우리ID
  { fieldName: 'penName', dataType: ValueType.TEXT }, // 우리명
  { fieldName: 'penType', dataType: ValueType.TEXT }, // 우리종류
  { fieldName: 'capacity', dataType: ValueType.NUMBER }, // 수용가능수
  { fieldName: 'currentCount', dataType: ValueType.NUMBER }, // 현재수용수
  { fieldName: 'location', dataType: ValueType.TEXT }, // 위치
  { fieldName: 'isAvailable', dataType: ValueType.TEXT }, // 사용가능여부
];

export const penListColumns = [
  {
    name: 'chk',
    fieldName: 'chk',
    header: { text: '' },
    width: 50,
    styleName: 'center-column',
    editable: true,
    renderer: {
      type: 'check',
      trueValues: '1',
      falseValues: '0',
    },
  },
  {
    name: 'penId',
    fieldName: 'penId',
    header: { text: '우리ID' },
    width: 100,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'penName',
    fieldName: 'penName',
    header: {
      text: '우리명',
      template: "<span class='required'>우리명</span>",
    },
    width: 150,
    styleName: 'left-column',
    editable: true,
    editor: { maxLength: 50 },
  },
  {
    name: 'penType',
    fieldName: 'penType',
    header: { text: '우리종류' },
    width: 100,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 20 },
  },
  {
    name: 'capacity',
    fieldName: 'capacity',
    header: { text: '수용가능수' },
    width: 100,
    styleName: 'right-column',
    editable: true,
    numberFormat: '#,##0',
  },
  {
    name: 'currentCount',
    fieldName: 'currentCount',
    header: { text: '현재수용수' },
    width: 100,
    styleName: 'right-column',
    editable: false,
    numberFormat: '#,##0',
  },
  {
    name: 'location',
    fieldName: 'location',
    header: { text: '위치' },
    width: 120,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 50 },
  },
  {
    name: 'isAvailable',
    fieldName: 'isAvailable',
    header: { text: '사용가능' },
    width: 80,
    styleName: 'center-column',
    editable: false,
    renderer: {
      type: 'check',
      trueValues: 'Y',
      falseValues: 'N',
    },
  },
];

// ============================================================
// 담당자 목록 (ds_CaretakerList) 필드 및 컬럼 정의
// ============================================================

// 전화번호 포맷
const telFormat = (value: string) => {
  if (!value) {
    return '';
  }

  let strMask = '###-####-####';

  if (value.substring(0, 2) === '02') {
    if (value.length === 9) {
      strMask = '##-###-####';
    }
    if (value.length === 10) {
      strMask = '##-####-####';
    }
  } else if (
    value.substring(0, 3) === '050' ||
    value.substring(0, 4) === '0130' ||
    value.substring(0, 4) === '0303'
  ) {
    if (value.length === 11) {
      strMask = '####-###-####';
    }
    if (value.length === 12) {
      strMask = '####-####-####';
    }
  } else {
    if (value.length === 10) {
      strMask = '###-###-####';
    }
    if (value.length === 11) {
      strMask = '###-####-####';
    }
  }

  const strMaskArr = strMask.split('-');
  const formattedValue = value.replace(
    new RegExp(
      `(\\d{${strMaskArr[0].length}})(\\d{${strMaskArr[1].length}})(\\d{${strMaskArr[2].length}})`,
    ),
    '$1-$2-$3',
  );

  return formattedValue;
};

export const caretakerListFields = [
  { fieldName: 'chk', dataType: ValueType.TEXT }, // 체크
  { fieldName: 'caretakerId', dataType: ValueType.TEXT }, // 담당자ID
  { fieldName: 'caretakerName', dataType: ValueType.TEXT }, // 담당자명
  { fieldName: 'caretakerPhone', dataType: ValueType.TEXT }, // 담당자연락처
  { fieldName: 'specialty', dataType: ValueType.TEXT }, // 전문분야
  { fieldName: 'experience', dataType: ValueType.TEXT }, // 경력
  { fieldName: 'isActive', dataType: ValueType.TEXT }, // 활성여부
];

export const caretakerListColumns = [
  {
    name: 'chk',
    fieldName: 'chk',
    header: { text: '' },
    width: 50,
    styleName: 'center-column',
    editable: true,
    renderer: {
      type: 'check',
      trueValues: '1',
      falseValues: '0',
    },
  },
  {
    name: 'caretakerId',
    fieldName: 'caretakerId',
    header: { text: '담당자ID' },
    width: 110,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'caretakerName',
    fieldName: 'caretakerName',
    header: {
      text: '담당자명',
      template: "<span class='required'>담당자명</span>",
    },
    width: 100,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 50 },
  },
  {
    name: 'caretakerPhone',
    fieldName: 'caretakerPhone',
    header: {
      text: '연락처',
      template: "<span class='required'>연락처</span>",
    },
    width: 130,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 20 },
    displayCallback: (grid: any, index: any, value: string) => {
      if (!value) {
        return;
      }
      return telFormat(value);
    },
  },
  {
    name: 'specialty',
    fieldName: 'specialty',
    header: { text: '전문분야' },
    width: 150,
    styleName: 'left-column',
    editable: true,
    editor: { maxLength: 100 },
  },
  {
    name: 'experience',
    fieldName: 'experience',
    header: { text: '경력' },
    width: 80,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 20 },
  },
  {
    name: 'isActive',
    fieldName: 'isActive',
    header: { text: '활성' },
    width: 70,
    styleName: 'center-column',
    editable: false,
    renderer: {
      type: 'check',
      trueValues: 'Y',
      falseValues: 'N',
    },
  },
];

// ============================================================
// 급식 일정 (ds_FeedSchedule) 필드 및 컬럼 정의
// ============================================================
export const feedScheduleFields = [
  { fieldName: 'animalId', dataType: ValueType.TEXT }, // 동물ID
  { fieldName: 'feedType', dataType: ValueType.TEXT }, // 사료종류
  { fieldName: 'feedAmount', dataType: ValueType.NUMBER }, // 사료량(kg)
  { fieldName: 'feedTime', dataType: ValueType.TEXT }, // 급식시간
  {
    fieldName: 'scheduleDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd',
  }, // 예정일
  { fieldName: 'isCompleted', dataType: ValueType.TEXT }, // 완료여부
  { fieldName: 'caretakerId', dataType: ValueType.TEXT }, // 담당자ID
];

export const feedScheduleColumns = [
  {
    name: 'animalId',
    fieldName: 'animalId',
    header: { text: '동물ID' },
    width: 100,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'feedType',
    fieldName: 'feedType',
    header: { text: '사료종류' },
    width: 100,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 30 },
  },
  {
    name: 'feedAmount',
    fieldName: 'feedAmount',
    header: { text: '사료량(kg)' },
    width: 100,
    styleName: 'right-column',
    editable: true,
    numberFormat: '#,##0.0',
  },
  {
    name: 'feedTime',
    fieldName: 'feedTime',
    header: { text: '급식시간' },
    width: 100,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 10 },
  },
  {
    name: 'scheduleDate',
    fieldName: 'scheduleDate',
    header: { text: '예정일' },
    width: 120,
    styleName: 'center-column',
    editable: true,
    datetimeFormat: 'yyyy-MM-dd',
  },
  {
    name: 'isCompleted',
    fieldName: 'isCompleted',
    header: { text: '완료' },
    width: 70,
    styleName: 'center-column',
    editable: true,
    renderer: {
      type: 'check',
      trueValues: 'Y',
      falseValues: 'N',
    },
  },
  {
    name: 'caretakerId',
    fieldName: 'caretakerId',
    header: { text: '담당자ID' },
    width: 110,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 20 },
  },
];

// ============================================================
// 예방접종 기록 (ds_VaccinationRecord) 필드 및 컬럼 정의
// ============================================================
export const vaccinationRecordFields = [
  { fieldName: 'animalId', dataType: ValueType.TEXT }, // 동물ID
  { fieldName: 'vaccineType', dataType: ValueType.TEXT }, // 백신종류
  {
    fieldName: 'vaccinationDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd',
  }, // 접종일
  {
    fieldName: 'nextDueDate',
    dataType: ValueType.DATETIME,
    dateFormat: 'yyyy-MM-dd',
  }, // 다음접종예정일
  { fieldName: 'veterinarian', dataType: ValueType.TEXT }, // 수의사
  { fieldName: 'notes', dataType: ValueType.TEXT }, // 비고
];

export const vaccinationRecordColumns = [
  {
    name: 'animalId',
    fieldName: 'animalId',
    header: { text: '동물ID' },
    width: 100,
    styleName: 'center-column',
    editable: false,
  },
  {
    name: 'vaccineType',
    fieldName: 'vaccineType',
    header: {
      text: '백신종류',
      template: "<span class='required'>백신종류</span>",
    },
    width: 150,
    styleName: 'left-column',
    editable: true,
    editor: { maxLength: 50 },
  },
  {
    name: 'vaccinationDate',
    fieldName: 'vaccinationDate',
    header: {
      text: '접종일',
      template: "<span class='required'>접종일</span>",
    },
    width: 120,
    styleName: 'center-column',
    editable: true,
    datetimeFormat: 'yyyy-MM-dd',
  },
  {
    name: 'nextDueDate',
    fieldName: 'nextDueDate',
    header: { text: '다음접종예정일' },
    width: 130,
    styleName: 'center-column',
    editable: true,
    datetimeFormat: 'yyyy-MM-dd',
  },
  {
    name: 'veterinarian',
    fieldName: 'veterinarian',
    header: { text: '수의사' },
    width: 100,
    styleName: 'center-column',
    editable: true,
    editor: { maxLength: 50 },
  },
  {
    name: 'notes',
    fieldName: 'notes',
    header: { text: '비고' },
    width: 200,
    styleName: 'left-column',
    editable: true,
    editor: { maxLength: 200 },
  },
];

// ============================================================
// 공통 코드 (동물종류, 건강상태, 사료종류, 상태) 타입 정의
// ============================================================
export const animalTypeCodes = [
  { code: 'PIG', name: '돼지' },
  { code: 'COW', name: '소' },
  { code: 'CHK', name: '닭' },
  { code: 'SHP', name: '양' },
  { code: 'HRS', name: '말' },
  { code: 'DUCK', name: '오리' },
  { code: 'GOAT', name: '염소' },
];

export const healthStatusCodes = [
  { code: 'HEALTHY', name: '건강' },
  { code: 'WARNING', name: '주의' },
  { code: 'SICK', name: '병약' },
  { code: 'RECOVERING', name: '회복중' },
];

export const feedTypeCodes = [
  { code: 'FEED', name: '사료' },
  { code: 'HAY', name: '건초' },
  { code: 'GRAIN', name: '곡물' },
  { code: 'GRASS', name: '풀' },
  { code: 'MIXED', name: '혼합' },
];

export const statusCodes = [
  { code: 'ACTIVE', name: '활동중' },
  { code: 'REST', name: '휴식중' },
  { code: 'TREATMENT', name: '치료중' },
  { code: 'QUARANTINE', name: '격리중' },
  { code: 'RETIRED', name: '은퇴' },
];
