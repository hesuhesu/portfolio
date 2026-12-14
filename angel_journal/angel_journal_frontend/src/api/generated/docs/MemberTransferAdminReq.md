# MemberTransferAdminReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**memberOid** | **number** | 관리자를 양도하는 유저 oid | [default to undefined]
**newMemberOid** | **number** | 관리자를 양도 받는 유저 oid | [default to undefined]
**schoolOid** | **number** | 학교 oid | [default to undefined]

## Example

```typescript
import { MemberTransferAdminReq } from './api';

const instance: MemberTransferAdminReq = {
    memberOid,
    newMemberOid,
    schoolOid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
