# DiarySaveRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**diaryOid** | **number** | 일지 oid | [optional] [default to undefined]
**schoolOid** | **number** | 학교 oid | [optional] [default to undefined]
**memberOid** | **number** | 유저 oid | [optional] [default to undefined]
**date** | **string** | 저장 날짜 (yyyy-MM-dd) | [default to undefined]
**weather** | **string** | 날씨 (일단 null로 저장) | [optional] [default to undefined]
**schoolSub** | **string** | 학교 구분 (K, E, M ,H) | [optional] [default to undefined]
**memo1** | **string** |  | [optional] [default to undefined]
**memo2** | **string** |  | [optional] [default to undefined]
**memo3** | **string** |  | [optional] [default to undefined]
**memo4** | **string** |  | [optional] [default to undefined]
**memo1Name** | **string** |  | [optional] [default to undefined]
**memo2Name** | **string** |  | [optional] [default to undefined]
**memo3Name** | **string** |  | [optional] [default to undefined]
**memo4Name** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { DiarySaveRes } from './api';

const instance: DiarySaveRes = {
    diaryOid,
    schoolOid,
    memberOid,
    date,
    weather,
    schoolSub,
    memo1,
    memo2,
    memo3,
    memo4,
    memo1Name,
    memo2Name,
    memo3Name,
    memo4Name,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
