# DiaryLogCopyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [default to undefined]
**diaryOid** | **number** | 일지 oid | [default to undefined]
**memberOid** | **number** | 유저 oid | [default to undefined]
**type** | **string** | 복사/이동 (C: 복사, M: 이동) | [default to undefined]
**startDate** | **string** | 복사/이동 될 일자 | [default to undefined]
**endDate** | **string** | 복사/이동 도착 일자 | [default to undefined]
**diaryLogOidList** | **Array&lt;number&gt;** | 복사할 diary_log oid 목록(null이거나 비어있으면, 전체 복사/이동) | [optional] [default to undefined]

## Example

```typescript
import { DiaryLogCopyReq } from './api';

const instance: DiaryLogCopyReq = {
    schoolOid,
    diaryOid,
    memberOid,
    type,
    startDate,
    endDate,
    diaryLogOidList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
