# QnaDetailRes

Q&A 게시글 상세 조회 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 게시글 OID | [optional] [default to undefined]
**title** | **string** | 제목 | [optional] [default to undefined]
**content** | **string** | 내용 (HTML 포함) | [optional] [default to undefined]
**name** | **string** | 작성자명 | [optional] [default to undefined]
**id** | **string** | 작성자 회원 ID | [optional] [default to undefined]
**video** | **string** | 동영상 URL | [optional] [default to undefined]
**hit** | **number** | 조회수 | [optional] [default to undefined]
**flag** | **string** | 공개 여부 (1: 공개, 2: 비공개) | [optional] [default to undefined]
**method** | **string** | 사용방법 (FEATURE_REQUEST: 기능요청, ETC: 기타, REJECT: 반려) | [optional] [default to undefined]
**files** | [**Array&lt;FileInfo&gt;**](FileInfo.md) | 첨부파일 목록 | [optional] [default to undefined]
**registDt** | **string** | 등록 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**registMemoid** | **number** | 등록자 OID | [optional] [default to undefined]
**updateMemoid** | **number** | 수정자 OID | [optional] [default to undefined]
**isMine** | **boolean** | 현재 사용자가 작성한 글 여부 | [optional] [default to undefined]
**replyCount** | **number** | 댓글 총 개수 | [optional] [default to undefined]
**replies** | [**Array&lt;ReplyListRes&gt;**](ReplyListRes.md) | 댓글 목록 (계층 구조 포함) | [optional] [default to undefined]
**author** | [**AuthorInfo**](AuthorInfo.md) |  | [optional] [default to undefined]

## Example

```typescript
import { QnaDetailRes } from './api';

const instance: QnaDetailRes = {
    oid,
    title,
    content,
    name,
    id,
    video,
    hit,
    flag,
    method,
    files,
    registDt,
    updateDt,
    registMemoid,
    updateMemoid,
    isMine,
    replyCount,
    replies,
    author,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
