# FileInfo

첨부파일 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 파일 OID | [optional] [default to undefined]
**fname** | **string** | 파일명 (UUID + 확장자) | [optional] [default to undefined]
**originName** | **string** | 원본 파일명 | [optional] [default to undefined]
**fsize** | **string** | 파일 크기 (바이트) | [optional] [default to undefined]
**file** | **string** | 파일 데이터 (Base64 인코딩) | [optional] [default to undefined]

## Example

```typescript
import { FileInfo } from './api';

const instance: FileInfo = {
    oid,
    fname,
    originName,
    fsize,
    file,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
