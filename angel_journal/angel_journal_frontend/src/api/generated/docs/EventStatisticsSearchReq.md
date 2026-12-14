# EventStatisticsSearchReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 OID | [optional] [default to undefined]
**schoolSub** | **string** | 학교 구분 (E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, U&#x3D;대학) | [optional] [default to undefined]
**startDate** | **string** | 조회 시작 날짜 (YYYYMMDD 형식) | [default to undefined]
**endDate** | **string** | 조회 종료 날짜 (YYYYMMDD 형식) | [default to undefined]
**keyword** | **string** | 검색 키워드 (학교행사 또는 보건행사에서 검색) | [optional] [default to undefined]

## Example

```typescript
import { EventStatisticsSearchReq } from './api';

const instance: EventStatisticsSearchReq = {
    schoolOid,
    schoolSub,
    startDate,
    endDate,
    keyword,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
