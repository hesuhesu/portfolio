# AdminUserAggregateSearchWrapperRes

접속자 집계 검색 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**regionStats** | [**Array&lt;UserAggregateRegionDataRes&gt;**](UserAggregateRegionDataRes.md) | 테이블1: 지역별 접속 통계 목록 (일자, 시/도, 구/군, 성별) | [optional] [default to undefined]
**regionStatsSummary** | [**UserAggregateRegionDataRes**](UserAggregateRegionDataRes.md) |  | [optional] [default to undefined]
**statSummary** | [**UserAggregateStatSummaryRes**](UserAggregateStatSummaryRes.md) |  | [optional] [default to undefined]
**realtimeUsers** | [**Array&lt;UserAggregateRealtimeUserRes&gt;**](UserAggregateRealtimeUserRes.md) | 테이블3: 실시간 접속자 명단 (실시간 조회 시에만 반환) | [optional] [default to undefined]
**dailyLogs** | [**Array&lt;UserAggregateDailyLogRes&gt;**](UserAggregateDailyLogRes.md) | 테이블4: 일일 접속 집계 (날짜, 접속자수) | [optional] [default to undefined]
**useGender** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { AdminUserAggregateSearchWrapperRes } from './api';

const instance: AdminUserAggregateSearchWrapperRes = {
    regionStats,
    regionStatsSummary,
    statSummary,
    realtimeUsers,
    dailyLogs,
    useGender,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
