export interface Audiogram {
  audiogramId?: number; // pk autoincrement
  customerId?: number; // fk
  createdAt: string;
  updatedAt: string;

  // 참고사항입력 : 오른쪽
  rSrt: number; // SRT(어음청취역치)
  rMcl: number; // MCL(최적수준)
  rUcl: number; // UCL(불쾌수준)
  rWrsSpeechLv: number; // WRS Speech Level
  rWrsSpeechScore: number; // WRS Speech Score
  rWrsNoiseLv: number; // WRS Noise Level
  rWrsNoiseScore: number; // WRS Noise Score
  rSrsSpeechLv: number; // SRS Speech Level
  rSrs: number; // SRS Score (문장인지도 %)
  rSrsNoiseLv: number; // SRS Noise Level
  rSrsNoiseScore: number; // SRS Noise Score

  // 참고사항입력 : 왼쪽
  lSrt: number; // SRT(어음청취역치)
  lMcl: number; // MCL(최적수준)
  lUcl: number; // UCL(불쾌수준)
  lWrsSpeechLv: number; // WRS Speech Level
  lWrsSpeechScore: number; // WRS Speech Score
  lWrsNoiseLv: number; // WRS Noise Level
  lWrsNoiseScore: number; // WRS Noise Score
  lSrsSpeechLv: number; // SRS Speech Level
  lSrs: number; // SRS Score (문장인지도 %)
  lSrsNoiseLv: number; // SRS Noise Level
  lSrsNoiseScore: number; // SRS Noise Score

  // 어음청력 AU(양이) — Unaided(전)
  auWrsSpeechLv: number;
  auWrsSpeechScore: number;
  auWrsNoiseLv: number;
  auWrsNoiseScore: number;
  auSrsSpeechLv: number;
  auSrs: number;
  auSrsNoiseLv: number;
  auSrsNoiseScore: number;

  // 어음청력 Aided(후) — R/L
  rAidedWrsSpeechLv: number;
  lAidedWrsSpeechLv: number;
  rAidedWrsSpeechScore: number;
  lAidedWrsSpeechScore: number;
  rAidedWrsNoiseLv: number;
  lAidedWrsNoiseLv: number;
  rAidedWrsNoiseScore: number;
  lAidedWrsNoiseScore: number;
  rAidedSrsSpeechLv: number;
  lAidedSrsSpeechLv: number;
  rAidedSrs: number;
  lAidedSrs: number;
  rAidedSrsNoiseLv: number;
  lAidedSrsNoiseLv: number;
  rAidedSrsNoiseScore: number;
  lAidedSrsNoiseScore: number;

  // 어음청력 AU(양이) — Aided(후)
  auAidedWrsSpeechLv: number;
  auAidedWrsSpeechScore: number;
  auAidedWrsNoiseLv: number;
  auAidedWrsNoiseScore: number;
  auAidedSrsSpeechLv: number;
  auAidedSrs: number;
  auAidedSrsNoiseLv: number;
  auAidedSrsNoiseScore: number;

  inspectDt: string; // 청력검사일
  remark: string; // 비고

  // 그래프 값은 11개까지 갖는다
  // 그래프 값 : 오른쪽
  rClick: string; // 기도
  rShiftClick: string; // 골도
  rUclClick: string; // ucl
  rMclClick: string; // mcl (오디오차트, 어음검사 rMcl과 무관)
  rClickMasking: string; // 기도(마스킹)
  rShiftClickMasking: string; // 골도(마스킹)
  rFf: string; // ff(aided)

  // 그래프 값 : 왼쪽
  lClick: string; // 기도
  lShiftClick: string; // 골도
  lUclClick: string; // ucl
  lMclClick: string; // mcl (오디오차트, 어음검사 lMcl과 무관)
  lClickMasking: string; // 기도(마스킹)
  lShiftClickMasking: string; // 골도(마스킹)
  lFf: string; // ff(aided)
}

// AudiogramChart 관련 타입들
export interface AudiogramChartProps {
  titlesFontSize?: number;
  labelsFontSize?: number;
  audiogramData?: Audiogram | null;
  selectedAudiograms?: Audiogram[]; // 다중 오디오그램 지원
  viewMode?: 'left' | 'right' | '';
  onChartClick?: (
    clickType:
      | 'click'
      | 'shift'
      | 'ctrl'
      | 'ctrl-shift'
      | 'alt'
      | 'alt-shift'
      | 'delete'
      | 'delete-shift'
      | 'delete-ctrl'
      | 'delete-ctrl-shift',
    frequencyIndex: number,
    dbValue: number,
  ) => void;
  activeTab?: 'R' | 'L';
  isMasking?: boolean;
  isEditMode?: boolean;
}

// 7가지 데이터 유형 키
export type AudiogramDataType =
  | 'click'
  | 'shiftClick'
  | 'uclClick'
  | 'mclClick'
  | 'clickMasking'
  | 'shiftClickMasking'
  | 'uclClickMasking'
  | 'ff';

// 데이터셋 설정 타입
export interface DatasetConfig {
  pointStyle: any;
  color: string;
  label: string;
}

// 주요 주파수와 위치 매핑 (균등 간격)
export const mainFrequencies = [
  '125',
  '250',
  '500',
  '1000',
  '2000',
  '4000',
  '8000',
];

// 모든 주파수와 X축 위치 매핑
export const frequencyPositions: Record<string, number> = {
  '125': 0, // 첫 번째 주요 위치
  '250': 1, // 두 번째 주요 위치
  '500': 2, // 세 번째 주요 위치
  '750': 2.5, // 500과 1000 사이
  '1000': 3, // 네 번째 주요 위치
  '1500': 3.5, // 1000과 2000 사이
  '2000': 4, // 다섯 번째 주요 위치
  '3000': 4.5, // 2000과 4000 사이
  '4000': 5, // 여섯 번째 주요 위치
  '6000': 5.5, // 4000과 8000 사이
  '8000': 6, // 일곱 번째 주요 위치
};

// 데이터 순서에 따른 주파수 배열 (11개)
export const dataFrequencies = [
  '125',
  '250',
  '500',
  '750',
  '1000',
  '1500',
  '2000',
  '3000',
  '4000',
  '6000',
  '8000',
];

// Chart.js 데이터 포인트 타입
export interface AudiogramDataPoint {
  x: number;
  y: number | null;
  /** x(NR) 포함 값(40x, x40, 1x 등) — 기도·골도 계열에서 화살표 오버레이 */
  hasNr?: boolean;
}

// 쉼표로 구분된 문자열을 차트 데이터로 변환하는 함수
export const parseAudiogramData = (
  dataString: string | undefined,
): AudiogramDataPoint[] => {
  if (!dataString || dataString === '') {
    return [];
  }

  const values = dataString.split(',');
  const dataPoints: AudiogramDataPoint[] = [];

  dataFrequencies.forEach((freq, index) => {
    const trimmed = (values[index] ?? '').trim();
    if (!trimmed || trimmed === 'undefined') return;

    const hasNr = /x/i.test(trimmed);
    let y: number | null = null;

    if (hasNr) {
      const numMatch = trimmed.match(/(\d+(?:\.\d+)?)/);
      if (numMatch) {
        y = parseFloat(numMatch[1]);
      }
    } else {
      const num = parseFloat(trimmed);
      if (!isNaN(num)) {
        y = num;
      }
    }

    if (y === null || isNaN(y)) return;

    dataPoints.push({
      x: frequencyPositions[freq],
      y,
      ...(hasNr ? { hasNr: true } : {}),
    });
  });

  return dataPoints;
};

export const DefaultAudiogram: Audiogram = {
  createdAt: '',
  updatedAt: '',
  rSrt: 0,
  rMcl: 0,
  rUcl: 0,
  rWrsSpeechLv: 0,
  rWrsSpeechScore: 0,
  rWrsNoiseLv: 0,
  rWrsNoiseScore: 0,
  rSrsSpeechLv: 0,
  rSrs: 0,
  rSrsNoiseLv: 0,
  rSrsNoiseScore: 0,
  lSrt: 0,
  lMcl: 0,
  lUcl: 0,
  lWrsSpeechLv: 0,
  lWrsSpeechScore: 0,
  lWrsNoiseLv: 0,
  lWrsNoiseScore: 0,
  lSrsSpeechLv: 0,
  lSrs: 0,
  lSrsNoiseLv: 0,
  lSrsNoiseScore: 0,
  auWrsSpeechLv: 0,
  auWrsSpeechScore: 0,
  auWrsNoiseLv: 0,
  auWrsNoiseScore: 0,
  auSrsSpeechLv: 0,
  auSrs: 0,
  auSrsNoiseLv: 0,
  auSrsNoiseScore: 0,
  rAidedWrsSpeechLv: 0,
  lAidedWrsSpeechLv: 0,
  rAidedWrsSpeechScore: 0,
  lAidedWrsSpeechScore: 0,
  rAidedWrsNoiseLv: 0,
  lAidedWrsNoiseLv: 0,
  rAidedWrsNoiseScore: 0,
  lAidedWrsNoiseScore: 0,
  rAidedSrsSpeechLv: 0,
  lAidedSrsSpeechLv: 0,
  rAidedSrs: 0,
  lAidedSrs: 0,
  rAidedSrsNoiseLv: 0,
  lAidedSrsNoiseLv: 0,
  rAidedSrsNoiseScore: 0,
  lAidedSrsNoiseScore: 0,
  auAidedWrsSpeechLv: 0,
  auAidedWrsSpeechScore: 0,
  auAidedWrsNoiseLv: 0,
  auAidedWrsNoiseScore: 0,
  auAidedSrsSpeechLv: 0,
  auAidedSrs: 0,
  auAidedSrsNoiseLv: 0,
  auAidedSrsNoiseScore: 0,
  inspectDt: '',
  remark: '',
  rClick: ',,,,,,,,,,',
  rShiftClick: ',,,,,,,,,,',
  rUclClick: ',,,,,,,,,,',
  rMclClick: ',,,,,,,,,,',
  rClickMasking: ',,,,,,,,,,',
  rShiftClickMasking: ',,,,,,,,,,',
  rFf: ',,,,,,,,,,,',
  lClick: ',,,,,,,,,,',
  lShiftClick: ',,,,,,,,,,',
  lUclClick: ',,,,,,,,,,',
  lMclClick: ',,,,,,,,,,',
  lClickMasking: ',,,,,,,,,,',
  lShiftClickMasking: ',,,,,,,,,,',
  lFf: ',,,,,,,,,,',
};
