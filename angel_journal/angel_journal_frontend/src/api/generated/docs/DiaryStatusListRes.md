# DiaryStatusListRes

일지 로그 응답 DTO

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** |  | [optional] [default to undefined]
**flag** | **string** |  | [optional] [default to undefined]
**personalNumber** | **string** |  | [optional] [default to undefined]
**grade** | **string** |  | [optional] [default to undefined]
**className** | **string** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**gender** | **string** |  | [optional] [default to undefined]
**symptom** | **string** |  | [optional] [default to undefined]
**treatment** | **string** |  | [optional] [default to undefined]
**tocareYn** | **string** |  | [optional] [default to undefined]
**specialYn** | **string** |  | [optional] [default to undefined]
**category** | **string** |  | [optional] [default to undefined]
**date** | **string** |  | [optional] [default to undefined]
**author** | **string** |  | [optional] [default to undefined]
**imageList** | [**Array&lt;DiaryLogFileRes&gt;**](DiaryLogFileRes.md) | 이미지 목록 | [optional] [default to undefined]
**ltime** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { DiaryStatusListRes } from './api';

const instance: DiaryStatusListRes = {
    oid,
    flag,
    personalNumber,
    grade,
    className,
    name,
    gender,
    symptom,
    treatment,
    tocareYn,
    specialYn,
    category,
    date,
    author,
    imageList,
    ltime,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
