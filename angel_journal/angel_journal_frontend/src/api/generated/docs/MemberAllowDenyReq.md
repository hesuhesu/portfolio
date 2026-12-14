# MemberAllowDenyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**memberOidList** | **Array&lt;number&gt;** | 승인/반려 할 유저 oid 목록 | [default to undefined]
**schoolOid** | **number** | 학교 oid | [default to undefined]
**type** | **string** | Y: 승인, N: 반려 | [default to undefined]

## Example

```typescript
import { MemberAllowDenyReq } from './api';

const instance: MemberAllowDenyReq = {
    memberOidList,
    schoolOid,
    type,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
