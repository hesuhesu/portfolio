# MedicineModifyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**abbrName** | **string** | 약칭 | [default to undefined]
**usingAmount** | **number** | 1회 사용량 (단위 제외) | [default to undefined]
**unit** | **string** | 단위 | [default to undefined]
**expireDate1** | **string** | 사용기한 1 | [optional] [default to undefined]
**expireDate2** | **string** | 사용기한 2 | [optional] [default to undefined]
**symptomCategoryCodeList** | **Array&lt;string&gt;** | 증상계통 코드 목록 | [default to undefined]

## Example

```typescript
import { MedicineModifyReq } from './api';

const instance: MedicineModifyReq = {
    abbrName,
    usingAmount,
    unit,
    expireDate1,
    expireDate2,
    symptomCategoryCodeList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
