import { atom } from 'jotai';
import { GetCommcodeForm } from '../../interface/commcode';
import { GetSymptomAllForm } from '../../interface/symptom-log';

export interface SchoolListInfo {
  oid: number;
  schoolName: string;
  type: string; // 'A', 'K', 'E', 'M', 'H' 등
  schoolSub: string; // "M,H" 같은 문자열
  mySchoolSubList: string[]; // ['M', 'H'] 형태
  businessNum: string;
  zip: string;
  addr1: string;
  addr2: string;
  memo1Name: string;
  memo2Name: string;
  memo3Name: string;
  memo4Name: string;
  region01: string; // 시/도
  region02: string; // 시/군/구
  paidYn: 'Y' | 'N';
  caution: string | null;
  roomTel: string;
  adminYn: 'Y' | 'N';
}

export interface JwtInfo {
  schoolList: SchoolListInfo[];
  loginId: string;
  role: string;
  '1004bangUserOid': number;
  mobilePhone: string;
  level: number;
  name: string;
  '1004IlgUserOid': number;
  exp: number;
  email: string;
  adminYn: 'Y' | 'N';
}

// spinner
export const isLoading_atom = atom<boolean>(false);
export const globalLoadingAtom = atom<boolean>(false);

// jwt
export const jwtInfo = atom<null | JwtInfo>(null);
export const kioJwtInfo = atom<null | JwtInfo>(null);

export const schoolInfo = atom<null | SchoolListInfo>(null);
export const kioSchoolInfo = atom<null | SchoolListInfo>(null);

export const basicTab1Boolean = atom<boolean>(false);
export const basicTab1Data = atom<any>(null);
export const basicTab2Boolean = atom<boolean>(false);
export const basicTab2Data = atom<any>(null);
export const basicTab3Boolean = atom<boolean>(false);
export const basicTab3Data = atom<any>(null);
export const basicTab4Boolean = atom<boolean>(false);
export const basicTab4Data = atom<any>(null);
export const basicTab5Boolean = atom<boolean>(false);
export const basicTab5Data = atom<GetSymptomAllForm[]>([]);
export const basicTab5SelectedCategory = atom<number[]>([]);

// basic info
export const asInfo = atom<GetCommcodeForm[]>([]);
export const browserInfo = atom<GetCommcodeForm[]>([]);
export const countryInfo = atom<GetCommcodeForm[]>([]);
export const jbInfo = atom<GetCommcodeForm[]>([]);
export const regionInfo = atom<GetCommcodeForm[]>([]);
export const scInfo = atom<GetCommcodeForm[]>([]);
export const stInfo = atom<GetCommcodeForm[]>([]);
export const trInfo = atom<GetCommcodeForm[]>([]);
export const wkInfo = atom<GetCommcodeForm[]>([]);
export const wtInfo = atom<GetCommcodeForm[]>([]);

// ai logic
export const aiInfo = atom<string>('');

// toast 사용법

/*

const showToast = useSetAtom(showToastAtom);

showToast({
      string: '입력하신 전화번호로 인증코드가 전송되었습니다.',
      type: 0, // 0: success, 1: error
  });

이후 아래 코드를 참조해서 파라미터에 삽입하면 끝

* */

export type ToastPayload = {
  string: string;
  type?: number;
  size?: string;
  delay?: number;
  show: boolean;
};

export const toastAtom = atom<ToastPayload>({
  string: '',
  type: 0,
  size: 'lg',
  delay: 3000,
  show: false,
});

// toast를 트리거하는 함수용 atom
export const showToastAtom = atom(
  null,
  (get, set, payload: Omit<ToastPayload, 'show'>) => {
    set(toastAtom, { ...payload, show: true });
  },
);
