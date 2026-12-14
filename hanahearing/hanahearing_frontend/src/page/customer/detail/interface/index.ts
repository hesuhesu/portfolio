import { z } from 'zod';
import {
  CustomerMiddleCardSearchParamSchema,
  defaultCustomerMiddleCardSearchParam,
} from '../middle/interface';

export const CustomerDetailCommonDataSchema = z.object({
  // left
  // NOTE: 여기에 좌측 섹션에 사용할 parameter의 zod Schema 작성

  // middle
  // 중간 카드 검색 파라미터
  ...CustomerMiddleCardSearchParamSchema.shape,
  // 중간 카드 클릭한 버튼(예약, 상담 등..)
  btn: z.string(),
  search: z.string(),
  rs: z.string().optional().nullable(),
  c: z.string().optional().nullable(),
  s: z.string().optional().nullable(),
  rp: z.string().optional().nullable(),

  // right
  // NOTE: 여기에 우측 섹션에 사용할 parameter의 zod Schema 작성
  month: z.string().optional().nullable(),
  id: z.string().optional().nullable(),
  pageNo: z.number().optional().nullable(),
  /** 청취기록 탭 기간 필터 — ALL | MONTH | TODAY */
  lrFilter: z.string().optional().nullable(),
  lrTab: z.string().optional().nullable(),
});
export type CustomerDetailCommonDataType = z.infer<
  typeof CustomerDetailCommonDataSchema
>;
export const defaultCustomerDetailCommonData: CustomerDetailCommonDataType = {
  // left
  // NOTE: 여기에 좌측 섹션에 사용할 parameter의 defaultValue 작성

  // middle
  // 중간 카드 검색 파라미터
  ...defaultCustomerMiddleCardSearchParam,
  // 중간 카드 클릭한 버튼(예약, 상담 등..)
  btn: '0',
  search: '0',
  rs: null,
  c: null,
  s: null,
  rp: null,

  // right
  // NOTE: 여기에 우측 섹션에 사용할 parameter의 defaultValue 작성
  month: null,
  id: null,
  pageNo: 1,
  lrFilter: 'ALL',
  lrTab: 'ACTUAL',
};
