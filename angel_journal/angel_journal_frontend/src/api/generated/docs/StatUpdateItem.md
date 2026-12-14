# StatUpdateItem

수정할 통계 데이터 목록 (1~100개)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 OID (권한 검증용) | [default to undefined]
**schoolSub** | **string** | 학교 구분 (K&#x3D;유치원, E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, U&#x3D;대학) | [default to undefined]
**year** | **string** | 학년도 (YYYY) | [default to undefined]
**month** | **string** | 월 (MM) | [default to undefined]
**gender** | **string** | 성별 (M/F/null) | [optional] [default to undefined]
**sympCatcode** | **string** | 증상 카테고리 코드 (A, B, C, D...) | [default to undefined]
**statCnt** | **number** | 수정될 환자 수 | [default to undefined]

## Example

```typescript
import { StatUpdateItem } from './api';

const instance: StatUpdateItem = {
    schoolOid,
    schoolSub,
    year,
    month,
    gender,
    sympCatcode,
    statCnt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
