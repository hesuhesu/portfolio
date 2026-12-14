# SymptomPostReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [default to undefined]
**symptomCategoryCode** | **string** | 증상 계통 코드 | [default to undefined]
**list** | [**Array&lt;SymptomList&gt;**](SymptomList.md) | 생성/수정 할 증상 목록 | [default to undefined]

## Example

```typescript
import { SymptomPostReq } from './api';

const instance: SymptomPostReq = {
    schoolOid,
    symptomCategoryCode,
    list,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
