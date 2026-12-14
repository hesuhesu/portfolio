# StudentSaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [default to undefined]
**schoolSub** | **string** | 학교 구분 | [default to undefined]
**year** | **string** | 연도 | [default to undefined]
**grade** | **string** | 학년 | [default to undefined]
**className** | **string** | 반 | [default to undefined]
**stdNo** | **string** | 번호 | [default to undefined]
**name** | **string** | 이름 | [default to undefined]
**gender** | **string** | 성별(F: 여, M: 남) | [default to undefined]
**tocareYn** | **boolean** | 요보호 여부 | [default to undefined]
**specialYn** | **boolean** | 특수반 여부 | [default to undefined]
**healthMemo** | **string** | 건강상태 | [optional] [default to undefined]
**caution** | **string** | 주의사항 | [optional] [default to undefined]
**stdidfyNo** | **string** | 학생개인번호 | [optional] [default to undefined]

## Example

```typescript
import { StudentSaveReq } from './api';

const instance: StudentSaveReq = {
    schoolOid,
    schoolSub,
    year,
    grade,
    className,
    stdNo,
    name,
    gender,
    tocareYn,
    specialYn,
    healthMemo,
    caution,
    stdidfyNo,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
