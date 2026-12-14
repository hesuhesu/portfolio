# MedicineSaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** |  | [default to undefined]
**bang1004ItemOid** | **string** | 천사방 의약품 oid (String) | [default to undefined]
**abbrName** | **string** | 약칭 | [default to undefined]
**usingAmount** | **number** | 1회 사용량 (단위 제외) | [optional] [default to undefined]
**unit** | **string** | 단위 | [default to undefined]
**expireDate1** | **string** | 사용기한 1 | [optional] [default to undefined]
**expireDate2** | **string** | 사용기한 2 | [optional] [default to undefined]
**symptomCategoryCodeList** | **Array&lt;string&gt;** | 증상계통 코드 목록 | [default to undefined]

## Example

```typescript
import { MedicineSaveReq } from './api';

const instance: MedicineSaveReq = {
    schoolOid,
    bang1004ItemOid,
    abbrName,
    usingAmount,
    unit,
    expireDate1,
    expireDate2,
    symptomCategoryCodeList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
