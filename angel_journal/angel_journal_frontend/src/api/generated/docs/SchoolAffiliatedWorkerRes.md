# SchoolAffiliatedWorkerRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 고유 OID | [optional] [default to undefined]
**category** | **string** | 카테고리 (교원: T, 직원: E) | [optional] [default to undefined]
**schoolOid** | **number** | 학교 OID | [optional] [default to undefined]
**idfyNo** | **string** | 사번 | [optional] [default to undefined]
**name** | **string** | 이름 | [optional] [default to undefined]
**gender** | **string** | 성별 (M/F) | [optional] [default to undefined]
**tocareYn** | **string** | 요보호 여부 (Y/N) | [optional] [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]
**transferedYn** | **string** | 전학 여부 (Y/N) | [optional] [default to undefined]

## Example

```typescript
import { SchoolAffiliatedWorkerRes } from './api';

const instance: SchoolAffiliatedWorkerRes = {
    oid,
    category,
    schoolOid,
    idfyNo,
    name,
    gender,
    tocareYn,
    healthMemo,
    transferedYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
