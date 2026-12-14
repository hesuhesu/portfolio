# SignInRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 유저 oid | [optional] [default to undefined]
**bang1004MemberOid** | **number** | 천사방 유저 oid | [optional] [default to undefined]
**name** | **string** | 이름 | [optional] [default to undefined]
**schoolList** | [**Array&lt;SchoolInfoRes&gt;**](SchoolInfoRes.md) | 학교 정보 | [optional] [default to undefined]
**accessToken** | **string** | 액세스 토큰 | [optional] [default to undefined]
**approvedYn** | **string** | 계정 승인 상태(Y: 승인, N: 대기, D: 반려) | [optional] [default to undefined]
**authLevel** | **string** | 슈퍼관리자, 관리자, 일반회원 (S,A,M) | [optional] [default to undefined]
**dbsts** | **string** |  | [optional] [default to undefined]
**encodedId** | **string** |  | [optional] [default to undefined]
**encodedPw** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { SignInRes } from './api';

const instance: SignInRes = {
    oid,
    bang1004MemberOid,
    name,
    schoolList,
    accessToken,
    approvedYn,
    authLevel,
    dbsts,
    encodedId,
    encodedPw,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
