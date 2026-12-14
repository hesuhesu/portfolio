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
import icoClampRed from '../../../assets/icons/ico01(red).svg';
import icoURed from '../../../assets/icons/ico02(red).svg';
import icoORectRed from '../../../assets/icons/ico03(red).svg';
import icoTriRed from '../../../assets/icons/ico04(red).svg';
import icoMRed from '../../../assets/icons/ico05(red).svg';
import icoORed from '../../../assets/icons/ico07(red).svg';
import icoClampBlue from '../../../assets/icons/ico01(blue).svg';
import icoUBlue from '../../../assets/icons/ico02(blue).svg';
import icoORectBlue from '../../../assets/icons/ico03(blue).svg';
import icoTriBlue from '../../../assets/icons/ico04(blue).svg';
import icoMBlue from '../../../assets/icons/ico05(blue).svg';
import icoSquareBlue from '../../../assets/icons/ico_square_blue.svg';
import icoOBlue from '../../../assets/icons/ico07(blue).svg';
import icoXRed from '../../../assets/icons/ico08(red).svg';
import icoXBlue from '../../../assets/icons/ico08(blue).svg';
import ico09Red from '../../../assets/icons/ico09(red).svg';
import ico09Blue from '../../../assets/icons/ico09(blue).svg';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
);

// íƒ€ìž… ì •ì˜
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

// ë°ì´í„° íƒ€ìž…ë³„ ì„¤ì •
const DATA_TYPE_CONFIG: Record<DataType, DataTypeConfig> = {
  [DataType.CLICK]: {
    iconRight: 'o',
    iconLeft: 'x', // Lê·€ëŠ” X ì•„ì´ì½˜
    label: 'ê¸°ë„',
    isMasking: false,
    needsOffset: false,
  },
  [DataType.SHIFT_CLICK]: {
    iconRight: 'clamp',
    iconLeft: 'clamp',
    label: 'ê³¨ë„',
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
    label: 'ë§ˆìŠ¤í‚¹ê¸°ë„',
    isMasking: true,
    needsOffset: false,
  },
  [DataType.SHIFT_CLICK_MASKING]: {
    iconRight: 'm',
    iconLeft: 'm',
    label: 'ë§ˆìŠ¤í‚¹ê³¨ë„',
    isMasking: true,
    needsOffset: true,
  },
};

// x(NR) í‘œì‹œ ëŒ€ìƒ: ê¸°ë„Â·ê³¨ë„Â·ê¸°ë„ë§ˆìŠ¤í‚¹Â·ê³¨ë„ë§ˆìŠ¤í‚¹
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

// ê·€ ë°©í–¥ë³„ ìƒ‰ìƒ
const EAR_COLORS = {
  [EarSide.RIGHT]: { color: '#FF5D5D', iconColor: 'red' as const },
  [EarSide.LEFT]: { color: '#42A5F5', iconColor: 'blue' as const },
};

// ============================================================
// ë”ë¯¸(ìƒ˜í”Œ) ë°ì´í„°
// audiogramData / selectedAudiogramsê°€ ëª¨ë‘ ë¹„ì–´ìžˆì„ ë•Œ ì‚¬ìš©ë©ë‹ˆë‹¤.
// ì‹¤ì œ API ì—°ë™ ë¡œì§(props)ì€ ë³€ê²½í•˜ì§€ ì•Šì•˜ìŠµë‹ˆë‹¤.
// ê°’ ìˆœì„œëŠ” dataFrequenciesì™€ ë™ì¼: 125,250,500,750,1000,1500,2000,3000,4000,6000,8000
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
  rSrsSpeechLv: 60,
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
  lSrsSpeechLv: 60,
  lSrs: 86,
  lSrsNoiseLv: 65,
  lSrsNoiseScore: 75,

  auWrsSpeechLv: 60,
  auWrsSpeechScore: 86,
  auWrsNoiseLv: 65,
  auWrsNoiseScore: 73,
  auSrsSpeechLv: 60,
  auSrs: 88,
  auSrsNoiseLv: 65,
  auSrsNoiseScore: 78,

  rAidedWrsSpeechLv: 55,
  lAidedWrsSpeechLv: 56,
  rAidedWrsSpeechScore: 92,
  lAidedWrsSpeechScore: 90,
  rAidedWrsNoiseLv: 60,
  lAidedWrsNoiseLv: 61,
  rAidedWrsNoiseScore: 85,
  lAidedWrsNoiseScore: 83,
  rAidedSrsSpeechLv: 55,
  lAidedSrsSpeechLv: 56,
  rAidedSrs: 94,
  lAidedSrs: 92,
  rAidedSrsNoiseLv: 60,
  lAidedSrsNoiseLv: 61,
  rAidedSrsNoiseScore: 88,
  lAidedSrsNoiseScore: 86,

  auAidedWrsSpeechLv: 55,
  auAidedWrsSpeechScore: 91,
  auAidedWrsNoiseLv: 60,
  auAidedWrsNoiseScore: 84,
  auAidedSrsSpeechLv: 55,
  auAidedSrs: 93,
  auAidedSrsNoiseLv: 60,
  auAidedSrsNoiseScore: 87,

  inspectDt: '샘플 데이터',
  remark: 'ë”ë¯¸ ë°ì´í„°ìž…ë‹ˆë‹¤ (ì‹¤ì œ ë°ì´í„° ì—†ìŒ)',

  // ì˜¤ë¥¸ìª½ (R)
  rClick: '20,25,30,,35,,40,,45,,50', // ê¸°ë„
  rShiftClick: '15,20,,,30,,35,,,,', // ê³¨ë„
  rUclClick: '90,90,,,95,,95,,100,,100', // UCL
  rMclClick: '55,60,,,60,,65,,65,,70', // MCL
  rClickMasking: ',,,,,,,,,,', // ê¸°ë„(ë§ˆìŠ¤í‚¹) - ë¯¸ì‚¬ìš©
  rShiftClickMasking: ',,,,,,,,,,', // ê³¨ë„(ë§ˆìŠ¤í‚¹) - ë¯¸ì‚¬ìš©
  rFf: ',,,,,,,,,,', // FF(Aided) - ë¯¸ì‚¬ìš©

  // ì™¼ìª½ (L)
  lClick: '25,30,35,,40x,,45,,50,,55', // ê¸°ë„ (1000Hz NR ì˜ˆì‹œ)
  lShiftClick: '20,25,,,30,,35,,,,', // ê³¨ë„
  lUclClick: '92,92,,,98,,98,,102,,105', // UCL
  lMclClick: '58,62,,,62,,68,,68,,72', // MCL
  lClickMasking: ',,,,,,,,,,', // ê¸°ë„(ë§ˆìŠ¤í‚¹) - ë¯¸ì‚¬ìš©
  lShiftClickMasking: ',,,,,,,,,,', // ê³¨ë„(ë§ˆìŠ¤í‚¹) - ë¯¸ì‚¬ìš©
  lFf: ',,,,,,,,,,', // FF(Unaided) - ë¯¸ì‚¬ìš©
};

// ì•„ì´ì½˜ ìºì‹œ ì‹œìŠ¤í…œ
const iconCache = new Map<string, HTMLImageElement | HTMLCanvasElement>();
const preloadedImages = new Map<string, HTMLImageElement>();

// ëª¨ë“  ì•„ì´ì½˜ ì´ë¯¸ì§€ í”„ë¦¬ë¡œë”©
const preloadAllImages = async () => {
  if (preloadedImages.size > 0) return; // ì´ë¯¸ ë¡œë“œë¨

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

// ì»¤ìŠ¤í…€ pointStyle ìƒì„± í•¨ìˆ˜ (Chart.js í˜¸í™˜) - ì¢Œìš° ëŒ€ì¹­ ì§€ì› + ìºì‹±
const createCustomPointStyle = (
  color: string,
  name: IconType,
  isLeft?: boolean,
): HTMLImageElement | HTMLCanvasElement => {
  // ìºì‹œ í‚¤ ìƒì„±
  const cacheKey = `${name}_${color}_${isLeft ? 'left' : 'right'}`;

  // ìºì‹œëœ ì•„ì´ì½˜ì´ ìžˆìœ¼ë©´ ë°˜í™˜
  if (iconCache.has(cacheKey)) {
    return iconCache.get(cacheKey)!;
  }

  // í”„ë¦¬ë¡œë“œëœ ì´ë¯¸ì§€ í‚¤ ìƒì„±
  const imageKey = `${name}_${color}`;
  const preloadedImg = preloadedImages.get(imageKey);

  if (!preloadedImg) {
    console.warn(`Preloaded image not found: ${imageKey}`);
    // í”„ë¦¬ë¡œë“œ ì‹¤íŒ¨ì‹œ ë¹ˆ Canvas ë°˜í™˜ (ì—ëŸ¬ ë°©ì§€)
    const emptyCanvas = document.createElement('canvas');
    emptyCanvas.width = 12;
    emptyCanvas.height = 12;
    return emptyCanvas;
  }

  let result: HTMLImageElement | HTMLCanvasElement;

  if (isLeft) {
    // ì¢Œì¸¡ ê·€ì¸ ê²½ìš° Canvasë¥¼ ì‚¬ìš©í•´ì„œ ì¢Œìš° ë°˜ì „ëœ ì•„ì´ì½˜ ìƒì„±
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    canvas.width = 12;
    canvas.height = 12;

    // ë™ê¸°ì ìœ¼ë¡œ Canvasì— ê·¸ë¦¬ê¸° (ì´ë¯¸ì§€ê°€ ì´ë¯¸ ë¡œë“œë¨)
    ctx.save();
    ctx.scale(-1, 1); // ìˆ˜í‰ ë°˜ì „
    ctx.drawImage(preloadedImg, -12, 0, 12, 12);
    ctx.restore();

    result = canvas;
  } else {
    // ìš°ì¸¡ ê·€ëŠ” í”„ë¦¬ë¡œë“œëœ ì´ë¯¸ì§€ë¥¼ ê·¸ëŒ€ë¡œ ì‚¬ìš©
    result = preloadedImg;
  }

  // ìºì‹œì— ì €ìž¥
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

// FF(Aided/Unaided) ì°¨íŠ¸ í‘œê¸°: Aided=A, Unaided=S (íšŒìƒ‰)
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

// FF ë°ì´í„°ì…‹: rFf=Aided(A), lFf=Unaided(S)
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

// ì„¤ì • íšë“ í•¨ìˆ˜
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

  // ê·€ ë°©í–¥ì— ë”°ë¼ ë‹¤ë¥¸ ì•„ì´ì½˜ ì„ íƒ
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

// ë°ì´í„°ì…‹ ìƒì„± í•¨ìˆ˜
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

  // Xì¢Œí‘œ ì˜¤í”„ì…‹ ì ìš© (íŠ¹ì • ì•„ì´ì½˜ë§Œ)
  const offsetData = data.map((point) => ({
    ...point,
    x: config.needsOffset
      ? config.isLeft
        ? point.x + 0.25 // Lì€ ì™¼ìª½ìœ¼ë¡œ
        : point.x - 0.25 // Rì€ ì˜¤ë¥¸ìª½ìœ¼ë¡œ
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

// ë§ˆìš°ìŠ¤ ì¶”ì  ê²©ìžì„  í”ŒëŸ¬ê·¸ì¸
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

    // ë§ˆìš°ìŠ¤ ìœ„ì¹˜ë¥¼ 5dB ë‹¨ìœ„ë¡œ ìŠ¤ëƒ…
    const dataY = y.getValueForPixel(options.mouseY);
    if (dataY === undefined || dataY < -10 || dataY > 130) return;

    const snappedY = snapToFiveDB(dataY);
    const snappedYPixel = y.getPixelForValue(snappedY);

    // ë§ˆìš°ìŠ¤ ìœ„ì¹˜ë¥¼ ê°€ìž¥ ê°€ê¹Œìš´ ì£¼íŒŒìˆ˜ë¡œ ìŠ¤ëƒ…
    const dataX = x.getValueForPixel(options.mouseX);
    if (dataX === undefined) return;

    const frequencyIndex = findNearestFrequencyIndex(dataX);
    const snappedXPixel = x.getPixelForValue(
      frequencyPositions[dataFrequencies[frequencyIndex]],
    );

    // ë²”ìœ„ ì²´í¬
    if (snappedYPixel < top || snappedYPixel > bottom) return;
    if (snappedXPixel < left || snappedXPixel > right) return;

    ctx.save();
    ctx.strokeStyle = '#ff0000';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);

    // ìˆ˜ì§ì„  (Yì¶•)
    ctx.beginPath();
    ctx.moveTo(snappedXPixel, top);
    ctx.lineTo(snappedXPixel, bottom);
    ctx.stroke();

    // ìˆ˜í‰ì„  (Xì¶•)
    ctx.beginPath();
    ctx.moveTo(left, snappedYPixel);
    ctx.lineTo(right, snappedYPixel);
    ctx.stroke();

    ctx.restore();
  },
};

// ìœ í‹¸ë¦¬í‹° í•¨ìˆ˜ë“¤
const snapToFiveDB = (value: number): number => {
  return Math.round(value / 5) * 5;
};

const findNearestFrequencyIndex = (xPosition: number): number => {
  // Xì¶• ìœ„ì¹˜ì—ì„œ ê°€ìž¥ ê°€ê¹Œìš´ ì£¼íŒŒìˆ˜ ì¸ë±ìŠ¤ ì°¾ê¸°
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

  // ì´ë¯¸ì§€ í”„ë¦¬ë¡œë”©
  useEffect(() => {
    preloadAllImages()
      .then(() => {
        setImagesLoaded(true);
      })
      .catch((error) => {
        console.error('Failed to preload audiogram images:', error);
        setImagesLoaded(true); // ì‹¤íŒ¨í•´ë„ ë Œë”ë§ì€ ì§„í–‰
      });
  }, []);

  // ----------------------------------------------------------
  // ë”ë¯¸ ë°ì´í„° í´ë°±: audiogramDataì™€ selectedAudiogramsê°€ ëª¨ë‘
  // ë¹„ì–´ìžˆì„ ë•Œ(=APIì—ì„œ ë°›ì€ ì‹¤ì œ ë°ì´í„°ê°€ ì—†ì„ ë•Œ) ë”ë¯¸ ë°ì´í„°ë¥¼ ì‚¬ìš©í•©ë‹ˆë‹¤.
  // ì‹¤ì œ ë°ì´í„°ê°€ í•˜ë‚˜ë¼ë„ ìžˆìœ¼ë©´ ë”ë¯¸ëŠ” ì „í˜€ ê°œìž…í•˜ì§€ ì•ŠìŠµë‹ˆë‹¤.
  // ----------------------------------------------------------
  const hasRealData =
    Boolean(audiogramData) ||
    Boolean(selectedAudiograms && selectedAudiograms.length > 0);

  const effectiveAudiogramData = hasRealData ? audiogramData : DUMMY_AUDIOGRAM;
  const effectiveSelectedAudiograms = hasRealData
    ? selectedAudiograms
    : undefined;

  // ë‹¨ì¼ ì˜¤ë””ì˜¤ê·¸ëž¨ì˜ ëª¨ë“  14ê°œ í•„ë“œ ë°ì´í„°ë¥¼ ì²˜ë¦¬í•˜ëŠ” í•¨ìˆ˜
  const getAllDataForAudiogram = (audiogram: Audiogram | null) => {
    if (!audiogram) {
      return {
        // R ê·€ ë°ì´í„°
        rClick: [],
        rShiftClick: [],
        rUclClick: [],
        rMclClick: [],
        rFf: [],
        rClickMasking: [],
        rShiftClickMasking: [],
        // L ê·€ ë°ì´í„°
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
      // R ê·€ ë°ì´í„°
      rClick: parseAudiogramData(audiogram.rClick),
      rShiftClick: parseAudiogramData(audiogram.rShiftClick),
      rUclClick: parseAudiogramData(audiogram.rUclClick),
      rMclClick: parseAudiogramData(audiogram.rMclClick),
      rFf: parseAudiogramData(audiogram.rFf),
      rClickMasking: parseAudiogramData(audiogram.rClickMasking),
      rShiftClickMasking: parseAudiogramData(audiogram.rShiftClickMasking),
      // L ê·€ ë°ì´í„°
      lClick: parseAudiogramData(audiogram.lClick),
      lShiftClick: parseAudiogramData(audiogram.lShiftClick),
      lUclClick: parseAudiogramData(audiogram.lUclClick),
      lMclClick: parseAudiogramData(audiogram.lMclClick),
      lFf: parseAudiogramData(audiogram.lFf),
      lClickMasking: parseAudiogramData(audiogram.lClickMasking),
      lShiftClickMasking: parseAudiogramData(audiogram.lShiftClickMasking),
    };
  };

  // ê¸°ì¡´ ë‹¨ì¼ ì˜¤ë””ì˜¤ê·¸ëž¨ ì²˜ë¦¬ (í˜¸í™˜ì„± ìœ ì§€)
  const getAllData = () => {
    return getAllDataForAudiogram(effectiveAudiogramData || null);
  };

  // ì˜¤ë””ì˜¤ê·¸ëž¨ ë°ì´í„°ì…‹ ìƒì„± í•¨ìˆ˜ (í†µí•©)
  const createDatasetsForAudiogram = (
    audiogram: Audiogram,
    inspectDate?: string,
  ): any[] => {
    const datasets: any[] = [];

    // í‘œì‹œí•  ê·€ ë°©í–¥ ê²°ì •
    const earSidesToShow: EarSide[] = [];
    if (viewMode === '' || viewMode === 'right') {
      earSidesToShow.push(EarSide.RIGHT);
    }
    if (viewMode === '' || viewMode === 'left') {
      earSidesToShow.push(EarSide.LEFT);
    }

    // ê° ê·€ ë°©í–¥ê³¼ ë°ì´í„° íƒ€ìž…ì— ëŒ€í•´ ì²˜ë¦¬
    earSidesToShow.forEach((earSide) => {
      Object.values(DataType).forEach((dataType) => {
        // í•„ë“œëª… ìƒì„±: 'r' + 'Click' = 'rClick'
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

  // ë‹¤ì¤‘ ì˜¤ë””ì˜¤ê·¸ëž¨ì„ ìœ„í•œ ë°ì´í„°ì…‹ ìƒì„± í•¨ìˆ˜
  const createMultipleDatasets = () => {
    if (effectiveSelectedAudiograms && effectiveSelectedAudiograms.length > 1) {
      const datasets: any[] = [];

      effectiveSelectedAudiograms.forEach((audiogram) => {
        const inspectDate = audiogram.inspectDt;
        datasets.push(...createDatasetsForAudiogram(audiogram, inspectDate));
      });

      return datasets;
    }

    // ë‹¨ì¼ ì˜¤ë””ì˜¤ê·¸ëž¨ ì²˜ë¦¬ (ê¸°ì¡´ ë¡œì§)
    return getSingleAudiogramDatasets();
  };

  // ê¸°ì¡´ ë‹¨ì¼ ì˜¤ë””ì˜¤ê·¸ëž¨ ë°ì´í„°ì…‹ ìƒì„± í•¨ìˆ˜
  const getSingleAudiogramDatasets = () => {
    if (!effectiveAudiogramData) return [];
    return createDatasetsForAudiogram(effectiveAudiogramData);
  };

  // ìµœì¢… ë°ì´í„°ì…‹ ê²°ì • (ë‹¤ì¤‘/ë‹¨ì¼ ì˜¤ë””ì˜¤ê·¸ëž¨ ì§€ì›)
  const datasets = createMultipleDatasets();

  const data = {
    datasets,
  };

  // ì°¨íŠ¸ í´ë¦­ í•¸ë“¤ëŸ¬
  const handleChartClick = (event: any, elements: any[], chart: any) => {
    // ì´ë²¤íŠ¸ ë²„ë¸”ë§ ë°©ì§€ (View ëª¨ë“œì—ì„œ ì‚¬ì´ë“œë°” ì°¨íŠ¸ í´ë¦­ ì‹œ ë¶€ëª¨ ìš”ì†Œ í´ë¦­ ë°©ì§€)
    if (event.native && event.native.stopPropagation) {
      event.native.stopPropagation();
    }

    if (!onChartClick || !isEditMode) return;

    // Chart.js onClick ì´ë²¤íŠ¸ì—ì„œ ì œê³µí•˜ëŠ” x, y ì‚¬ìš©
    const x = event.x;
    const y = event.y;

    const dataX = chart.scales.x.getValueForPixel(x);
    const dataY = chart.scales.y.getValueForPixel(y);

    // Yê°’ ë²”ìœ„ ì²´í¬ (-10 ~ 130)
    if (dataY < -10 || dataY > 130) return;

    // 5dB ë‹¨ìœ„ë¡œ ìŠ¤ëƒ…
    const snappedY = snapToFiveDB(dataY);

    // ê°€ìž¥ ê°€ê¹Œìš´ ì£¼íŒŒìˆ˜ ì¸ë±ìŠ¤ ì°¾ê¸°
    const frequencyIndex = findNearestFrequencyIndex(dataX);

    // í´ë¦­ íƒ€ìž… íŒë‹¨ â€” native ì´ë²¤íŠ¸ì—ì„œ í‚¤ ìƒíƒœ í™•ì¸ (alt=ê¸°ë„ NR, alt+shift=ê³¨ë„ NR)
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

    // ì½œë°± í˜¸ì¶œ
    onChartClick(clickType, frequencyIndex, snappedY);
  };

  // ë§ˆìš°ìŠ¤ í˜¸ë²„ í•¸ë“¤ëŸ¬ (throttled)
  const handleChartHover = useCallback(
    (event: any, elements: any[], chart: any) => {
      if (!isEditMode) return;

      const now = Date.now();
      if (now - lastUpdateTime.current < 16) return; // ~60fps throttle
      lastUpdateTime.current = now;

      const x = event.x;
      const y = event.y;

      // ì´ì „ ìœ„ì¹˜ì™€ ë¹„êµí•´ì„œ ë³€í™”ê°€ ìžˆì„ ë•Œë§Œ ì—…ë°ì´íŠ¸
      setMousePosition((prev) => {
        if (Math.abs(prev.x - x) < 5 && Math.abs(prev.y - y) < 5) {
          return prev; // ìž‘ì€ ë³€í™”ëŠ” ë¬´ì‹œ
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
          display: false, // ë²”ë¡€ ìˆ¨ê¹€
        },
        tooltip: {
          mode: 'point' as const,
          intersect: false,
          callbacks: {
            title: (tooltipItems: any[]) => {
              const dataPoint = tooltipItems[0];
              if (dataPoint && dataPoint.parsed) {
                const xValue = dataPoint.parsed.x;
                // Xê°’ìœ¼ë¡œë¶€í„° ì£¼íŒŒìˆ˜ ì°¾ê¸°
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
          display: false, // ê¸°ë³¸ì ìœ¼ë¡œ datalabels ë¹„í™œì„±í™”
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
            text: 'ê°•ë„ (dB)',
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
            text: 'ì£¼íŒŒìˆ˜(Hz)',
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
              // ì •ìˆ˜ ìœ„ì¹˜ì—ì„œë§Œ ì£¼íŒŒìˆ˜ í‘œì‹œ
              const index = Math.round(value);
              return index >= 0 && index < mainFrequencies.length
                ? mainFrequencies[index]
                : '';
            },
          },
          // Linear scale ì„¤ì •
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

  // Canvasì— ì§ì ‘ contextmenu ì´ë²¤íŠ¸ ë¦¬ìŠ¤ë„ˆ ì¶”ê°€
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

      // Yê°’ ë²”ìœ„ ì²´í¬ (-10 ~ 130)
      if (dataY < -10 || dataY > 130) return;

      // 5dB ë‹¨ìœ„ë¡œ ìŠ¤ëƒ…
      const snappedY = snapToFiveDB(dataY);

      // ê°€ìž¥ ê°€ê¹Œìš´ ì£¼íŒŒìˆ˜ ì¸ë±ìŠ¤ ì°¾ê¸°
      const frequencyIndex = findNearestFrequencyIndex(dataX);

      // ìš°í´ë¦­ ì‹œ í‚¤ ìƒíƒœ í™•ì¸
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

      // ì‚­ì œ ì½œë°± í˜¸ì¶œ
      onChartClick(deleteType, frequencyIndex, snappedY);
    };

    canvas.addEventListener('contextmenu', handleContextMenu);

    return () => {
      canvas.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [isEditMode, onChartClick]);

  // ì´ë¯¸ì§€ ë¡œë”© ì¤‘ì—ëŠ” ì°¨íŠ¸ë¥¼ ë Œë”ë§í•˜ì§€ ì•ŠìŒ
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
