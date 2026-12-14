# MedicalSurveyDetailRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 문진표 oid | [optional] [default to undefined]
**patientOid** | **number** | 학생 oid | [optional] [default to undefined]
**no1Answer** | **string** | 1번 질문 답변 | [optional] [default to undefined]
**no2Answer** | **string** | 2번 질문 답변 | [optional] [default to undefined]
**no3Answer** | **number** | 3번 질문 답변(1~10 척도) | [optional] [default to undefined]
**no4Answer** | **string** | 4번 질문 주관식 답변 | [optional] [default to undefined]
**no4MedicineName** | **string** | 4번 질문 약 이름 | [optional] [default to undefined]
**no4MealTime** | **string** | 4번 질문 먹은 시간 | [optional] [default to undefined]
**no5Answer** | **string** | 5번 질문 답변 | [optional] [default to undefined]
**no5MedicineName** | **string** | 5번 질문 약 이름 | [optional] [default to undefined]
**no5FoodName** | **string** | 5번 질문 음식 이름 | [optional] [default to undefined]
**no6Answer** | **string** | 6번 질문 답변 | [optional] [default to undefined]
**state** | **number** | 진료 상태(0: 진료 대기, 1: 진료 중, 2: 진료 종료) | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]

## Example

```typescript
import { MedicalSurveyDetailRes } from './api';

const instance: MedicalSurveyDetailRes = {
    oid,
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
    state,
    registDt,
    updateDt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
