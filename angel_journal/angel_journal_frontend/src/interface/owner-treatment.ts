import dayjs from 'dayjs';

// 기간별 처치 누적 집계 조회 [요청]
export interface GetOwnerTreatmentSearchApiForm {
  startDate: string;
  endDate: string;
  category: string;
}
export const defaultGetOwnerTreatmentSearchApiForm: GetOwnerTreatmentSearchApiForm =
  {
    startDate: dayjs().format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    category: 'ALL',
  };
// 기간별 처치 누적 집계 조회 [응답]
export interface GetOwnerTreatmentSearchForm {
  visitorsBySchoolSub: VisitorsBySchoolSubGetOwnerTreatmentSearchForm;

  treatmentStats: GetOwnerTreatmentSearchFormTreatmentStat[];
  summary: {
    schoolSubStats: GetOwnerTreatmentSearchFormSummarySchoolSubStats;
  };
}
export type VisitorsBySchoolSubGetOwnerTreatmentSearchForm = Record<
  string,
  number
>;
export interface GetOwnerTreatmentSearchFormTreatmentStat {
  category: string;
  name: string;
  treatmentCode: string;
  medicineOid: number;
  schoolSubStats: Record<string, SchoolSubStatItem>;
}
export interface SchoolSubStatItem {
  count: number;
  countPercent: number;
  visitPercent: number;
}
export type GetOwnerTreatmentSearchFormSummarySchoolSubStats = Record<
  string,
  SchoolSubStatItem
>;
