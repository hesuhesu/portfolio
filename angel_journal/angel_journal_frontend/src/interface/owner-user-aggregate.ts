import dayjs from 'dayjs';

// 접속자 집계 검색 [요청]
export interface GetOwnerUserAggregateSearchApiForm {
  useGender: string;
  term: string;
  fromDate: string;
  toDate: string;
}
export const defaultGetOwnerUserAggregateSearchApiForm: GetOwnerUserAggregateSearchApiForm =
  {
    useGender: 'true',
    term: 'R',
    fromDate: dayjs().format('YYYY-MM-DD'),
    toDate: dayjs().format('YYYY-MM-DD'),
  };
// 접속자 집계 검색 [응답]
export interface GetOwnerUserAggregateSearchForm {
  regionStats: GetOwnerUserAggregateSearchFormRegionStats[];
  regionStatsSummary: GetOwnerUserAggregateSearchFormRegionStatsSummary;
  statSummary: GetOwnerUserAggregateSearchFormStatSummary;
  realtimeUsers: GetOwnerUserAggregateSearchFormRealtimeUsers[];
  dailyLogs: GetOwnerUserAggregateSearchFormDailyLogs[];
  useGender: boolean;
}
export interface GetOwnerUserAggregateSearchFormRegionStats {
  year: number;
  month: number;
  date: number;
  dateStr: string;
  region01: string;
  region02: string;
  male: number;
  female: number;
  etc: number;
  total: number;
}
export interface GetOwnerUserAggregateSearchFormRegionStatsSummary {
  year: number;
  month: number;
  date: number;
  dateStr: string;
  region01: string;
  region02: string;
  male: number;
  female: number;
  etc: number;
  total: number;
}
export interface GetOwnerUserAggregateSearchFormStatSummary {
  totalRegistered: number;
  todayVisitors: number;
  yesterdayVisitors: number;
  thisMonthVisitors: number;
  thisYearVisitors: number;
  totalVisitors: number;
}
export interface GetOwnerUserAggregateSearchFormRealtimeUsers {
  ip: string;
  region: string;
  schoolName: string;
  userName: string;
  browser: string;
  currentUpperMenu: string;
  currentSubMenu: string;
}
export interface GetOwnerUserAggregateSearchFormDailyLogs {
  date: string;
  visitorCount: number;
}
