# ExternalPersonSaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [default to undefined]
**schoolSub** | **string** | 학교 구분 | [default to undefined]
**year** | **string** | 연도 | [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 (외부학생의 경우, \&#39;외부학생\&#39; 으로 고정 | [optional] [default to undefined]
**name** | **string** | 이름 | [default to undefined]
**tocareYn** | **string** | 요보호 여부 (Y/N) | [optional] [default to undefined]
**specialYn** | **string** | 특수반 여부 (Y/N) | [optional] [default to undefined]
**gender** | **string** | 성별 (F: 여, M: 남) | [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]
**caution** | **string** | 주의 사항 | [optional] [default to undefined]
**note** | **string** | 비고 | [optional] [default to undefined]
**type** | **string** | ES: 외부학생, EP: 기타외부인 | [default to undefined]

## Example

```typescript
import { ExternalPersonSaveReq } from './api';

const instance: ExternalPersonSaveReq = {
    schoolOid,
    schoolSub,
    year,
    grade,
    className,
    name,
    tocareYn,
    specialYn,
    gender,
    healthMemo,
    caution,
    note,
    type,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
