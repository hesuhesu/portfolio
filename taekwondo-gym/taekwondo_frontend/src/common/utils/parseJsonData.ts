/**
 * GYM_LIST JSON 문자열을 파싱하고, 모든 지정된 필드가 null인 항목만 제외한 배열을 반환
 * @param jsonString - GYM_LIST 형식의 JSON 문자열
 * @param keysToCheck - null 체크할 필드 목록 (예: ['GYM_ID', 'GYM_NAME', 'GYM_BIZ_REG', 'GYM_SRVC_STTS'])
 */
export const parseJsonData = (jsonString: string, valueList: string[] = []) => {
  try {
    const parsed = JSON.parse(jsonString);

    if (!Array.isArray(parsed)) return [];

    // 단 하나의 항목만 있고, 그 항목의 지정된 필드 모두가 null인 경우 빈 배열 반환
    if (
      parsed.length === 1 &&
      valueList.every((key) => parsed[0][key] === null)
    ) {
      return [];
    }

    return parsed;
  } catch (e) {
    console.error('JSON 파싱 실패:', e);
    return [];
  }
};
