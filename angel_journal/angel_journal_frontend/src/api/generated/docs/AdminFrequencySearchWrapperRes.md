# AdminFrequencySearchWrapperRes

다빈도 약품현황 검색 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**medicines** | [**Array&lt;AdminFrequencyMedicineDataRes&gt;**](AdminFrequencyMedicineDataRes.md) | 약품별 사용 데이터 목록 | [optional] [default to undefined]
**summary** | [**Array&lt;AdminFrequencyGenderDataRes&gt;**](AdminFrequencyGenderDataRes.md) | 전체 합계 (성별: M, F, 계) | [optional] [default to undefined]
**schoolCount** | **number** | 학교 수 | [optional] [default to undefined]
**maleStudentCount** | **number** | 남학생 수 | [optional] [default to undefined]
**femaleStudentCount** | **number** | 여학생 수 | [optional] [default to undefined]
**useGender** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { AdminFrequencySearchWrapperRes } from './api';

const instance: AdminFrequencySearchWrapperRes = {
    medicines,
    summary,
    schoolCount,
    maleStudentCount,
    femaleStudentCount,
    useGender,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
