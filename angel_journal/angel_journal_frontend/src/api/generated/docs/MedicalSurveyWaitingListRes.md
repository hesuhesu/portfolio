# MedicalSurveyWaitingListRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 문진표 oid | [optional] [default to undefined]
**state** | **number** | 진료 상태 (0: 진료 대기, 1: 진료 중, 2: 진료 종료 | [optional] [default to undefined]
**patient** | [**Patient**](Patient.md) |  | [optional] [default to undefined]

## Example

```typescript
import { MedicalSurveyWaitingListRes } from './api';

const instance: MedicalSurveyWaitingListRes = {
    oid,
    state,
    patient,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
