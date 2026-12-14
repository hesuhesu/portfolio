# WaitStatusRowRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 문진표 OID | [optional] [default to undefined]
**** | **string** | 대기 일시 (YYYY.MM.DD HH:MM) | [optional] [default to undefined]
**** | **string** | 학년/반 (예: 1-1, 교직원은 null) | [optional] [default to undefined]
**** | **string** | 학생 번호 (교직원은 null) | [optional] [default to undefined]
**** | **string** | 학생/교직원 이름 | [optional] [default to undefined]
**** | **string** | 성별 (M/F) | [optional] [default to undefined]
**** | **string** | 진행상태 (대기/진료중/완료) | [optional] [default to undefined]
**** | **string** | 요보호 여부 (Y/N, 교직원은 Y/N) | [optional] [default to undefined]
**** | **string** | 특수 여부 (Y/N, 교직원은 항상 null) | [optional] [default to undefined]
**** | **string** | 대상 구분 (학생/교직원) | [optional] [default to undefined]

## Example

```typescript
import { WaitStatusRowRes } from './api';

const instance: WaitStatusRowRes = {
    oid,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
    ,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
