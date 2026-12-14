# SymptomDetailRes

증상 상세 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | **string** | 증상 코드 (A~N, HS) | [optional] [default to undefined]
**name** | **string** | 증상명 | [optional] [default to undefined]
**count** | **number** | 증상 기록 횟수 | [optional] [default to undefined]
**ratio** | **number** | 증상별 비율 (%) - 해당 증상 횟수 / 전체 횟수 | [optional] [default to undefined]
**regionRatio** | **number** | 지역별 비율 (%) - 해당 지역 증상 횟수 / 전국 해당 증상 횟수 (지역별 집계에만 사용) | [optional] [default to undefined]

## Example

```typescript
import { SymptomDetailRes } from './api';

const instance: SymptomDetailRes = {
    code,
    name,
    count,
    ratio,
    regionRatio,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
