# MemberRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**mobilePhone** | **string** |  | [optional] [default to undefined]
**email** | **string** |  | [optional] [default to undefined]
**bang1004MemberOid** | **number** |  | [optional] [default to undefined]
**memberId** | **string** | 회원 ID (로그인 ID) | [optional] [default to undefined]
**authLevel** | **string** | 슈퍼관리자, 관리자, 일반회원 (S,A,M) | [optional] [default to undefined]
**level** | **number** |  | [optional] [default to undefined]
**adminMemo** | **string** | 관리자 메모 | [optional] [default to undefined]
**schoolList** | [**Array&lt;SchoolInfo&gt;**](SchoolInfo.md) | 소속 학교 정보 | [optional] [default to undefined]

## Example

```typescript
import { MemberRes } from './api';

const instance: MemberRes = {
    oid,
    name,
    mobilePhone,
    email,
    bang1004MemberOid,
    memberId,
    authLevel,
    level,
    adminMemo,
    schoolList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
