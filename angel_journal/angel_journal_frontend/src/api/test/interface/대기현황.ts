export interface GetStatisticsWaitSearchApiForm {
  schoolOid: string;
  startDate: string;
  endDate: string;
}

export const defaultGetStatisticsWaitSearchApiForm: GetStatisticsWaitSearchApiForm =
  {
    schoolOid: '',
    startDate: '',
    endDate: '',
  };

export interface GetStatisticsWaitSearchForm {
  oid?: number | null;
  일시?: string;
  학년반?: string;
  번호?: string;
  이름?: string;
  성별?: string;
  진행상태?: string;
  요보호?: string;
  특수?: string;
  대상?: string;
}

export interface DeleteStatisticsWaitApiForm {
  waitOids: number | null[];
}

export const defaultDeleteStatisticsWaitApiForm: DeleteStatisticsWaitApiForm = {
  waitOids: [],
};
