# SchoolAffiliatedStudentRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 학생 oid | [optional] [default to undefined]
**schoolOid** | **number** | 학교 oid | [optional] [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 | [optional] [default to undefined]
**stdNo** | **string** | 학생 번호 | [optional] [default to undefined]
**name** | **string** | 학생 이름 | [optional] [default to undefined]
**gender** | **string** | 학생 성별 (M, F) | [optional] [default to undefined]
**tocareYn** | **string** | 요보호 여부 (Y, N) | [optional] [default to undefined]
**specialYn** | **string** | 특수 여부 (Y, N) | [optional] [default to undefined]
**caution** | **string** | 주의 사항 | [optional] [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]

## Example

```typescript
import { SchoolAffiliatedStudentRes } from './api';

const instance: SchoolAffiliatedStudentRes = {
    oid,
    schoolOid,
    grade,
    className,
    stdNo,
    name,
    gender,
    tocareYn,
    specialYn,
    caution,
    healthMemo,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
