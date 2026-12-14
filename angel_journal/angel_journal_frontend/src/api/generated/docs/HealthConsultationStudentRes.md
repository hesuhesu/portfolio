# HealthConsultationStudentRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**diaryLogOid** | **number** | 일지 기록 oid | [optional] [default to undefined]
**flag** | **string** | 학생(S) / 교직원(W) 플래그 | [optional] [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 | [optional] [default to undefined]
**name** | **string** | 이름 | [optional] [default to undefined]
**date** | **string** | 일자 | [optional] [default to undefined]
**gender** | **string** | 성별 | [optional] [default to undefined]
**symptom** | **string** | 증상 목록 | [optional] [default to undefined]
**treatCd** | **string** | 처치 코드 목록 | [optional] [default to undefined]
**treatment** | **string** | 처치 내용 목록 | [optional] [default to undefined]
**specialYn** | **string** | 특수 여부 | [optional] [default to undefined]
**tocareYn** | **string** | 요보호 여부 | [optional] [default to undefined]
**healthConsultationCardFileOid** | **number** | PDF 파일 oid | [optional] [default to undefined]
**healthConsultationCardOid** | **number** | 건상상담 카드 oid | [optional] [default to undefined]

## Example

```typescript
import { HealthConsultationStudentRes } from './api';

const instance: HealthConsultationStudentRes = {
    diaryLogOid,
    flag,
    grade,
    className,
    name,
    date,
    gender,
    symptom,
    treatCd,
    treatment,
    specialYn,
    tocareYn,
    healthConsultationCardFileOid,
    healthConsultationCardOid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
