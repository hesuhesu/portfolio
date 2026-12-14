# AdminRoomSearchWrapperRes

보건실 이용현황 검색 전체 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**symptomCategories** | [**Array&lt;AdminRoomSymptomCategoryRes&gt;**](AdminRoomSymptomCategoryRes.md) | 증상 카테고리 목록 (테이블 헤더용) | [optional] [default to undefined]
**data** | [**Array&lt;AdminRoomTargetGroupRes&gt;**](AdminRoomTargetGroupRes.md) | 통계 데이터 (대상별 그룹화) | [optional] [default to undefined]
**summary** | [**Array&lt;AdminRoomGenderDataRes&gt;**](AdminRoomGenderDataRes.md) | 합계 (남/여/계) | [optional] [default to undefined]
**schoolCount** | **number** | 학교수 (보건실 이용 기록 기준) | [optional] [default to undefined]
**maleStudentCount** | **number** | 학생수(남) (보건실 이용 기록 기준) | [optional] [default to undefined]
**femaleStudentCount** | **number** | 학생수(여) (보건실 이용 기록 기준) | [optional] [default to undefined]
**useGender** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { AdminRoomSearchWrapperRes } from './api';

const instance: AdminRoomSearchWrapperRes = {
    symptomCategories,
    data,
    summary,
    schoolCount,
    maleStudentCount,
    femaleStudentCount,
    useGender,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
