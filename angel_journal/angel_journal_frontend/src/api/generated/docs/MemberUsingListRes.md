# MemberUsingListRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** |  | [optional] [default to undefined]
**schoolName** | **string** |  | [optional] [default to undefined]
**memberList** | [**Array&lt;MemberInfo&gt;**](MemberInfo.md) | 일지 사용자 목록 | [optional] [default to undefined]
**waitingList** | [**Array&lt;WaitingMemberInfo&gt;**](WaitingMemberInfo.md) | 사용 대기자 목록 | [optional] [default to undefined]

## Example

```typescript
import { MemberUsingListRes } from './api';

const instance: MemberUsingListRes = {
    schoolOid,
    schoolName,
    memberList,
    waitingList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
