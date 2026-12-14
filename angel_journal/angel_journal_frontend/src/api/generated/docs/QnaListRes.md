# QnaListRes

Q&A 목록 조회 응답

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 게시글 OID | [optional] [default to undefined]
**title** | **string** | 제목 | [optional] [default to undefined]
**name** | **string** | 작성자명 | [optional] [default to undefined]
**id** | **string** | 작성자 회원 ID | [optional] [default to undefined]
**hit** | **number** | 조회수 | [optional] [default to undefined]
**flag** | **string** | 공개 여부 (1: 공개, 2: 비공개) | [optional] [default to undefined]
**fileCount** | **number** | 첨부파일 개수 | [optional] [default to undefined]
**replyCount** | **number** | 댓글 개수 | [optional] [default to undefined]
**registDt** | **string** | 등록 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**registMemoid** | **number** | 등록자 OID | [optional] [default to undefined]
**isNew** | **boolean** | 최근 24시간 내 등록된 글 여부 | [optional] [default to undefined]
**method** | **string** | 사용방법: FEATURE_REQUEST(기능요청), ETC(기타) | [optional] [default to undefined]
**answerStatus** | **string** | 답변여부: 답변완료, 미답변 | [optional] [default to undefined]
**isMine** | **boolean** | 현재 사용자가 작성한 글 여부 | [optional] [default to undefined]
**author** | [**AuthorInfo**](AuthorInfo.md) |  | [optional] [default to undefined]

## Example

```typescript
import { QnaListRes } from './api';

const instance: QnaListRes = {
    oid,
    title,
    name,
    id,
    hit,
    flag,
    fileCount,
    replyCount,
    registDt,
    updateDt,
    registMemoid,
    isNew,
    method,
    answerStatus,
    isMine,
    author,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
