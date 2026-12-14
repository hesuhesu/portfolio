# SchoolSearchRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 학교 oid | [optional] [default to undefined]
**schoolName** | **string** | 학교 이름 | [optional] [default to undefined]
**type** | **string** | 학교 종류(A: 병설, K: 유치원, E: 초등학교, M: 중학교, H: 고등학교 | [optional] [default to undefined]
**schoolSub** | **Array&lt;string&gt;** | 병설 종류(A,J,E,M,H 중 리스트 | [optional] [default to undefined]
**businessNum** | **string** | 사업자번호 | [optional] [default to undefined]
**zip** | **string** | 우편번호 | [optional] [default to undefined]
**addr1** | **string** | 기본 주소 | [optional] [default to undefined]
**addr2** | **string** | 상세 주소 | [optional] [default to undefined]

## Example

```typescript
import { SchoolSearchRes } from './api';

const instance: SchoolSearchRes = {
    oid,
    schoolName,
    type,
    schoolSub,
    businessNum,
    zip,
    addr1,
    addr2,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
