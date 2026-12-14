# DiaryLogFileRes

이미지 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | oid (pk) | [optional] [default to undefined]
**diaryLogOid** | **number** | diary_lod oid | [optional] [default to undefined]
**name** | **string** | 파일 이름(UUID) + 확장자 | [optional] [default to undefined]
**originName** | **string** | 파일 원본 이름 | [optional] [default to undefined]
**path** | **string** | 파일 경로 | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**type** | **string** | 파일 종류(IMAGE: 이미지) | [optional] [default to undefined]

## Example

```typescript
import { DiaryLogFileRes } from './api';

const instance: DiaryLogFileRes = {
    oid,
    diaryLogOid,
    name,
    originName,
    path,
    registDt,
    updateDt,
    type,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
