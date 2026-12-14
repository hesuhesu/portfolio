# AdminSchoolUpdateReq

회원정보 수정 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolName** | **string** | 학교명 | [optional] [default to undefined]
**businessNum** | **string** | 사업자번호 | [optional] [default to undefined]
**type** | **string** | 학교 종류 | [optional] [default to undefined]
**schoolSub** | **string** | 병설학교 종류코드 | [optional] [default to undefined]
**zip** | **string** | 우편번호 | [optional] [default to undefined]
**addr1** | **string** | 주소1 | [optional] [default to undefined]
**addr2** | **string** | 주소2 | [optional] [default to undefined]
**region01** | **string** | 지역 | [optional] [default to undefined]
**region02** | **string** | 지역(구) | [optional] [default to undefined]

## Example

```typescript
import { AdminSchoolUpdateReq } from './api';

const instance: AdminSchoolUpdateReq = {
    schoolName,
    businessNum,
    type,
    schoolSub,
    zip,
    addr1,
    addr2,
    region01,
    region02,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
