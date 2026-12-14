# Info

맞춤처방 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**symptomCategoryCode** | **Array&lt;string&gt;** | 증상계통 코드 | [default to undefined]
**treatNo** | **string** | 맞춤처방 그룹 번호 | [optional] [default to undefined]
**symptomList** | [**Array&lt;SymptomInfo&gt;**](SymptomInfo.md) | 상세 증상 목록 | [default to undefined]
**treatmentList** | [**Array&lt;TreatmentInfo&gt;**](TreatmentInfo.md) | 처치 목록 | [default to undefined]

## Example

```typescript
import { Info } from './api';

const instance: Info = {
    symptomCategoryCode,
    treatNo,
    symptomList,
    treatmentList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
