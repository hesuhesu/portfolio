# SaveDiaryLogReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**memberOid** | **number** | 유저 oid | [default to undefined]
**diaryLogOid** | **number** | 일지 로그 oid (수정 시 필수, 신규 시 null) | [optional] [default to undefined]
**schoolOid** | **number** | 학교 oid | [default to undefined]
**diaryOid** | **number** | 일지 OID | [default to undefined]
**flag** | **string** | 환자 구분 (S: 학생, W: 교직원, ES: 외부학생, EP: 기타외부인) | [default to undefined]
**entryTime** | **string** | 입실 시간(신규 시, null 이면 자동 입력 | [optional] [default to undefined]
**exitTime** | **string** | 퇴실 시간 | [optional] [default to undefined]
**patientOid** | **number** | 환자(학생) OID | [default to undefined]
**treater** | **string** | 처치자 이름 | [default to undefined]
**type** | **string** | 수정 정보 (PATIENT_UPDATE: 환자 이름 수정, ENTRY_TIME_UPDATE: 입실 시간 수정, EXIT_TIME_UPDATE: 퇴실 시간 수정, TREATER_UPDATE: 처치자 수정 | [optional] [default to undefined]
**medicalSurveyOid** | **number** | 문진표 oid | [optional] [default to undefined]

## Example

```typescript
import { SaveDiaryLogReq } from './api';

const instance: SaveDiaryLogReq = {
    memberOid,
    diaryLogOid,
    schoolOid,
    diaryOid,
    flag,
    entryTime,
    exitTime,
    patientOid,
    treater,
    type,
    medicalSurveyOid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
