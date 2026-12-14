# TreatmentHistoryRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**flag** | **string** | 구분자 (S: 학생, W: 교직원) | [optional] [default to undefined]
**patientOid** | **number** | 환자 oid | [optional] [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 | [optional] [default to undefined]
**name** | **string** | 환자 이름 (복호화) | [optional] [default to undefined]
**gender** | **string** | 성별 (M/F) | [optional] [default to undefined]
**tocareYn** | **string** | 보건실 관리대상 여부 (Y/N) | [optional] [default to undefined]
**specialYn** | **string** | 특수교육대상 여부 (Y/N) | [optional] [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]
**caution** | **string** | 주의사항 | [optional] [default to undefined]
**myTreatmentYn** | **string** | 맞춤처방 등록 여부 | [optional] [default to undefined]
**no** | **string** | 개인 번호 | [optional] [default to undefined]
**treatmentHistory** | [**Array&lt;DiaryLogSummaryRes&gt;**](DiaryLogSummaryRes.md) | 치료 기록 목록 | [optional] [default to undefined]

## Example

```typescript
import { TreatmentHistoryRes } from './api';

const instance: TreatmentHistoryRes = {
    flag,
    patientOid,
    grade,
    className,
    name,
    gender,
    tocareYn,
    specialYn,
    healthMemo,
    caution,
    myTreatmentYn,
    no,
    treatmentHistory,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
