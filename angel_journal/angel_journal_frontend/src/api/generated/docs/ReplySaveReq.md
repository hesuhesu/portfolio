# ReplySaveReq

댓글 생성 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**comId** | **number** | 게시글 OID | [default to undefined]
**parentReplyOid** | **number** | 부모 댓글 OID (답글인 경우) | [optional] [default to undefined]
**reply** | **string** | 댓글 내용 | [default to undefined]
**secretYn** | **number** | 비밀댓글 여부 (1: 비밀, 0: 공개) | [optional] [default to undefined]
**files** | **Array&lt;File&gt;** | 첨부파일 목록 (다중 파일 지원) | [optional] [default to undefined]

## Example

```typescript
import { ReplySaveReq } from './api';

const instance: ReplySaveReq = {
    comId,
    parentReplyOid,
    reply,
    secretYn,
    files,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
