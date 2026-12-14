# UserAggregateRegionDataRes

지역별 접속 통계

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**year** | **number** | 연도 | [optional] [default to undefined]
**month** | **number** | 월 | [optional] [default to undefined]
**date** | **number** | 일 | [optional] [default to undefined]
**dateStr** | **string** | 날짜 표시 문자열 (YYYY년 MM월 DD일) | [optional] [default to undefined]
**region01** | **string** | 광역지역 (시/도) | [optional] [default to undefined]
**region02** | **string** | 기초지역 (구/군) | [optional] [default to undefined]
**male** | **number** | 남성 접속자 수 (useGender&#x3D;true일 때만) | [optional] [default to undefined]
**female** | **number** | 여성 접속자 수 (useGender&#x3D;true일 때만) | [optional] [default to undefined]
**total** | **number** | 전체 접속자 수 | [optional] [default to undefined]

## Example

```typescript
import { UserAggregateRegionDataRes } from './api';

const instance: UserAggregateRegionDataRes = {
    year,
    month,
    date,
    dateStr,
    region01,
    region02,
    male,
    female,
    total,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
