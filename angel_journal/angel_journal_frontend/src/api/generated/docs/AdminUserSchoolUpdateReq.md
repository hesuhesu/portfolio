# AdminUserSchoolUpdateReq

회원 소속 학교 수정 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 OID | [default to undefined]
**schoolName** | **string** | 학교명 | [optional] [default to undefined]
**businessNum** | **string** | 사업자번호 | [optional] [default to undefined]
**adminYn** | **string** | 권한 (관리자 여부) | [optional] [default to undefined]

## Example

```typescript
import { AdminUserSchoolUpdateReq } from './api';

const instance: AdminUserSchoolUpdateReq = {
    schoolOid,
    schoolName,
    businessNum,
    adminYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
