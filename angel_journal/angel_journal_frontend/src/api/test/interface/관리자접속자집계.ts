
export interface GetOwnerUserAggregateSearchApiForm {


  useGender: string;
  term: string;
  fromDate: string;
  toDate: string;


}

export const defaultGetOwnerUserAggregateSearchApiForm: GetOwnerUserAggregateSearchApiForm = {
  useGender: '',
  term: '',
  fromDate: '',
  toDate: ''
}

export interface GetOwnerUserAggregateSearchForm {
  regionStats?: GetOwnerUserAggregateSearchFormRegionStats[];
  regionStatsSummary?: GetOwnerUserAggregateSearchFormRegionStatsSummary;
  statSummary?: GetOwnerUserAggregateSearchFormStatSummary;
  realtimeUsers?: GetOwnerUserAggregateSearchFormRealtimeUsers[];
  dailyLogs?: GetOwnerUserAggregateSearchFormDailyLogs[];
  useGender?: boolean;
}


export interface GetOwnerUserAggregateSearchFormRegionStats {
  year?: number | null;
  month?: number | null;
  date?: number | null;
  dateStr?: string;
  region01?: string;
  region02?: string;
  male?: number | null;
  female?: number | null;
  total?: number | null;
}


export interface GetOwnerUserAggregateSearchFormRegionStatsSummary {
  year?: number | null;
  month?: number | null;
  date?: number | null;
  dateStr?: string;
  region01?: string;
  region02?: string;
  male?: number | null;
  female?: number | null;
  total?: number | null;
}


export interface GetOwnerUserAggregateSearchFormStatSummary {
  totalRegistered?: number | null;
  todayVisitors?: number | null;
  yesterdayVisitors?: number | null;
  thisMonthVisitors?: number | null;
  thisYearVisitors?: number | null;
  totalVisitors?: number | null;
}


export interface GetOwnerUserAggregateSearchFormRealtimeUsers {
  ip?: string;
  region?: string;
  schoolName?: string;
  userName?: string;
  currentUpperMenu?: string;
  currentSubMenu?: string;
  browser?: string;
}


export interface GetOwnerUserAggregateSearchFormDailyLogs {
  date?: string;
  visitorCount?: number | null;
}
