# Patient

환자 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**patientOid** | **number** | 환자 oid | [optional] [default to undefined]
**patientType** | **string** | 환자 구분 (S/W) | [optional] [default to undefined]
**schoolType** | **string** | 학교 종류 (E: 초등학교, M: 중학교, H: 고등학교 | [optional] [default to undefined]
**grade** | **string** | 학생 - 학년 | [optional] [default to undefined]
**classNumber** | **string** | 학생 - 반 | [optional] [default to undefined]
**patientNumber** | **string** | 학생/교직원 고유 번호 | [optional] [default to undefined]
**name** | **string** | 이름 | [optional] [default to undefined]
**gender** | **string** | 학생 - 성별(M: 남, F: 여) | [optional] [default to undefined]
**tocareYn** | **string** | 학생 요보호 여부(Y: 요보호 대상, N: 대상 아님 | [optional] [default to undefined]
**specialYn** | **string** | 학생 특수 여부(Y: 특수 대상, N: 대상 아님 | [optional] [default to undefined]
**healthMemo** | **string** | 건상 상태 | [optional] [default to undefined]
**caution** | **string** | 주의 사항 | [optional] [default to undefined]
**workerType** | **string** | 교/직원 구분(E: 교원, T; 직원) | [optional] [default to undefined]
**department** | **string** | 교직원 부서 | [optional] [default to undefined]

## Example

```typescript
import { Patient } from './api';

const instance: Patient = {
    patientOid,
    patientType,
    schoolType,
    grade,
    classNumber,
    patientNumber,
    name,
    gender,
    tocareYn,
    specialYn,
    healthMemo,
    caution,
    workerType,
    department,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
