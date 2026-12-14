# MonthlySymptomChartRes

월별 증상 차트 데이터 (카테고리별 그룹핑, year-month 기준, 각 카테고리당 전체 합계 기준 상위 5개 증상 + etc)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**year** | **string** | 학년도 (YYYY) | [optional] [default to undefined]
**month** | **string** | 월 (MM) | [optional] [default to undefined]
**counts** | **{ [key: string]: number; }** | 증상별 환자수 (상위 5개 증상 + etc) | [optional] [default to undefined]

## Example

```typescript
import { MonthlySymptomChartRes } from './api';

const instance: MonthlySymptomChartRes = {
    year,
    month,
    counts,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
