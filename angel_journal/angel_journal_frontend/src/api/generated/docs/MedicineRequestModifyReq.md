# MedicineRequestModifyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**memberOid** | **number** | 작성자 유저 oid | [default to undefined]
**company** | **string** | 제조사 | [default to undefined]
**name** | **string** | 의약품 정식명 | [default to undefined]
**packageUnit** | **string** | 포장단위(규격) | [default to undefined]
**state** | **number** | 상태(0: 접수, 1: 진행, 2: 승인, 3: 반려 | [default to undefined]
**note** | **string** | 비고 | [optional] [default to undefined]
**link** | **string** | 확인한 사이트 똔느 약국명 | [optional] [default to undefined]

## Example

```typescript
import { MedicineRequestModifyReq } from './api';

const instance: MedicineRequestModifyReq = {
    memberOid,
    company,
    name,
    packageUnit,
    state,
    note,
    link,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
