# ReplyListRes

댓글 목록 조회 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 댓글 OID | [optional] [default to undefined]
**comId** | **number** | 게시글 OID | [optional] [default to undefined]
**parentReplyOid** | **number** | 부모 댓글 OID (NULL이면 원댓글) | [optional] [default to undefined]
**reply** | **string** | 댓글 내용 | [optional] [default to undefined]
**id** | **string** | 작성자 회원 ID | [optional] [default to undefined]
**name** | **string** | 작성자 이름 | [optional] [default to undefined]
**auth** | **string** | 슈퍼관리자, 관리자, 일반회원 (S,A,M) | [optional] [default to undefined]
**secretYn** | **number** | 비밀댓글 여부 (1: 비밀, 0: 공개) | [optional] [default to undefined]
**fname** | **string** | 첨부파일명 | [optional] [default to undefined]
**fsize** | **string** | 파일 크기 | [optional] [default to undefined]
**down** | **number** | 다운로드 횟수 | [optional] [default to undefined]
**registDt** | **string** | 등록 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**registMemoid** | **number** | 등록자 OID | [optional] [default to undefined]
**updateMemoid** | **number** | 수정자 OID | [optional] [default to undefined]
**isMine** | **boolean** | 현재 사용자가 작성한 댓글 여부 | [optional] [default to undefined]
**canView** | **boolean** | 현재 사용자가 볼 수 있는 댓글인지 여부 (비밀댓글 필터링) | [optional] [default to undefined]
**childReplies** | [**Array&lt;ReplyListRes&gt;**](ReplyListRes.md) | 답글 목록 (대댓글) | [optional] [default to undefined]
**files** | [**Array&lt;FileInfo&gt;**](FileInfo.md) | 첨부파일 목록 | [optional] [default to undefined]

## Example

```typescript
import { ReplyListRes } from './api';

const instance: ReplyListRes = {
    oid,
    comId,
    parentReplyOid,
    reply,
    id,
    name,
    auth,
    secretYn,
    fname,
    fsize,
    down,
    registDt,
    updateDt,
    registMemoid,
    updateMemoid,
    isMine,
    canView,
    childReplies,
    files,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
