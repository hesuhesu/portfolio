# AdminTreatmentSearchWrapperRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**visitorsBySchoolSub** | **{ [key: string]: number; }** | 테이블1: 학교급별 방문자수 | [optional] [default to undefined]
**treatmentStats** | [**Array&lt;TreatmentStatDataRes&gt;**](TreatmentStatDataRes.md) | 테이블2: 처치 통계 데이터 | [optional] [default to undefined]
**summary** | [**TreatmentStatSummaryRes**](TreatmentStatSummaryRes.md) |  | [optional] [default to undefined]

## Example

```typescript
import { AdminTreatmentSearchWrapperRes } from './api';

const instance: AdminTreatmentSearchWrapperRes = {
    visitorsBySchoolSub,
    treatmentStats,
    summary,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
