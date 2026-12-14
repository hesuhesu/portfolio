# Worker


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** |  | [optional] [default to undefined]
**schoolOid** | **number** |  | [optional] [default to undefined]
**category** | **string** | 직원 구분 (T:교원, E:직원/산업체) | [optional] [default to undefined]
**idfyNo** | **string** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**gender** | **string** |  | [optional] [default to undefined]
**tocareYn** | **string** |  | [optional] [default to undefined]
**healthMemo** | **string** |  | [optional] [default to undefined]
**registDt** | **string** |  | [optional] [default to undefined]
**updateDt** | **string** |  | [optional] [default to undefined]
**registMemoid** | **number** |  | [optional] [default to undefined]
**updateMemoid** | **number** |  | [optional] [default to undefined]
**department** | **string** | 근무부서 | [optional] [default to undefined]
**year** | **string** |  | [optional] [default to undefined]
**transferedYn** | **string** |  | [optional] [default to undefined]
**transferedDt** | **string** |  | [optional] [default to undefined]
**caution** | **string** | 주의 사항 | [optional] [default to undefined]
**type** | **number** | 0: 담임, 1: 기타 | [optional] [default to undefined]

## Example

```typescript
import { Worker } from './api';

const instance: Worker = {
    oid,
    schoolOid,
    category,
    idfyNo,
    name,
    gender,
    tocareYn,
    healthMemo,
    registDt,
    updateDt,
    registMemoid,
    updateMemoid,
    department,
    year,
    transferedYn,
    transferedDt,
    caution,
    type,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
