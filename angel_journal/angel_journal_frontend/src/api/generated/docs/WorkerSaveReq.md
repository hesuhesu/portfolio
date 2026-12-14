# WorkerSaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** |  | [optional] [default to undefined]
**category** | **string** | 교원/직원 구분 (T: 교원, E: 직원) | [default to undefined]
**idfyNo** | **string** | 교직원 번호 | [optional] [default to undefined]
**name** | **string** | 이름 | [default to undefined]
**gender** | **string** | 성별(F: 여, M: 남) | [default to undefined]
**tocareYn** | **boolean** | 요보호 여부 | [default to undefined]
**year** | **string** | 연도 | [default to undefined]
**caution** | **string** | 주의 사항 | [optional] [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 | [optional] [default to undefined]
**department** | **string** | 부서(학년반) | [optional] [default to undefined]
**type** | **number** | 0: 담임, 1: 기타 | [default to undefined]

## Example

```typescript
import { WorkerSaveReq } from './api';

const instance: WorkerSaveReq = {
    schoolOid,
    category,
    idfyNo,
    name,
    gender,
    tocareYn,
    year,
    caution,
    healthMemo,
    grade,
    className,
    department,
    type,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
