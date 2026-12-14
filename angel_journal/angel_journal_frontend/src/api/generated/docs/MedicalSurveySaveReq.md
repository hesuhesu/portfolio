# MedicalSurveySaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**patientType** | **string** | 환자 구분(S: 학생, W: 교직원) | [default to undefined]
**patientOid** | **number** | 환자 oid | [default to undefined]
**no1Answer** | **string** | 1번 질문 답변 | [optional] [default to undefined]
**no2Answer** | **string** | 2번 질문 답변 | [optional] [default to undefined]
**no3Answer** | **number** | 3번 질문 답변(1~10 척도) | [optional] [default to undefined]
**no4Answer** | **string** | 4번 질문 답변 | [optional] [default to undefined]
**no4MedicineName** | **string** | 4번 질문 약 이름 | [optional] [default to undefined]
**no4MealTime** | **string** | 4번 질문 먹은 시간 | [optional] [default to undefined]
**no5Answer** | **string** | 5번 질문 답변 | [optional] [default to undefined]
**no5MedicineName** | **string** | 5번 질문 약 이름 | [optional] [default to undefined]
**no5FoodName** | **string** | 5번 질문 음식 이름 | [optional] [default to undefined]
**no6Answer** | **string** | 6번 질문 답변 | [optional] [default to undefined]

## Example

```typescript
import { MedicalSurveySaveReq } from './api';

const instance: MedicalSurveySaveReq = {
    patientType,
    patientOid,
    no1Answer,
    no2Answer,
    no3Answer,
    no4Answer,
    no4MedicineName,
    no4MealTime,
    no5Answer,
    no5MedicineName,
    no5FoodName,
    no6Answer,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
