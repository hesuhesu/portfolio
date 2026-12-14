# BannerContentModifyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **string** | 배너 종류(A: 1번 배너, B: 2번 배너, ANAME : 1번제목, BNAME: 2번제목) | [default to undefined]
**content** | **string** | 새로운 내용 | [optional] [default to undefined]
**schoolSub** | **string** | 학교 구분(K, E, M, H) | [default to undefined]
**date** | **string** | 조회 날짜 (yyyy-MM-dd) | [default to undefined]
**schoolOid** | **number** | 학교 oid | [default to undefined]

## Example

```typescript
import { BannerContentModifyReq } from './api';

const instance: BannerContentModifyReq = {
    type,
    content,
    schoolSub,
    date,
    schoolOid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
