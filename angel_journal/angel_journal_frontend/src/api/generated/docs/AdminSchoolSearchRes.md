# AdminSchoolSearchRes

학교 검색 결과

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 학교 OID | [optional] [default to undefined]
**schoolName** | **string** | 학교명 | [optional] [default to undefined]
**businessNum** | **string** | 사업자번호 | [optional] [default to undefined]
**type** | **string** | 학교 분류 | [optional] [default to undefined]
**schoolSub** | **string** | 병설학교 | [optional] [default to undefined]
**zip** | **string** | 우편번호 | [optional] [default to undefined]
**addr1** | **string** | 주소1 | [optional] [default to undefined]
**addr2** | **string** | 주소2 | [optional] [default to undefined]
**region01** | **string** | 지역 | [optional] [default to undefined]
**region02** | **string** | 지역(구) | [optional] [default to undefined]
**registDt** | **string** | 최초등록일자 | [optional] [default to undefined]
**updateDt** | **string** | 최종수정일자 | [optional] [default to undefined]

## Example

```typescript
import { AdminSchoolSearchRes } from './api';

const instance: AdminSchoolSearchRes = {
    oid,
    schoolName,
    businessNum,
    type,
    schoolSub,
    zip,
    addr1,
    addr2,
    region01,
    region02,
    registDt,
    updateDt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
