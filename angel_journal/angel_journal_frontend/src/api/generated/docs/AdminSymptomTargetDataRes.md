# AdminSymptomTargetDataRes

학교급별 증상 집계 데이터

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**targetType** | **string** | 대상 유형 (유치원, 초등, 중등, 고등, 특수교육대상자, 요보호학생, 교직원, 산업체근로자) | [optional] [default to undefined]
**gender** | **string** | 성별 (M:남, F:여, 계:전체, null:성별 미구분) | [optional] [default to undefined]
**visitorCount** | **number** | 방문자 수 | [optional] [default to undefined]
**totalCount** | **number** | 증상 기록 횟수 합계 | [optional] [default to undefined]
**symptoms** | [**Array&lt;SymptomDetailRes&gt;**](SymptomDetailRes.md) | 증상별 상세 정보 목록 (15개: A~N, HS) | [optional] [default to undefined]

## Example

```typescript
import { AdminSymptomTargetDataRes } from './api';

const instance: AdminSymptomTargetDataRes = {
    targetType,
    gender,
    visitorCount,
    totalCount,
    symptoms,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
