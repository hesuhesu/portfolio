# ManualStatDeleteReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 대상 학교 OID (null이면 사용자 권한의 모든 학교) | [optional] [default to undefined]
**schoolSub** | **string** | 학교 구분 (K&#x3D;유치원, E&#x3D;초등, M&#x3D;중등, H&#x3D;고등, U&#x3D;대학) | [default to undefined]
**startYearMonth** | **string** | 시작 년월 (YYYYMM) | [default to undefined]
**endYearMonth** | **string** | 종료 년월 (YYYYMM) | [default to undefined]
**genderIncluded** | **boolean** | 성별 포함 여부 | [default to undefined]
**startYear** | **string** |  | [optional] [default to undefined]
**startMonth** | **string** |  | [optional] [default to undefined]
**endYear** | **string** |  | [optional] [default to undefined]
**endMonth** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { ManualStatDeleteReq } from './api';

const instance: ManualStatDeleteReq = {
    schoolOid,
    schoolSub,
    startYearMonth,
    endYearMonth,
    genderIncluded,
    startYear,
    startMonth,
    endYear,
    endMonth,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
