# GradeClassStatisticsWrapperRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**categories** | [**Array&lt;SymptomCategoryRow&gt;**](SymptomCategoryRow.md) | 증상 카테고리 목록 (전체 카테고리) | [optional] [default to undefined]
**rows** | [**Array&lt;GradeClassRowRes&gt;**](GradeClassRowRes.md) | 통계 테이블 행 (기준별로 집계, 동적 증상 컬럼 포함) | [optional] [default to undefined]
**categoryChart** | **{ [key: string]: number; }** | 카테고리 차트 데이터 (상위 5개 + etc) | [optional] [default to undefined]
**symptomCharts** | **{ [key: string]: { [key: string]: number; }; }** | 카테고리별 증상 차트 데이터 (각 카테고리당 상위 5개 증상 + etc) | [optional] [default to undefined]
**monthlyCategoryCharts** | [**Array&lt;MonthlyCategoryChartRes&gt;**](MonthlyCategoryChartRes.md) | 월별 카테고리 차트 데이터 (year-month 기준, 상위 5개 + etc) | [optional] [default to undefined]
**monthlySymptomCharts** | **{ [key: string]: Array&lt;MonthlySymptomChartRes&gt;; }** | 월별 증상 차트 데이터 (카테고리별 그룹핑, year-month 기준) | [optional] [default to undefined]
**rowSummary** | [**Array&lt;GradeClassRowRes&gt;**](GradeClassRowRes.md) | 성별 요약 행 (M/F/ALL, 3줄 또는 1줄) | [optional] [default to undefined]
**aggregationBasis** | **string** |  | [optional] [default to undefined]
**symptomDetailRank** | [**Array&lt;SymptomDetailRankWrapper&gt;**](SymptomDetailRankWrapper.md) |  | [optional] [default to undefined]

## Example

```typescript
import { GradeClassStatisticsWrapperRes } from './api';

const instance: GradeClassStatisticsWrapperRes = {
    categories,
    rows,
    categoryChart,
    symptomCharts,
    monthlyCategoryCharts,
    monthlySymptomCharts,
    rowSummary,
    aggregationBasis,
    symptomDetailRank,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
