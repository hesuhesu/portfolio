import { Line } from 'react-chartjs-2';
import { useState, useCallback, useRef, useMemo, useEffect } from 'react';
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import {
  frequencyPositions,
  mainFrequencies,
  parseAudiogramData,
  dataFrequencies,
} from './interface/audiogram';
import type {
  Audiogram,
  AudiogramChartProps,
  AudiogramDataPoint,
  DatasetConfig,
} from './interface/audiogram';
import icoClampRed from '../../../../assets/icons/ico01(red).svg';
import icoURed from '../../../../assets/icons/ico02(red).svg';
import icoORectRed from '../../../../assets/icons/ico03(red).svg';
import icoTriRed from '../../../../assets/icons/ico04(red).svg';
import icoMRed from '../../../../assets/icons/ico05(red).svg';
import icoORed from '../../../../assets/icons/ico07(red).svg';
import icoClampBlue from '../../../../assets/icons/ico01(blue).svg';
import icoUBlue from '../../../../assets/icons/ico02(blue).svg';
import icoORectBlue from '../../../../assets/icons/ico03(blue).svg';
import icoTriBlue from '../../../../assets/icons/ico04(blue).svg';
import icoMBlue from '../../../../assets/icons/ico05(blue).svg';
import icoSquareBlue from '../../../../assets/icons/ico_square_blue.svg';
import icoOBlue from '../../../../assets/icons/ico07(blue).svg';
import icoXRed from '../../../../assets/icons/ico08(red).svg';
import icoXBlue from '../../../../assets/icons/ico08(blue).svg';
import ico09Red from '../../../../assets/icons/ico09(red).svg';
import ico09Blue from '../../../../assets/icons/ico09(blue).svg';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
);

// 타입 정의
type IconType = 'clamp' | 'u' | 'orect' | 'tri' | 'm' | 'o' | 'x' | 'square';

const DataType = {
  CLICK: 'Click',
  SHIFT_CLICK: 'ShiftClick',
  UCL_CLICK: 'UclClick',
  MCL_CLICK: 'MclClick',
  FF: 'Ff',
  CLICK_MASKING: 'ClickMasking',
  SHIFT_CLICK_MASKING: 'ShiftClickMasking',
} as const;
type DataType = (typeof DataType)[keyof typeof DataType];

const EarSide = {
  RIGHT: 'r',
  LEFT: 'l',
} as const;
type EarSide = (typeof EarSide)[keyof typeof EarSide];

interface DataTypeConfig {
  iconRight: IconType;
  iconLeft: IconType;
  label: string;
  isMasking: boolean;
  needsOffset: boolean;
}

// 데이터 타입별 설정
const DATA_TYPE_CONFIG: Record<DataType, DataTypeConfig> = {
  [DataType.CLICK]: {
    iconRight: 'o',
    iconLeft: 'x', // L귀는 X 아이콘
    label: '기도',
    isMasking: false,
    needsOffset: false,
  },
  [DataType.SHIFT_CLICK]: {
    iconRight: 'clamp',
    iconLeft: 'clamp',
    label: '골도',
    isMasking: false,
    needsOffset: true,
  },
  [DataType.UCL_CLICK]: {
    iconRight: 'u',
    iconLeft: 'u',
    label: 'UCL',
    isMasking: false,
    needsOffset: false,
  },
  [DataType.MCL_CLICK]: {
    iconRight: 'm',
    iconLeft: 'm',
    label: 'MCL',
    isMasking: false,
    needsOffset: false,
  },
  [DataType.FF]: {
    iconRight: 'orect',
    iconLeft: 'orect',
    label: 'FF',
    isMasking: false,
    needsOffset: false,
  },
  [DataType.CLICK_MASKING]: {
    iconRight: 'tri',
    iconLeft: 'square',
    label: '마스킹기도',
    isMasking: true,
    needsOffset: false,
  },
  [DataType.SHIFT_CLICK_MASKING]: {
    iconRight: 'm',
    iconLeft: 'm',
    label: '마스킹골도',
    isMasking: true,
    needsOffset: true,
  },
};

// x(NR) 표시 대상: 기도·골도·기도마스킹·골도마스킹
const NR_DATA_TYPES: DataType[] = [
  DataType.CLICK,
  DataType.SHIFT_CLICK,
  DataType.CLICK_MASKING,
  DataType.SHIFT_CLICK_MASKING,
];

const NR_BONE_DATA_TYPES: DataType[] = [DataType.SHIFT_CLICK];

const NR_ARROW_OFFSET_Y = 9;
const NR_ARROW_OFFSET_X_R = -4;
const NR_ARROW_OFFSET_X_L = 4;

// 귀 방향별 색상
const EAR_COLORS = {
  [EarSide.RIGHT]: { color: '#FF5D5D', iconColor: 'red' as const },
  [EarSide.LEFT]: { color: '#42A5F5', iconColor: 'blue' as const },
};

// ============================================================
// 더미(샘플) 데이터
// audiogramData / selectedAudiograms가 모두 비어있을 때 사용됩니다.
// 실제 API 연동 로직(props)은 변경하지 않았습니다.
// 값 순서는 dataFrequencies와 동일: 125,250,500,750,1000,1500,2000,3000,4000,6000,8000
// ============================================================
const DUMMY_AUDIOGRAM: Audiogram = {
  audiogramId: -1,
  customerId: -1,
  createdAt: '',
  updatedAt: '',

  rSrt: 45,
  rMcl: 60,
  rUcl: 95,
  rWrsSpeechLv: 60,
  rWrsSpeechScore: 88,
  rWrsNoiseLv: 65,
  rWrsNoiseScore: 76,
  rSrs: 90,
  rSrsNoiseLv: 65,
  rSrsNoiseScore: 80,

  lSrt: 48,
  lMcl: 62,
  lUcl: 98,
  lWrsSpeechLv: 60,
  lWrsSpeechScore: 84,
  lWrsNoiseLv: 65,
  lWrsNoiseScore: 70,
  lSrs: 86,
  lSrsNoiseLv: 65,
  lSrsNoiseScore: 75,

  inspectDt: '샘플 데이터',
  remark: '더미 데이터입니다 (실제 데이터 없음)',

  // 오른쪽 (R)
  rClick: '20,25,30,,35,,40,,45,,50', // 기도
  rShiftClick: '15,20,,,30,,35,,,,', // 골도
  rUclClick: '90,90,,,95,,95,,100,,100', // UCL
  rMclClick: '55,60,,,60,,65,,65,,70', // MCL
  rClickMasking: ',,,,,,,,,,', // 기도(마스킹) - 미사용
  rShiftClickMasking: ',,,,,,,,,,', // 골도(마스킹) - 미사용
  rFf: ',,,,,,,,,,', // FF(Aided) - 미사용

  // 왼쪽 (L)
  lClick: '25,30,35,,40x,,45,,50,,55', // 기도 (1000Hz NR 예시)
  lShiftClick: '20,25,,,30,,35,,,,', // 골도
  lUclClick: '92,92,,,98,,98,,102,,105', // UCL
  lMclClick: '58,62,,,62,,68,,68,,72', // MCL
  lClickMasking: ',,,,,,,,,,', // 기도(마스킹) - 미사용
  lShiftClickMasking: ',,,,,,,,,,', // 골도(마스킹) - 미사용
  lFf: ',,,,,,,,,,', // FF(Unaided) - 미사용
};

// 아이콘 캐시 시스템
const iconCache = new Map<string, HTMLImageElement | HTMLCanvasElement>();
const preloadedImages = new Map<string, HTMLImageElement>();

// 모든 아이콘 이미지 프리로딩
const preloadAllImages = async () => {
  if (preloadedImages.size > 0) return; // 이미 로드됨

  const imageMap = {
    clamp_red: icoClampRed,
    clamp_blue: icoClampBlue,
    u_red: icoURed,
    u_blue: icoUBlue,
    orect_red: icoORectRed,
    orect_blue: icoORectBlue,
    tri_red: icoTriRed,
    tri_blue: icoTriBlue,
    m_red: icoMRed,
    m_blue: icoMBlue,
    square_blue: icoSquareBlue,
    o_red: icoORed,
    o_blue: icoOBlue,
    x_red: icoXRed,
    x_blue: icoXBlue,
    ico09_red: ico09Red,
    ico09_blue: ico09Blue,
  };

  const loadPromises = Object.entries(imageMap).map(([key, src]) => {
    return new Promise<void>((resolve) => {
      const img = new Image();
      if (key === 'ico09_red' || key === 'ico09_blue') {
        img.width = 4;
        img.height = 5;
      } else {
        img.width = 12;
        img.height = 12;
      }
      img.onload = () => {
        preloadedImages.set(key, img);
        resolve();
      };
      img.onerror = () => {
        console.warn(`Failed to load image: ${key}`);
        resolve();
      };
      img.src = src;
    });
  });

  await Promise.all(loadPromises);
  console.log('All audiogram icons preloaded successfully');
};

// 커스텀 pointStyle 생성 함수 (Chart.js 호환) - 좌우 대칭 지원 + 캐싱
const createCustomPointStyle = (
  color: string,
  name: IconType,
  isLeft?: boolean,
): HTMLImageElement | HTMLCanvasElement => {
  // 캐시 키 생성
  const cacheKey = `${name}_${color}_${isLeft ? 'left' : 'right'}`;

  // 캐시된 아이콘이 있으면 반환
  if (iconCache.has(cacheKey)) {
    return iconCache.get(cacheKey)!;
  }

  // 프리로드된 이미지 키 생성
  const imageKey = `${name}_${color}`;
  const preloadedImg = preloadedImages.get(imageKey);

  if (!preloadedImg) {
    console.warn(`Preloaded image not found: ${imageKey}`);
    // 프리로드 실패시 빈 Canvas 반환 (에러 방지)
    const emptyCanvas = document.createElement('canvas');
    emptyCanvas.width = 12;
    emptyCanvas.height = 12;
    return emptyCanvas;
  }

  let result: HTMLImageElement | HTMLCanvasElement;

  if (isLeft) {
    // 좌측 귀인 경우 Canvas를 사용해서 좌우 반전된 아이콘 생성
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    canvas.width = 12;
    canvas.height = 12;

    // 동기적으로 Canvas에 그리기 (이미지가 이미 로드됨)
    ctx.save();
    ctx.scale(-1, 1); // 수평 반전
    ctx.drawImage(preloadedImg, -12, 0, 12, 12);
    ctx.restore();

    result = canvas;
  } else {
    // 우측 귀는 프리로드된 이미지를 그대로 사용
    result = preloadedImg;
  }

  // 캐시에 저장
  iconCache.set(cacheKey, result);

  return result;
};

const drawNrArrowOverlay = (
  ctx: CanvasRenderingContext2D,
  pixelX: number,
  pixelY: number,
  color: 'red' | 'blue',
  invertX = false,
) => {
  const arrowImg = preloadedImages.get(`ico09_${color}`);
  if (!arrowImg) return;

  const drawW = 8;
  const drawH = 10;
  let offsetX = color === 'red' ? NR_ARROW_OFFSET_X_R : NR_ARROW_OFFSET_X_L;
  if (invertX) offsetX = -offsetX;
  ctx.drawImage(
    arrowImg,
    0,
    0,
    arrowImg.naturalWidth || 4,
    arrowImg.naturalHeight || 5,
    pixelX - drawW / 2 + offsetX,
    pixelY - drawH / 2 + NR_ARROW_OFFSET_Y,
    drawW,
    drawH,
  );
};

type AudiogramLineDataset = {
  data: unknown[];
  nrArrowColor?: 'red' | 'blue';
  nrPointFlags?: boolean[];
  nrArrowInvertX?: boolean;
};

const audiogramNrArrowPlugin = {
  id: 'audiogramNrArrow',
  afterDatasetsDraw: (chart: ChartJS<'line'>) => {
    const { ctx } = chart;

    chart.data.datasets.forEach((dataset, datasetIndex) => {
      const ds = dataset as AudiogramLineDataset;
      if (!ds.nrArrowColor) return;

      const meta = chart.getDatasetMeta(datasetIndex);
      if (!meta.visible) return;

      meta.data.forEach((element, index) => {
        const raw = ds.data[index];
        const hasNr =
          (typeof raw === 'object' &&
            raw !== null &&
            'hasNr' in raw &&
            Boolean((raw as AudiogramDataPoint).hasNr)) ||
          Boolean(ds.nrPointFlags?.[index]);
        if (!hasNr) return;

        const point = element as { x: number; y: number; skip?: boolean };
        if (point.skip) return;

        drawNrArrowOverlay(
          ctx,
          point.x,
          point.y,
          ds.nrArrowColor!,
          ds.nrArrowInvertX,
        );
      });
    });
  },
};

// FF(Aided/Unaided) 차트 표기: Aided=A, Unaided=S (회색)
const FF_CHART_COLOR = '#9E9E9E';

const createGrayLetterPointStyle = (letter: 'A' | 'S'): HTMLCanvasElement => {
  const cacheKey = `gray_letter_2x_${letter}`;
  const cached = iconCache.get(cacheKey);
  if (cached) {
    return cached as HTMLCanvasElement;
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  canvas.width = 24;
  canvas.height = 24;
  ctx.font = 'bold 20px Arial, sans-serif';
  ctx.fillStyle = FF_CHART_COLOR;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 12, 13);

  iconCache.set(cacheKey, canvas);
  return canvas;
};

// FF 데이터셋: rFf=Aided(A), lFf=Unaided(S)
const createFfDataset = (
  data: AudiogramDataPoint[],
  earSide: EarSide,
  inspectDate?: string,
) => {
  const labelBase = earSide === EarSide.RIGHT ? 'Aided' : 'Unaided';
  const label = inspectDate ? `${labelBase} (${inspectDate})` : labelBase;
  const letter = earSide === EarSide.RIGHT ? 'A' : 'S';

  return {
    label,
    data,
    fill: false,
    tension: 0,
    borderColor: FF_CHART_COLOR,
    backgroundColor: FF_CHART_COLOR,
    pointRadius: 8.2,
    hoverRadius: 8.2,
    pointStyle: createGrayLetterPointStyle(letter),
    borderWidth: 1,
    spanGaps: false,
  };
};

// 설정 획득 함수
const getDatasetConfiguration = (
  dataType: DataType,
  earSide: EarSide,
): {
  color: string;
  iconColor: 'red' | 'blue';
  icon: IconType;
  label: string;
  needsOffset: boolean;
  isLeft: boolean;
} => {
  const typeConfig = DATA_TYPE_CONFIG[dataType];
  const earConfig = EAR_COLORS[earSide];

  // 귀 방향에 따라 다른 아이콘 선택
  const icon =
    earSide === EarSide.RIGHT ? typeConfig.iconRight : typeConfig.iconLeft;

  return {
    color: earConfig.color,
    iconColor: earConfig.iconColor,
    icon: icon,
    label: `${typeConfig.label}(${earSide === EarSide.RIGHT ? 'R' : 'L'})`,
    needsOffset: typeConfig.needsOffset,
    isLeft: earSide === EarSide.LEFT,
  };
};

// 데이터셋 생성 함수
const createDataset = (
  data: AudiogramDataPoint[],
  dataType: DataType,
  earSide: EarSide,
  inspectDate?: string,
) => {
  const config = getDatasetConfiguration(dataType, earSide);
  const label = inspectDate ? `${config.label} (${inspectDate})` : config.label;
  const supportsNr = NR_DATA_TYPES.includes(dataType);
  const pointStyle = createCustomPointStyle(
    config.iconColor,
    config.icon,
    config.isLeft,
  );

  // X좌표 오프셋 적용 (특정 아이콘만)
  const offsetData = data.map((point) => ({
    ...point,
    x: config.needsOffset
      ? config.isLeft
        ? point.x + 0.25 // L은 왼쪽으로
        : point.x - 0.25 // R은 오른쪽으로
      : point.x,
  }));

  return {
    label,
    data: offsetData,
    fill: false,
    tension: 0,
    borderColor: config.color,
    backgroundColor: config.color,
    pointRadius: 4.1,
    hoverRadius: 4.1,
    pointStyle,
    borderWidth: 1,
    spanGaps: false,
    nrArrowColor: supportsNr ? config.iconColor : undefined,
    nrPointFlags: supportsNr
      ? offsetData.map((point) => Boolean(point.hasNr))
      : undefined,
    nrArrowInvertX: supportsNr
      ? NR_BONE_DATA_TYPES.includes(dataType)
      : undefined,
  };
};

const backgroundPlugin = {
  id: 'audiogramBackground',
  beforeDraw: (chart: ChartJS<'line'>) => {
    const {
      ctx,
      chartArea: { top, bottom, left, right },
      scales: { y },
    } = chart;

    const ranges = [
      { from: -10, to: 0, color: '#fff' }, // Normal
      { from: 1, to: 20, color: '#E3EFF8' }, // Normal
      { from: 20, to: 40, color: '#F1F4E6' }, // Mild
      { from: 40, to: 60, color: '#E5DCE8' }, // Moderate
      { from: 60, to: 75, color: '#DAD4E8' }, // Severe
      { from: 75, to: 90, color: '#F9DEDC' }, // Profound
      { from: 90, to: 120, color: '#F3C0BF' }, // Profound
      { from: 120, to: 130, color: '#fff' }, // Normal
    ];

    ranges.forEach(({ from, to, color }) => {
      const yFrom = y.getPixelForValue(from);
      const yTo = y.getPixelForValue(to);

      ctx.fillStyle = color;
      ctx.fillRect(left, yTo, right - left, yFrom - yTo);
    });
  },
};

// 마우스 추적 격자선 플러그인
const crosshairPlugin = {
  id: 'crosshair',
  defaults: {
    enabled: false,
    mouseX: 0,
    mouseY: 0,
  },
  afterDatasetsDraw: (chart: ChartJS<'line'>, args: any, options: any) => {
    if (!options.enabled || !options.mouseX || !options.mouseY) return;

    const {
      ctx,
      chartArea: { top, bottom, left, right },
      scales: { x, y },
    } = chart;

    // 마우스 위치를 5dB 단위로 스냅
    const dataY = y.getValueForPixel(options.mouseY);
    if (dataY === undefined || dataY < -10 || dataY > 130) return;

    const snappedY = snapToFiveDB(dataY);
    const snappedYPixel = y.getPixelForValue(snappedY);

    // 마우스 위치를 가장 가까운 주파수로 스냅
    const dataX = x.getValueForPixel(options.mouseX);
    if (dataX === undefined) return;

    const frequencyIndex = findNearestFrequencyIndex(dataX);
    const snappedXPixel = x.getPixelForValue(
      frequencyPositions[dataFrequencies[frequencyIndex]],
    );

    // 범위 체크
    if (snappedYPixel < top || snappedYPixel > bottom) return;
    if (snappedXPixel < left || snappedXPixel > right) return;

    ctx.save();
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);

    // 수직선 (Y축)
    ctx.beginPath();
    ctx.moveTo(snappedXPixel, top);
    ctx.lineTo(snappedXPixel, bottom);
    ctx.stroke();

    // 수평선 (X축)
    ctx.beginPath();
    ctx.moveTo(left, snappedYPixel);
    ctx.lineTo(right, snappedYPixel);
    ctx.stroke();

    ctx.restore();
  },
};

// 유틸리티 함수들
const snapToFiveDB = (value: number): number => {
  return Math.round(value / 5) * 5;
};

const findNearestFrequencyIndex = (xPosition: number): number => {
  // X축 위치에서 가장 가까운 주파수 인덱스 찾기
  let nearestIndex = 0;
  let minDistance = Math.abs(
    frequencyPositions[dataFrequencies[0]] - xPosition,
  );

  dataFrequencies.forEach((freq, index) => {
    const distance = Math.abs(frequencyPositions[freq] - xPosition);
    if (distance < minDistance) {
      minDistance = distance;
      nearestIndex = index;
    }
  });

  return nearestIndex;
};

const AudiogramChart = ({
  titlesFontSize = 10,
  labelsFontSize = 8,
  audiogramData,
  selectedAudiograms,
  viewMode = '',
  onChartClick,
  activeTab,
  isMasking,
  isEditMode = false,
}: AudiogramChartProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const lastUpdateTime = useRef(0);
  const chartRef = useRef<any>(null);

  // 이미지 프리로딩
  useEffect(() => {
    preloadAllImages()
      .then(() => {
        setImagesLoaded(true);
      })
      .catch((error) => {
        console.error('Failed to preload audiogram images:', error);
        setImagesLoaded(true); // 실패해도 렌더링은 진행
      });
  }, []);

  // ----------------------------------------------------------
  // 더미 데이터 폴백: audiogramData와 selectedAudiograms가 모두
  // 비어있을 때(=API에서 받은 실제 데이터가 없을 때) 더미 데이터를 사용합니다.
  // 실제 데이터가 하나라도 있으면 더미는 전혀 개입하지 않습니다.
  // ----------------------------------------------------------
  const hasRealData =
    Boolean(audiogramData) ||
    Boolean(selectedAudiograms && selectedAudiograms.length > 0);

  const effectiveAudiogramData = hasRealData ? audiogramData : DUMMY_AUDIOGRAM;
  const effectiveSelectedAudiograms = hasRealData
    ? selectedAudiograms
    : undefined;

  // 단일 오디오그램의 모든 14개 필드 데이터를 처리하는 함수
  const getAllDataForAudiogram = (audiogram: Audiogram | null) => {
    if (!audiogram) {
      return {
        // R 귀 데이터
        rClick: [],
        rShiftClick: [],
        rUclClick: [],
        rMclClick: [],
        rFf: [],
        rClickMasking: [],
        rShiftClickMasking: [],
        // L 귀 데이터
        lClick: [],
        lShiftClick: [],
        lUclClick: [],
        lMclClick: [],
        lFf: [],
        lClickMasking: [],
        lShiftClickMasking: [],
      };
    }

    return {
      // R 귀 데이터
      rClick: parseAudiogramData(audiogram.rClick),
      rShiftClick: parseAudiogramData(audiogram.rShiftClick),
      rUclClick: parseAudiogramData(audiogram.rUclClick),
      rMclClick: parseAudiogramData(audiogram.rMclClick),
      rFf: parseAudiogramData(audiogram.rFf),
      rClickMasking: parseAudiogramData(audiogram.rClickMasking),
      rShiftClickMasking: parseAudiogramData(audiogram.rShiftClickMasking),
      // L 귀 데이터
      lClick: parseAudiogramData(audiogram.lClick),
      lShiftClick: parseAudiogramData(audiogram.lShiftClick),
      lUclClick: parseAudiogramData(audiogram.lUclClick),
      lMclClick: parseAudiogramData(audiogram.lMclClick),
      lFf: parseAudiogramData(audiogram.lFf),
      lClickMasking: parseAudiogramData(audiogram.lClickMasking),
      lShiftClickMasking: parseAudiogramData(audiogram.lShiftClickMasking),
    };
  };

  // 기존 단일 오디오그램 처리 (호환성 유지)
  const getAllData = () => {
    return getAllDataForAudiogram(effectiveAudiogramData || null);
  };

  // 오디오그램 데이터셋 생성 함수 (통합)
  const createDatasetsForAudiogram = (
    audiogram: Audiogram,
    inspectDate?: string,
  ): any[] => {
    const datasets: any[] = [];

    // 표시할 귀 방향 결정
    const earSidesToShow: EarSide[] = [];
    if (viewMode === '' || viewMode === 'right') {
      earSidesToShow.push(EarSide.RIGHT);
    }
    if (viewMode === '' || viewMode === 'left') {
      earSidesToShow.push(EarSide.LEFT);
    }

    // 각 귀 방향과 데이터 타입에 대해 처리
    earSidesToShow.forEach((earSide) => {
      Object.values(DataType).forEach((dataType) => {
        // 필드명 생성: 'r' + 'Click' = 'rClick'
        const fieldName = `${earSide}${dataType}` as keyof Audiogram;
        const fieldValue = audiogram[fieldName];
        const data = parseAudiogramData(
          typeof fieldValue === 'string' || fieldValue === undefined
            ? fieldValue
            : undefined,
        );

        if (data.length > 0) {
          if (dataType === DataType.FF) {
            datasets.push(createFfDataset(data, earSide, inspectDate));
          } else {
            datasets.push(createDataset(data, dataType, earSide, inspectDate));
          }
        }
      });
    });

    return datasets;
  };

  // 다중 오디오그램을 위한 데이터셋 생성 함수
  const createMultipleDatasets = () => {
    if (effectiveSelectedAudiograms && effectiveSelectedAudiograms.length > 1) {
      const datasets: any[] = [];

      effectiveSelectedAudiograms.forEach((audiogram) => {
        const inspectDate = audiogram.inspectDt;
        datasets.push(...createDatasetsForAudiogram(audiogram, inspectDate));
      });

      return datasets;
    }

    // 단일 오디오그램 처리 (기존 로직)
    return getSingleAudiogramDatasets();
  };

  // 기존 단일 오디오그램 데이터셋 생성 함수
  const getSingleAudiogramDatasets = () => {
    if (!effectiveAudiogramData) return [];
    return createDatasetsForAudiogram(effectiveAudiogramData);
  };

  // 최종 데이터셋 결정 (다중/단일 오디오그램 지원)
  const datasets = createMultipleDatasets();

  const data = {
    datasets,
  };

  // 차트 클릭 핸들러
  const handleChartClick = (event: any, elements: any[], chart: any) => {
    // 이벤트 버블링 방지 (View 모드에서 사이드바 차트 클릭 시 부모 요소 클릭 방지)
    if (event.native && event.native.stopPropagation) {
      event.native.stopPropagation();
    }

    if (!onChartClick || !isEditMode) return;

    // Chart.js onClick 이벤트에서 제공하는 x, y 사용
    const x = event.x;
    const y = event.y;

    const dataX = chart.scales.x.getValueForPixel(x);
    const dataY = chart.scales.y.getValueForPixel(y);

    // Y값 범위 체크 (-10 ~ 130)
    if (dataY < -10 || dataY > 130) return;

    // 5dB 단위로 스냅
    const snappedY = snapToFiveDB(dataY);

    // 가장 가까운 주파수 인덱스 찾기
    const frequencyIndex = findNearestFrequencyIndex(dataX);

    // 클릭 타입 판단 — native 이벤트에서 키 상태 확인 (alt=기도 NR, alt+shift=골도 NR)
    const nativeEvent = event.native;
    const isAlt = nativeEvent?.altKey;
    const isCtrl = nativeEvent?.ctrlKey || nativeEvent?.metaKey;
    const isShift = nativeEvent?.shiftKey;
    let clickType:
      | 'click'
      | 'shift'
      | 'ctrl'
      | 'ctrl-shift'
      | 'alt'
      | 'alt-shift' = 'click';

    if (isAlt && isShift) {
      clickType = 'alt-shift';
    } else if (isAlt) {
      clickType = 'alt';
    } else if (isCtrl && isShift) {
      clickType = 'ctrl-shift';
    } else if (isShift) {
      clickType = 'shift';
    } else if (isCtrl) {
      clickType = 'ctrl';
    }

    // 콜백 호출
    onChartClick(clickType, frequencyIndex, snappedY);
  };

  // 마우스 호버 핸들러 (throttled)
  const handleChartHover = useCallback(
    (event: any, elements: any[], chart: any) => {
      if (!isEditMode) return;

      const now = Date.now();
      if (now - lastUpdateTime.current < 16) return; // ~60fps throttle
      lastUpdateTime.current = now;

      const x = event.x;
      const y = event.y;

      // 이전 위치와 비교해서 변화가 있을 때만 업데이트
      setMousePosition((prev) => {
        if (Math.abs(prev.x - x) < 5 && Math.abs(prev.y - y) < 5) {
          return prev; // 작은 변화는 무시
        }
        return { x, y };
      });
    },
    [isEditMode],
  );

  const options = useMemo(
    () => ({
      animation: false as const,
      onClick: handleChartClick,
      onHover: isEditMode ? handleChartHover : undefined,
      plugins: {
        crosshair: {
          enabled: isEditMode && mousePosition.x > 0 && mousePosition.y > 0,
          mouseX: mousePosition.x,
          mouseY: mousePosition.y,
        },
        legend: {
          display: false, // 범례 숨김
        },
        tooltip: {
          mode: 'point' as const,
          intersect: false,
          callbacks: {
            title: (tooltipItems: any[]) => {
              const dataPoint = tooltipItems[0];
              if (dataPoint && dataPoint.parsed) {
                const xValue = dataPoint.parsed.x;
                // X값으로부터 주파수 찾기
                const freqEntry = Object.entries(frequencyPositions).find(
                  ([freq, pos]) => Math.abs(pos - xValue) < 0.1,
                );
                if (freqEntry) {
                  return `${freqEntry[0]}Hz`;
                }
              }
              return '';
            },
            label: (tooltipItem: any) => {
              const value = tooltipItem.parsed?.y;
              if (value !== null && value !== undefined) {
                return `${tooltipItem.dataset.label}: ${value}dB`;
              }
              return '';
            },
          },
        },
        datalabels: {
          display: false, // 기본적으로 datalabels 비활성화
        },
      },
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          grid: {
            color: '#BDBDBD',
            lineWidth: 1,
          },
          min: -10,
          max: 130,
          reverse: true,
          title: {
            display: true,
            text: '강도 (dB)',
            color: '#222',
            font: {
              size: titlesFontSize,
            },
          },
          ticks: {
            stepSize: 10,
            color: '#777',
            font: {
              size: labelsFontSize,
            },
          },
        },
        x: {
          position: 'top' as const,
          grid: {
            color: '#BDBDBD',
            lineWidth: 1,
          },
          title: {
            display: true,
            text: '주파수(Hz)',
            color: '#222',
            font: {
              size: titlesFontSize,
            },
          },
          ticks: {
            color: '#777',
            font: {
              size: labelsFontSize,
            },
            stepSize: 1,
            callback: function (value: any) {
              // 정수 위치에서만 주파수 표시
              const index = Math.round(value);
              return index >= 0 && index < mainFrequencies.length
                ? mainFrequencies[index]
                : '';
            },
          },
          // Linear scale 설정
          type: 'linear' as const,
          min: -1,
          max: 7,
        },
      },
    }),
    [
      handleChartClick,
      handleChartHover,
      isEditMode,
      mousePosition.x,
      mousePosition.y,
      titlesFontSize,
      labelsFontSize,
    ],
  );

  // Canvas에 직접 contextmenu 이벤트 리스너 추가
  useEffect(() => {
    if (!chartRef.current || !isEditMode) return;

    const canvas = chartRef.current.canvas;
    if (!canvas) return;

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (!onChartClick || !chartRef.current) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const chart = chartRef.current;
      const dataX = chart.scales.x.getValueForPixel(x);
      const dataY = chart.scales.y.getValueForPixel(y);

      // Y값 범위 체크 (-10 ~ 130)
      if (dataY < -10 || dataY > 130) return;

      // 5dB 단위로 스냅
      const snappedY = snapToFiveDB(dataY);

      // 가장 가까운 주파수 인덱스 찾기
      const frequencyIndex = findNearestFrequencyIndex(dataX);

      // 우클릭 시 키 상태 확인
      const isCtrl = e.ctrlKey || e.metaKey;
      const isShift = e.shiftKey;
      const deleteType:
        | 'delete'
        | 'delete-shift'
        | 'delete-ctrl'
        | 'delete-ctrl-shift' =
        isCtrl && isShift
          ? 'delete-ctrl-shift'
          : isShift
            ? 'delete-shift'
            : isCtrl
              ? 'delete-ctrl'
              : 'delete';

      // 삭제 콜백 호출
      onChartClick(deleteType, frequencyIndex, snappedY);
    };

    canvas.addEventListener('contextmenu', handleContextMenu);

    return () => {
      canvas.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [isEditMode, onChartClick]);

  // 이미지 로딩 중에는 차트를 렌더링하지 않음
  if (!imagesLoaded) {
    return null;
  }

  return (
    <Line
      ref={chartRef}
      data={data}
      options={options}
      plugins={[backgroundPlugin, crosshairPlugin, audiogramNrArrowPlugin]}
    />
  );
};

export default AudiogramChart;
