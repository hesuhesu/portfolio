/**
 * 보험 서명 관련 유틸리티 함수들
 */

export interface SignatureData {
  signFileKey2?: string;
  signFileUrl2?: string;
  delegateSignFileKey2?: string;
  delegateSignFileUrl2?: string;
}

/**
 * 청구인 서명(sign2) 배경 이미지 로직
 *
 * M (본인청구): insurance_device 서명만 표시, ceo_stamp/user 제외
 * D (위임): ceo_stamp 또는 user 서명 표시
 * D→M 전환: none (서명 숨김)
 * M→D 전환: delegateSign 사용 (D모드 서명 표시)
 */
export const getSignatureBackgroundImage = (
  delegate: string,
  data: SignatureData | undefined,
  signedUnderDelegate?: string,
) => {
  const baseUrl = process.env.REACT_APP_FILE_SERVER_URL;

  // D → M 전환: none
  if (signedUnderDelegate && signedUnderDelegate === 'D' && delegate === 'M') {
    return 'none';
  }

  // M → D 전환: delegateSign 사용
  if (signedUnderDelegate && signedUnderDelegate === 'M' && delegate === 'D') {
    const dKey = data?.delegateSignFileKey2;
    const dUrl = data?.delegateSignFileUrl2 || '';
    if (!dKey) return 'none';
    if (dKey === 'ceo_stamp')
      return `url(${baseUrl}/insurance_device/ceo_stamp)`;
    return dUrl.startsWith('/user')
      ? `url(${baseUrl}/user/${dKey})`
      : `url(${baseUrl}/insurance_device/${dKey})`;
  }

  // 모드 변경 없음: 기존 로직
  const signFileKey = data?.signFileKey2;
  const signFileUrl = data?.signFileUrl2 || '';
  if (!signFileKey) return 'none';

  if (delegate === 'M') {
    // 본인청구: insurance_device 서명만 표시
    // ceo_stamp, user 서명은 제외
    if (signFileKey === 'ceo_stamp' || signFileUrl.startsWith('/user')) {
      return 'none';
    }
    return `url(${baseUrl}/insurance_device/${signFileKey})`;
  } else {
    // 위임: ceo_stamp 또는 user 서명 표시
    return signFileUrl.startsWith('/user')
      ? `url(${baseUrl}/user/${signFileKey})`
      : `url(${baseUrl}/insurance_device/${signFileKey})`;
  }
};
