import { atom } from 'jotai';

// 가맹점별 권한 리스트
export interface PrintAuthorityItem {
  franchiseId: number;
  authorityList: Authority[];
}

export interface Authority {
  franchisePrintAuthorityId: number;
  franchiseId: number;
  authorityName: string; // "PDF" | "EXCEL" 같은 문자열
}

interface JwtInfo {
  loginId: string;
  role: string;
  mobilePhone: string;
  name: string;
  franchiseIds: string;
  userId: string;
  email: string;
  status: string;
  isBoardExcluded: boolean;
  manufacturerIds?: string;
  manufacturerNames?: string;
}

// spinner
export const isLoading_atom = atom<boolean>(false);

// 각 가맹점주별 리스트
export const franchiseIdAtom = atom<number | null>(null);
export const franchiseNameAtom = atom<string>(''); // 가맹점 이름
export const franchiseBankAtom = atom<string>(''); // 가맹점 계좌번호
export const franchiseCodeAtom = atom<string>(''); // 가맹점 코드
export const franchiseNumberAtom = atom<string>(''); // 가맹점 전화번호

export const franchiseHearingAidRoyaltyAtom = atom<{
  hearingAidRoyalty: number;
  hearingAidRoyaltyAccept: boolean;
}>({
  hearingAidRoyalty: 0,
  hearingAidRoyaltyAccept: false,
});

// hq 용 전체 리스트
export const hqFranchiseIdAtom = atom<number | null>(null);
export const hqFranchiseNameAtom = atom<string>('');
export const hqFranchiseBankAtom = atom<string>('');
export const hqFranchiseCodeAtom = atom<string>('');

/*

JWT 전역 사용 법 :

1. 전역 변수 사용
const jwt = useAtomValue(jwtInfo);

2. 전역 변수 사용 + 전역 변수 갱신
const [jwt, setJwt] = useAtom(jwtInfo);

* */

export const jwtInfo = atom<null | JwtInfo>(null);
export const printAuthorityListInfo = atom<PrintAuthorityItem[]>([]);

export const accountNumberMap = {
  동작: '562169-97-452819',
  의정부: '562169-97-452823',
  은평: '562169-97-452838',
  청주: '562169-97-452842',
  강북: '562169-97-452857',
  고양덕양: '562169-97-452860',
  동대문: '562169-97-452876',
  김포: '562169-97-452881',
  하남: '562169-97-452895',
  광주광산: '562169-97-452908',
  성남수정: '562169-97-452912',
  충주: '562169-97-452927',
  노원: '562169-97-452930',
  구리: '562169-97-452946',
  영등포: '562169-97-452951',
  포항북구: '562169-97-452965',
  인천부평: '562169-97-452970',
  파주: '562169-97-452984',
  안산: '562169-97-452999',
  제주도: '562169-97-453008',
};
