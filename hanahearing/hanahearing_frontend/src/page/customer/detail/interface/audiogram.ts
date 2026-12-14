export interface Audiogram {
  audiogramId?: number; // pk autoincrement
  customerId?: number; // fk
  createdAt: string;
  updatedAt: string;

  // 참고사항입력 : 오른쪽
  rSrt: number; // SRT(어음청취역치)
  rMcl: number; // MCL(최적수준)
  rUcl: number; // UCL(불쾌수준)
  rWrsSpeechLv: number | null; // WRS Speech Level
  rWrsSpeechScore: number | null; // WRS Speech Score
  rWrsNoiseLv: number | null; // WRS Noise Level
  rWrsNoiseScore: number | null; // WRS Noise Score
  rSrsSpeechLv: number | null; // SRS Speech Level
  rSrs: number | null; // SRS Score (문장인지도 %)
  rSrsNoiseLv: number | null; // SRS Noise Level
  rSrsNoiseScore: number | null; // SRS Noise Score

  // 참고사항입력 : 왼쪽
  lSrt: number; // SRT(어음청취역치)
  lMcl: number; // MCL(최적수준)
  lUcl: number; // UCL(불쾌수준)
  lWrsSpeechLv: number | null; // WRS Speech Level
  lWrsSpeechScore: number | null; // WRS Speech Score
  lWrsNoiseLv: number | null; // WRS Noise Level
  lWrsNoiseScore: number | null; // WRS Noise Score
  lSrsSpeechLv: number | null; // SRS Speech Level
  lSrs: number | null; // SRS Score (문장인지도 %)
  lSrsNoiseLv: number | null; // SRS Noise Level
  lSrsNoiseScore: number | null; // SRS Noise Score

  // 어음청력 AU(양이) — Unaided(전)
  auWrsSpeechLv: number | null;
  auWrsSpeechScore: number | null;
  auWrsNoiseLv: number | null;
  auWrsNoiseScore: number | null;
  auSrsSpeechLv: number | null;
  auSrs: number | null;
  auSrsNoiseLv: number | null;
  auSrsNoiseScore: number | null;

  // 어음청력 Aided(후) — R/L
  rAidedWrsSpeechLv: number | null;
  lAidedWrsSpeechLv: number | null;
  rAidedWrsSpeechScore: number | null;
  lAidedWrsSpeechScore: number | null;
  rAidedWrsNoiseLv: number | null;
  lAidedWrsNoiseLv: number | null;
  rAidedWrsNoiseScore: number | null;
  lAidedWrsNoiseScore: number | null;
  rAidedSrsSpeechLv: number | null;
  lAidedSrsSpeechLv: number | null;
  rAidedSrs: number | null;
  lAidedSrs: number | null;
  rAidedSrsNoiseLv: number | null;
  lAidedSrsNoiseLv: number | null;
  rAidedSrsNoiseScore: number | null;
  lAidedSrsNoiseScore: number | null;

  // 어음청력 AU(양이) — Aided(후)
  auAidedWrsSpeechLv: number | null;
  auAidedWrsSpeechScore: number | null;
  auAidedWrsNoiseLv: number | null;
  auAidedWrsNoiseScore: number | null;
  auAidedSrsSpeechLv: number | null;
  auAidedSrs: number | null;
  auAidedSrsNoiseLv: number | null;
  auAidedSrsNoiseScore: number | null;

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
  rUclClickMasking?: string; // ucl(마스킹)
  rFf: string; // ff(aided)

  // 그래프 값 : 왼쪽
  lClick: string; // 기도
  lShiftClick: string; // 골도
  lUclClick: string; // ucl
  lMclClick: string; // mcl (오디오차트, 어음검사 lMcl과 무관)
  lClickMasking: string; // 기도(마스킹)
  lShiftClickMasking: string; // 골도(마스킹)
  lUclClickMasking?: string; // ucl(마스킹)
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
  rWrsSpeechLv: null,
  rWrsSpeechScore: null,
  rWrsNoiseLv: null,
  rWrsNoiseScore: null,
  rSrsSpeechLv: null,
  rSrs: null,
  rSrsNoiseLv: null,
  rSrsNoiseScore: null,
  lSrt: 0,
  lMcl: 0,
  lUcl: 0,
  lWrsSpeechLv: null,
  lWrsSpeechScore: null,
  lWrsNoiseLv: null,
  lWrsNoiseScore: null,
  lSrsSpeechLv: null,
  lSrs: null,
  lSrsNoiseLv: null,
  lSrsNoiseScore: null,
  auWrsSpeechLv: null,
  auWrsSpeechScore: null,
  auWrsNoiseLv: null,
  auWrsNoiseScore: null,
  auSrsSpeechLv: null,
  auSrs: null,
  auSrsNoiseLv: null,
  auSrsNoiseScore: null,
  rAidedWrsSpeechLv: null,
  lAidedWrsSpeechLv: null,
  rAidedWrsSpeechScore: null,
  lAidedWrsSpeechScore: null,
  rAidedWrsNoiseLv: null,
  lAidedWrsNoiseLv: null,
  rAidedWrsNoiseScore: null,
  lAidedWrsNoiseScore: null,
  rAidedSrsSpeechLv: null,
  lAidedSrsSpeechLv: null,
  rAidedSrs: null,
  lAidedSrs: null,
  rAidedSrsNoiseLv: null,
  lAidedSrsNoiseLv: null,
  rAidedSrsNoiseScore: null,
  lAidedSrsNoiseScore: null,
  auAidedWrsSpeechLv: null,
  auAidedWrsSpeechScore: null,
  auAidedWrsNoiseLv: null,
  auAidedWrsNoiseScore: null,
  auAidedSrsSpeechLv: null,
  auAidedSrs: null,
  auAidedSrsNoiseLv: null,
  auAidedSrsNoiseScore: null,
  inspectDt: '',
  remark: '',
  rClick: ',,,,,,,,,,',
  rShiftClick: ',,,,,,,,,,',
  rUclClick: ',,,,,,,,,,',
  rMclClick: ',,,,,,,,,,',
  rClickMasking: ',,,,,,,,,,',
  rShiftClickMasking: ',,,,,,,,,,',
  rUclClickMasking: ',,,,,,,,,,',
  rFf: ',,,,,,,,,,,',
  lClick: ',,,,,,,,,,',
  lShiftClick: ',,,,,,,,,,',
  lUclClick: ',,,,,,,,,,',
  lMclClick: ',,,,,,,,,,',
  lClickMasking: ',,,,,,,,,,',
  lShiftClickMasking: ',,,,,,,,,,',
  lUclClickMasking: ',,,,,,,,,,',
  lFf: ',,,,,,,,,,',
};
