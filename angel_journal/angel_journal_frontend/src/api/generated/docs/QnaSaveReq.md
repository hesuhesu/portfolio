# QnaSaveReq

Q&A 게시글 생성 요청

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**title** | **string** | 게시글 제목 | [default to undefined]
**content** | **string** | 게시글 내용 (HTML 포함 가능) | [default to undefined]
**video** | **string** | 동영상 URL (YouTube/Vimeo) | [optional] [default to undefined]
**flag** | **string** | 공개 여부 (1: 공개, 2: 비공개) | [optional] [default to undefined]
**method** | **string** | 사용방법 (FEATURE_REQUEST: 기능요청, ETC: 기타) | [default to undefined]
**files** | **Array&lt;File&gt;** | 첨부파일 목록 (최대 5개) | [optional] [default to undefined]

## Example

```typescript
import { QnaSaveReq } from './api';

const instance: QnaSaveReq = {
    title,
    content,
    video,
    flag,
    method,
    files,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
