# AdminMedicineSearchWrapperRes

전국 약품별 이용현황 검색 전체 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**data** | [**Array&lt;AdminMedicineTargetGroupRes&gt;**](AdminMedicineTargetGroupRes.md) | 통계 데이터 (대상별 그룹화) | [optional] [default to undefined]
**summary** | [**Array&lt;AdminMedicineGenderDataRes&gt;**](AdminMedicineGenderDataRes.md) | 합계 (남/여/계) | [optional] [default to undefined]
**schoolCount** | **number** | 학교수 (약품 투여 기록 기준) | [optional] [default to undefined]
**maleStudentCount** | **number** | 학생수(남) (약품 투여 기록 기준) | [optional] [default to undefined]
**femaleStudentCount** | **number** | 학생수(여) (약품 투여 기록 기준) | [optional] [default to undefined]
**useGender** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { AdminMedicineSearchWrapperRes } from './api';

const instance: AdminMedicineSearchWrapperRes = {
    data,
    summary,
    schoolCount,
    maleStudentCount,
    femaleStudentCount,
    useGender,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
