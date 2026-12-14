/**
 * WebCrypto API 기반 전자서명 유틸리티
 * 약관동의 전자서명 생성 및 검증
 */

export interface SignatureResult {
  success: boolean;
  signature?: string; // Base64 string
  publicKey?: string; // Base64 format
  hash?: string; // hex string
  error?: string;
}

export interface CreateTermsSignatureParams {
  termsInfo: {
    title: string;
    content: string;
    version: string;
  };
  userInfo: {
    userId: number;
    loginId: string;
    email: string;
    userName: string;
    franchiseId: number | null;
    franchiseName: string | null;
    registrationNumber: string | null;
  };
  ip: string;
  agreedAt: string; // ISO 8601
}

/**
 * RSA 2048bit 키 쌍 생성
 */
export async function generateRSAKeyPair(): Promise<CryptoKeyPair> {
  return await window.crypto.subtle.generateKey(
    {
      name: 'RSASSA-PKCS1-v1_5',
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true, // extractable
    ['sign', 'verify'],
  );
}

/**
 * SHA-256 해시 생성 (hex string 반환)
 */
export async function hashMessage(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return arrayBufferToHex(hashBuffer);
}

/**
 * 메시지 서명 (Base64 string 반환)
 * RSASSA-PKCS1-v1_5 with SHA-256 (키 생성 시 지정한 hash 알고리즘 사용)
 */
export async function signMessage(
  message: string,
  privateKey: CryptoKey,
): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);

  // 원본 메시지를 직접 서명 (RSASSA-PKCS1-v1_5가 자동으로 SHA-256 해시 수행)
  const signature = await crypto.subtle.sign(
    { name: 'RSASSA-PKCS1-v1_5' },
    privateKey,
    data, // 원본 데이터 (해시되지 않은 것)
  );

  return arrayBufferToBase64(signature);
}

/**
 * 공개키를 Base64 형식으로 변환
 */
export async function exportPublicKeyToPem(
  publicKey: CryptoKey,
): Promise<string> {
  const exported = await window.crypto.subtle.exportKey('spki', publicKey);
  const keyArray = new Uint8Array(exported);
  const keyBase64 = btoa(
    keyArray.reduce((data, byte) => data + String.fromCharCode(byte), ''),
  );
  return keyBase64; // 순수 Base64만 반환 (PEM 헤더/푸터 제거)
}

/**
 * ArrayBuffer를 hex string으로 변환
 */
function arrayBufferToHex(buffer: ArrayBuffer): string {
  const array = new Uint8Array(buffer);
  return Array.from(array)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * ArrayBuffer를 Base64 string으로 변환
 */
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * 약관동의 전자서명 생성 (로그인 후)
 *
 * 서명 대상 JSON 구조 (FlexibleConsentData 구조):
 * {
 *   accountId, agreementText, agreementTime,
 *   evidenceData: { ipAddress, userAgent }
 * }
 */
export async function createTermsSignature(
  params: CreateTermsSignatureParams,
): Promise<SignatureResult> {
  try {
    // 1. 약관 정보 JSON 생성 (해시 생성용)
    const termsData = {
      title: params.termsInfo.title,
      content: params.termsInfo.content,
      agreed: true,
      agreed_at: params.agreedAt,
      user_name: params.userInfo.userName,
      franchise_id: params.userInfo.franchiseId,
      franchise_name: params.userInfo.franchiseName,
      registration_number: params.userInfo.registrationNumber,
      user_id: params.userInfo.userId,
      login_id: params.userInfo.loginId,
      email: params.userInfo.email,
      ip: params.ip,
      user_agent: navigator.userAgent.substring(0, 500),
      terms_version: params.termsInfo.version,
    };

    // 2. 약관 정보의 SHA-256 해시 생성
    const agreementTextHash = await hashMessage(JSON.stringify(termsData));

    // 3. FlexibleConsentData 구조로 서명 대상 JSON 생성
    const consentData = {
      accountId: params.userInfo.loginId,
      agreementText: agreementTextHash,
      agreementTime: params.agreedAt,
      evidenceData: {
        ipAddress: params.ip,
        userAgent: navigator.userAgent.substring(0, 500),
      },
    };

    const consentDataJson = JSON.stringify(consentData);

    // 4. RSA 키 쌍 생성
    const keyPair = await generateRSAKeyPair();

    // 5. ConsentData JSON 서명
    const signature = await signMessage(consentDataJson, keyPair.privateKey);

    // 6. 공개키 Base64 변환
    const publicKey = await exportPublicKeyToPem(keyPair.publicKey);

    console.log('[SignatureUtils] 전자서명 생성 완료');
    console.log('- AgreementTextHash:', agreementTextHash);
    console.log('- ConsentData:', consentDataJson);
    console.log('- Signature:', signature.substring(0, 50) + '...');

    return {
      success: true,
      signature,
      publicKey,
      hash: agreementTextHash,
    };
  } catch (error) {
    console.error('[SignatureUtils] 전자서명 생성 실패:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export interface CreateSignupTermsSignatureParams {
  termsInfo: {
    title: string;
    content: string;
    version: string;
  };
  userInfo: {
    loginId: string; // 입력한 아이디 (미확정)
    email: string; // 입력한 이메일
    userName: string; // 입력한 이름
  };
  ip: string;
  agreedAt: string; // ISO 8601
}

/**
 * 약관동의 전자서명 생성 (회원가입)
 *
 * 서명 대상 JSON 구조 (FlexibleConsentData 구조):
 * {
 *   accountId, agreementText, agreementTime,
 *   evidenceData: { ipAddress, userAgent }
 * }
 */
export async function createSignupTermsSignature(
  params: CreateSignupTermsSignatureParams,
): Promise<SignatureResult> {
  try {
    // 1. 약관 정보 JSON 생성 (해시 생성용, 회원가입용: userId, franchiseId 등 없음)
    const termsData = {
      title: params.termsInfo.title,
      content: params.termsInfo.content,
      agreed: true,
      agreed_at: params.agreedAt,
      user_name: params.userInfo.userName,
      login_id: params.userInfo.loginId,
      email: params.userInfo.email,
      ip: params.ip,
      user_agent: navigator.userAgent.substring(0, 500),
      terms_version: params.termsInfo.version,
    };

    // 2. 약관 정보의 SHA-256 해시 생성
    const agreementTextHash = await hashMessage(JSON.stringify(termsData));

    // 3. FlexibleConsentData 구조로 서명 대상 JSON 생성
    const consentData = {
      accountId: params.userInfo.loginId,
      agreementText: agreementTextHash,
      agreementTime: params.agreedAt,
      evidenceData: {
        ipAddress: params.ip,
        userAgent: navigator.userAgent.substring(0, 500),
      },
    };

    const consentDataJson = JSON.stringify(consentData);

    // 4. RSA 키 쌍 생성
    const keyPair = await generateRSAKeyPair();

    // 5. ConsentData JSON 서명
    const signature = await signMessage(consentDataJson, keyPair.privateKey);

    // 6. 공개키 Base64 변환
    const publicKey = await exportPublicKeyToPem(keyPair.publicKey);

    console.log('[SignatureUtils] 회원가입 전자서명 생성 완료');
    console.log('- AgreementTextHash:', agreementTextHash);
    console.log('- ConsentData:', consentDataJson);
    console.log('- Signature:', signature.substring(0, 50) + '...');

    return {
      success: true,
      signature,
      publicKey,
      hash: agreementTextHash,
    };
  } catch (error) {
    console.error('[SignatureUtils] 회원가입 전자서명 생성 실패:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
