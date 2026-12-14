# FileRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | oid (pk) | [optional] [default to undefined]
**parentDomainOid** | **number** | 부모 oid(예를들어, 일지 기록 파일이면, diary_log의 oid | [optional] [default to undefined]
**name** | **string** | 파일 이름(UUID) + 확장자 | [optional] [default to undefined]
**originName** | **string** | 파일 원본 이름 | [optional] [default to undefined]
**path** | **string** | 파일 경로 | [optional] [default to undefined]
**fileSize** | **number** | 파일 크기 (바이트) | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**type** | **string** | 파일 종류(IMAGE: 이미지) | [optional] [default to undefined]
**file** | **string** | 파일(base64) | [optional] [default to undefined]

## Example

```typescript
import { FileRes } from './api';

const instance: FileRes = {
    oid,
    parentDomainOid,
    name,
    originName,
    path,
    fileSize,
    registDt,
    updateDt,
    type,
    file,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
