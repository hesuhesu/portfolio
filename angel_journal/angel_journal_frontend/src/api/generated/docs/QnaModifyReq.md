# QnaModifyReq

Q&A 게시글 수정 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 게시글 OID | [default to undefined]
**title** | **string** | 게시글 제목 | [optional] [default to undefined]
**content** | **string** | 게시글 내용 (HTML 포함 가능) | [optional] [default to undefined]
**video** | **string** | 동영상 URL (YouTube/Vimeo) | [optional] [default to undefined]
**flag** | **string** | 공개 여부 (1: 공개, 2: 비공개) | [optional] [default to undefined]
**method** | **string** | 사용방법 (FEATURE_REQUEST: 기능요청, ETC: 기타, REJECT: 반려) | [optional] [default to undefined]
**files** | **Array&lt;File&gt;** | 추가할 파일 목록 (최대 5개) | [optional] [default to undefined]
**deleteFileIndexes** | **Array&lt;number&gt;** | 삭제할 파일 인덱스 목록 (1~5) | [optional] [default to undefined]

## Example

```typescript
import { QnaModifyReq } from './api';

const instance: QnaModifyReq = {
    oid,
    title,
    content,
    video,
    flag,
    method,
    files,
    deleteFileIndexes,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
