import DisplayNumber from './DisplayNumber';
import {
  EXPOSURE_NO_PERMISSION,
  isExposureDenied,
} from '../../../utils/formatExposureValue';
import { useSitePermissions } from '../../../hooks/useSitePermissions';

interface Props {
  value: number | string | null | undefined;
  className?: string;
}

/** 단가·금액 — viewPrice 없거나 서버 마스킹 값이면 '비공개' */
export default function ExposureDisplayNumber({ value, className = '' }: Props) {
  const { viewPrice } = useSitePermissions();

  if (!viewPrice || isExposureDenied(value)) {
    return <span className={className}>{EXPOSURE_NO_PERMISSION}</span>;
  }
  if (value === null || value === undefined || value === '') {
    return <span className={className}>-</span>;
  }
  if (value === '신규') {
    return <span className={className}>{value}</span>;
  }
  if (!isNaN(Number(value))) {
    return <DisplayNumber value={value} className={className} />;
  }
  return <span className={className}>{String(value)}</span>;
}
