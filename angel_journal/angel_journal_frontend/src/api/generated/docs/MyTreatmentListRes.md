# MyTreatmentListRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** |  | [optional] [default to undefined]
**treatNo** | **number** |  | [optional] [default to undefined]
**symptomCategory** | **Set&lt;string&gt;** |  | [optional] [default to undefined]
**symptomCategoryCode** | **Set&lt;string&gt;** |  | [optional] [default to undefined]
**isAllFilter** | **boolean** | 전체 필터 여부 | [optional] [default to undefined]
**symptomList** | [**Array&lt;SymptomInfo&gt;**](SymptomInfo.md) |  | [optional] [default to undefined]
**treatmentList** | [**Array&lt;TreatmentInfo&gt;**](TreatmentInfo.md) |  | [optional] [default to undefined]

## Example

```typescript
import { MyTreatmentListRes } from './api';

const instance: MyTreatmentListRes = {
    schoolOid,
    treatNo,
    symptomCategory,
    symptomCategoryCode,
    isAllFilter,
    symptomList,
    treatmentList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
