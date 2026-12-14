# AdminMedicineTargetGroupRes

약품별 이용현황 - 대상별 그룹

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**targetType** | **string** | 대상명 (유치원, 초등, 중등, 고등, 특수반, 교직원, 산업체, 요양호) | [optional] [default to undefined]
**data** | [**Array&lt;AdminMedicineGenderDataRes&gt;**](AdminMedicineGenderDataRes.md) | 대상 내 학년/성별 데이터 | [optional] [default to undefined]

## Example

```typescript
import { AdminMedicineTargetGroupRes } from './api';

const instance: AdminMedicineTargetGroupRes = {
    targetType,
    data,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
