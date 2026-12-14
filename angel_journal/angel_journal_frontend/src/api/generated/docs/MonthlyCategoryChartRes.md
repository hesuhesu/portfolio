# MonthlyCategoryChartRes

월별 카테고리 차트 데이터 (year-month 기준, 전체 합계 기준 상위 5개 카테고리 + etc)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**year** | **string** | 학년도 (YYYY) | [optional] [default to undefined]
**month** | **string** | 월 (MM) | [optional] [default to undefined]
**counts** | **{ [key: string]: number; }** | 카테고리별 환자수 (상위 5개 + etc) | [optional] [default to undefined]

## Example

```typescript
import { MonthlyCategoryChartRes } from './api';

const instance: MonthlyCategoryChartRes = {
    year,
    month,
    counts,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
