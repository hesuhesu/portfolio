import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
dayjs.extend(utc);

// 요청
export interface TestApiForm {
  test: string | number | null | undefined | Blob;
  testList: string[];
}
export const defaultTestApiForm: TestApiForm = {
  test: '',
  testList: [],
};

// 응답 -> default 값은 필요없음
export interface TestForm {
  test: string | number | null | undefined | Blob;
}

export interface TestDayjsApiForm {
  test: string;
  test2: string;
  test3: string;

  test4: string;
  test5: string;
  test6: string;
  test7: string;
  test8: string;
}
export const defaultTestDayjsApiForm: TestDayjsApiForm = {
  test: dayjs().format('YYYY.MM.DD'), // 2025.01.01
  test2: dayjs().format('YYYY-MM-DD'), // 2025-01-01
  test3: dayjs().format('YYYYMMDD'), // 20250101

  test4: dayjs().format('YYYY.MM.DD HH:mm:ss'), // 2025.01.01 14:30:15
  test5: dayjs().format('YYYY-MM-DD HH:mm:ss'), // 2025-01-01 14:30:15
  test6: dayjs().format('YYYYMMDDHHmmss'), // 20250101143015
  test7: dayjs().format('YYYY-MM-DDTHH:mm:ssZ[Z]'), // 현지 기준 포맷
  test8: dayjs().utc().format('YYYY-MM-DDTHH:mm:ss[Z]'), // UTC 기준 ISO 포맷
};
