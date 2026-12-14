export interface TermsCheckResponse {
  items: TermsCheckItem[];
  allMandatoryAgreed: boolean;
}

export interface TermsCheckItem {
  termsId: number;
  agreed: boolean;
  title: string | null;
  content: string | null;
  version: string | null;
  isMandatory: boolean | null;
}

export interface TermsModalProps {
  show: boolean;
  termsId: number;
  title: string;
  content: string;
  isChecked: boolean;
  onCheckChange: (checked: boolean) => void;
  currentIndex: number;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
  onAttemptClose: () => void;
}

export interface TermsCheckerProps {
  onAllAgreed?: () => void;
}

// 약관 동의 요청 (프론트엔드 전자서명)
export interface TermsAgreeRequest {
  signature: string; // RSA 서명값 (hex)
  publicKey: string; // RSA 공개키 (PEM)
  agreementTextHash: string; // JSON의 SHA-256 해시 (hex)
  agreedAt: string; // ISO 8601 timestamp
  userAgent: string; // User-Agent
  ip: string; // 클라이언트 IP
}

// TermsModalInner 컴포넌트 props
export interface TermsModalInnerProps {
  unagreedTerms: TermsCheckItem[];
  onComplete: () => void;
  onCancel: () => void;
}

// 클라이언트 정보 응답
export interface TermsClientInfoResponse {
  ip: string;
}
