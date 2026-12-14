# AdminUserSchoolRes

회원 소속 학교 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 학교 OID | [optional] [default to undefined]
**schoolName** | **string** | 학교명 | [optional] [default to undefined]
**businessNum** | **string** | 사업자번호 | [optional] [default to undefined]
**region01** | **string** | 지역 (시/도) | [optional] [default to undefined]
**adminYn** | **string** | (정) 여부) | [optional] [default to undefined]
**approvedYn** | **string** | 승인 여부 | [optional] [default to undefined]
**adminWaitingYn** | **string** | 관리자 학교 승인 대기 여부 | [optional] [default to undefined]

## Example

```typescript
import { AdminUserSchoolRes } from './api';

const instance: AdminUserSchoolRes = {
    oid,
    schoolName,
    businessNum,
    region01,
    adminYn,
    approvedYn,
    adminWaitingYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
