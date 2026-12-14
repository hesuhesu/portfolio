# UserAggregateStatSummaryRes

접속자 현황 요약

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**totalRegistered** | **number** | 총 등록인원 | [optional] [default to undefined]
**todayVisitors** | **number** | 금일 접속자 | [optional] [default to undefined]
**yesterdayVisitors** | **number** | 전일 접속자 | [optional] [default to undefined]
**thisMonthVisitors** | **number** | 현재월 접속자 | [optional] [default to undefined]
**thisYearVisitors** | **number** | 올해 접속자 | [optional] [default to undefined]
**totalVisitors** | **number** | 계 (전체 누적) | [optional] [default to undefined]

## Example

```typescript
import { UserAggregateStatSummaryRes } from './api';

const instance: UserAggregateStatSummaryRes = {
    totalRegistered,
    todayVisitors,
    yesterdayVisitors,
    thisMonthVisitors,
    thisYearVisitors,
    totalVisitors,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
