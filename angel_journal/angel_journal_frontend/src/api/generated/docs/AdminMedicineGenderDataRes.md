# AdminMedicineGenderDataRes

약품별 이용현황 - 개별 행 데이터

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**gender** | **string** | 성별 (M&#x3D;남, F&#x3D;여, 계&#x3D;전체) | [optional] [default to undefined]
**studentCount** | **number** | 학생수 (해당 약품을 투여받은 고유 학생 수) | [optional] [default to undefined]
**usageCount** | **number** | 사용횟수 (약품 투여 횟수) | [optional] [default to undefined]

## Example

```typescript
import { AdminMedicineGenderDataRes } from './api';

const instance: AdminMedicineGenderDataRes = {
    gender,
    studentCount,
    usageCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
