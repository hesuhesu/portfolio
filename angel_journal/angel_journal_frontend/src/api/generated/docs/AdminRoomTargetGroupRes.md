# AdminRoomTargetGroupRes

보건실 이용현황 대상별 그룹 데이터

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**targetType** | **string** | 대상 구분 (유치원, 초등, 중등, 고등, 특수반, 요양호, 교직원, 산업체) | [optional] [default to undefined]
**data** | [**Array&lt;AdminRoomGenderDataRes&gt;**](AdminRoomGenderDataRes.md) | 성별별 통계 데이터 (M, F, 계 등) | [optional] [default to undefined]

## Example

```typescript
import { AdminRoomTargetGroupRes } from './api';

const instance: AdminRoomTargetGroupRes = {
    targetType,
    data,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
