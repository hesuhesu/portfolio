# SignUpReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bang1004MemberOid** | **number** | 천사방 유저 oid | [default to undefined]
**schoolOid** | **number** | 학교 oid | [default to undefined]
**zip** | **string** | 우편번호 | [default to undefined]
**addr1** | **string** | 기본 주소 | [default to undefined]
**addr2** | **string** | 상세 주소 | [optional] [default to undefined]
**roomTel** | **string** | 보건실 연락처(하이픈 포함) | [optional] [default to undefined]
**schoolSubList** | **Array&lt;string&gt;** | 학교 소속 구분 목록 | [optional] [default to undefined]
**bang1004Id** | **string** | 천사방 id | [default to undefined]
**bang1004Pw** | **string** | 천사방 pw | [default to undefined]
**ilg1004Id** | **string** | 기존 천사일지 id | [optional] [default to undefined]
**ilg1004Pw** | **string** | 기존 천사일지 pw | [optional] [default to undefined]
**privacyAgreeYn** | **string** | 개인정보 동의 여부 | [optional] [default to undefined]

## Example

```typescript
import { SignUpReq } from './api';

const instance: SignUpReq = {
    bang1004MemberOid,
    schoolOid,
    zip,
    addr1,
    addr2,
    roomTel,
    schoolSubList,
    bang1004Id,
    bang1004Pw,
    ilg1004Id,
    ilg1004Pw,
    privacyAgreeYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
