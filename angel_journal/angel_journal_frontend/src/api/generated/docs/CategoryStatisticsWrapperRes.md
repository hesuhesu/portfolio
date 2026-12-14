# CategoryStatisticsWrapperRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**categories** | [**Array&lt;SymptomCategoryRow&gt;**](SymptomCategoryRow.md) | 증상 계통 목록 | [optional] [default to undefined]
**rows** | [**Array&lt;CategoryStatisticsRow&gt;**](CategoryStatisticsRow.md) | 통계 테이블 행 (학년/반/월별 + 학년 소계) | [optional] [default to undefined]
**rowSummary** | [**CategoryRowRes**](CategoryRowRes.md) |  | [optional] [default to undefined]
**genderRange** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { CategoryStatisticsWrapperRes } from './api';

const instance: CategoryStatisticsWrapperRes = {
    categories,
    rows,
    rowSummary,
    genderRange,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
