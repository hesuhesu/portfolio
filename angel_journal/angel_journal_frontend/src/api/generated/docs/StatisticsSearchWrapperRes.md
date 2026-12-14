# StatisticsSearchWrapperRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**categories** | [**Array&lt;SymptomCategoryRow&gt;**](SymptomCategoryRow.md) | 증상 카테고리 목록 (전체 카테고리 코드 및 명칭) | [optional] [default to undefined]
**rows** | [**Array&lt;StatisticRowRes&gt;**](StatisticRowRes.md) | 통계 테이블 행 (년-월-성별 기준, 모든 카테고리 병합) | [optional] [default to undefined]
**categoryChart** | **{ [key: string]: number; }** | 카테고리 차트 데이터 (상위 5개 + etc) | [optional] [default to undefined]
**symptomCharts** | **{ [key: string]: { [key: string]: number; }; }** | 카테고리별 증상 차트 데이터 (각 카테고리당 상위 5개 증상 + etc) | [optional] [default to undefined]
**monthlyCategoryCharts** | [**Array&lt;MonthlyCategoryChartRes&gt;**](MonthlyCategoryChartRes.md) | 월별 카테고리 차트 데이터 (year-month 기준, 전체 합계 기준 상위 5개 카테고리 + etc) | [optional] [default to undefined]
**monthlySymptomCharts** | **{ [key: string]: Array&lt;MonthlySymptomChartRes&gt;; }** | 월별 증상 차트 데이터 (카테고리별 그룹핑, year-month 기준, 각 카테고리당 전체 합계 기준 상위 5개 증상 + etc) | [optional] [default to undefined]
**rowSummary** | [**Array&lt;StatisticRowRes&gt;**](StatisticRowRes.md) | 전체 합계 행 목록 (모든 시간 범위의 성별별 합산) - genderIncluded&#x3D;true일 때 M/F/ALL 순서로 반환, genderIncluded&#x3D;false일 때 ALL만 반환합니다. | [optional] [default to undefined]
**symptomDetailRank** | [**Array&lt;SymptomDetailRankWrapper&gt;**](SymptomDetailRankWrapper.md) |  | [optional] [default to undefined]
**useGender** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { StatisticsSearchWrapperRes } from './api';

const instance: StatisticsSearchWrapperRes = {
    categories,
    rows,
    categoryChart,
    symptomCharts,
    monthlyCategoryCharts,
    monthlySymptomCharts,
    rowSummary,
    symptomDetailRank,
    useGender,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
