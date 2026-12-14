# ReplyModifyReq

댓글 수정 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 댓글 OID | [default to undefined]
**reply** | **string** | 댓글 내용 | [default to undefined]
**secretYn** | **number** | 비밀댓글 여부 (1: 비밀, 0: 공개) | [optional] [default to undefined]
**files** | **Array&lt;File&gt;** | 새로운 첨부파일 목록 (기존 파일에 추가) | [optional] [default to undefined]
**deleteFileOids** | **Array&lt;number&gt;** | 삭제할 파일 OID 목록 | [optional] [default to undefined]

## Example

```typescript
import { ReplyModifyReq } from './api';

const instance: ReplyModifyReq = {
    oid,
    reply,
    secretYn,
    files,
    deleteFileOids,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
