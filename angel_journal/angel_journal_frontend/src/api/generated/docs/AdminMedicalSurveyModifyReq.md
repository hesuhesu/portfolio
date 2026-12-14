# AdminMedicalSurveyModifyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [default to undefined]
**usingDetail** | **{ [key: string]: Array&lt;{ [key: string]: string; }&gt;; }** | 전학년 사용 여부 정보 | [default to undefined]
**no1UseYn** | **string** | 1번 문항 사용 여부 | [default to undefined]
**no2UseYn** | **string** | 2번 문항 사용 여부 | [default to undefined]
**no3UseYn** | **string** | 3번 문항 사용 여부 | [default to undefined]
**no4UseYn** | **string** | 4번 문항 사용 여부 | [default to undefined]
**no5UseYn** | **string** | 5번 문항 사용 여부 | [default to undefined]
**no6UseYn** | **string** | 6번 문항 사용 여부 | [default to undefined]

## Example

```typescript
import { AdminMedicalSurveyModifyReq } from './api';

const instance: AdminMedicalSurveyModifyReq = {
    schoolOid,
    usingDetail,
    no1UseYn,
    no2UseYn,
    no3UseYn,
    no4UseYn,
    no5UseYn,
    no6UseYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
