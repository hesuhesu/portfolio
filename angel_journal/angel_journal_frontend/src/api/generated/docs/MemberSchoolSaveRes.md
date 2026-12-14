# MemberSchoolSaveRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [optional] [default to undefined]
**schoolType** | **string** | 학교 병설 포함 구분 | [optional] [default to undefined]
**schoolSubList** | **Array&lt;string&gt;** | 학교 병설 구분 목록 | [optional] [default to undefined]
**zip** | **string** | 우편번호 | [optional] [default to undefined]
**addr1** | **string** | 기본 주소 | [optional] [default to undefined]
**addr2** | **string** | 상세 주소 | [optional] [default to undefined]
**roomTel** | **string** | 보건실 연락처 | [optional] [default to undefined]
**adminYn** | **string** | 관리자(정) 여부 | [optional] [default to undefined]
**approvedYn** | **string** | 승인 여부 | [optional] [default to undefined]

## Example

```typescript
import { MemberSchoolSaveRes } from './api';

const instance: MemberSchoolSaveRes = {
    schoolOid,
    schoolType,
    schoolSubList,
    zip,
    addr1,
    addr2,
    roomTel,
    adminYn,
    approvedYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
