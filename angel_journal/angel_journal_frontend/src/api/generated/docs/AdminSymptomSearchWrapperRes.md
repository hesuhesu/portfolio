# AdminSymptomSearchWrapperRes

증상별 집계 검색 응답 (테이블1: 학교급별 + 테이블2: 지역별)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**byTarget** | [**Array&lt;AdminSymptomTargetDataRes&gt;**](AdminSymptomTargetDataRes.md) | 테이블1: 학교급별 증상 집계 | [optional] [default to undefined]
**byTargetSummary** | [**AdminSymptomTargetDataRes**](AdminSymptomTargetDataRes.md) |  | [optional] [default to undefined]
**byRegion** | [**Array&lt;AdminSymptomRegionDataRes&gt;**](AdminSymptomRegionDataRes.md) | 테이블2: 지역별 증상 집계 | [optional] [default to undefined]
**byRegionSummary** | [**AdminSymptomRegionDataRes**](AdminSymptomRegionDataRes.md) |  | [optional] [default to undefined]
**schoolCount** | **number** | 학교 수 | [optional] [default to undefined]
**maleStudentCount** | **number** | 남학생 수 | [optional] [default to undefined]
**femaleStudentCount** | **number** | 여학생 수 | [optional] [default to undefined]

## Example

```typescript
import { AdminSymptomSearchWrapperRes } from './api';

const instance: AdminSymptomSearchWrapperRes = {
    byTarget,
    byTargetSummary,
    byRegion,
    byRegionSummary,
    schoolCount,
    maleStudentCount,
    femaleStudentCount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
