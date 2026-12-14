# AdminSymptomRegionDataRes

지역별 증상 집계 데이터

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**region** | **string** | 지역명 | [optional] [default to undefined]
**gender** | **string** | 성별 (M:남, F:여, 계:전체, null:성별 미구분) | [optional] [default to undefined]
**visitorCount** | **number** | 방문자 수 | [optional] [default to undefined]
**totalCount** | **number** | 증상 기록 횟수 합계 | [optional] [default to undefined]
**symptoms** | [**Array&lt;SymptomDetailRes&gt;**](SymptomDetailRes.md) | 증상별 상세 정보 목록 (15개: A~N, HS) - regionRatio 포함 | [optional] [default to undefined]

## Example

```typescript
import { AdminSymptomRegionDataRes } from './api';

const instance: AdminSymptomRegionDataRes = {
    region,
    gender,
    visitorCount,
    totalCount,
    symptoms,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
