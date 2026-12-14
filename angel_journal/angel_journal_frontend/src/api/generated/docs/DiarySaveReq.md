# DiarySaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [default to undefined]
**memberOid** | **number** | 유저 oid | [optional] [default to undefined]
**date** | **string** | 저장 날짜 (yyyy-MM-dd) | [default to undefined]
**weather** | **string** | 날씨 (일단 null로 저장) | [optional] [default to undefined]
**schoolSub** | **string** | 학교 구분 (K, E, M ,H) | [optional] [default to undefined]

## Example

```typescript
import { DiarySaveReq } from './api';

const instance: DiarySaveReq = {
    schoolOid,
    memberOid,
    date,
    weather,
    schoolSub,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
