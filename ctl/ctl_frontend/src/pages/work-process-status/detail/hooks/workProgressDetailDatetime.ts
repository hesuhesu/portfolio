import { formatDisplayDateTime } from '../../../../common/utils/format';

/** 상세 Info 패널 검증일 */
export const formatWorkProgressDetailValidationDatetime = (
  validationDatetime?: string,
) => formatDisplayDateTime(validationDatetime);
