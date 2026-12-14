# SchoolInfo

소속 학교 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**businessNum** | **string** |  | [optional] [default to undefined]
**schoolType** | **string** |  | [optional] [default to undefined]
**schoolSubList** | **Array&lt;string&gt;** | 유저가 현재 속한 학교급 목록 | [optional] [default to undefined]
**schoolSubOriginList** | **Array&lt;string&gt;** | 실제 학교급 목록 | [optional] [default to undefined]
**zip** | **string** |  | [optional] [default to undefined]
**addr1** | **string** |  | [optional] [default to undefined]
**addr2** | **string** |  | [optional] [default to undefined]
**roomTel** | **string** |  | [optional] [default to undefined]
**approvedYn** | **string** |  | [optional] [default to undefined]
**adminYn** | **string** |  | [optional] [default to undefined]
**adminWaitingYn** | **string** |  | [optional] [default to undefined]
**adminName** | **Array&lt;string&gt;** |  | [optional] [default to undefined]

## Example

```typescript
import { SchoolInfo } from './api';

const instance: SchoolInfo = {
    oid,
    name,
    businessNum,
    schoolType,
    schoolSubList,
    schoolSubOriginList,
    zip,
    addr1,
    addr2,
    roomTel,
    approvedYn,
    adminYn,
    adminWaitingYn,
    adminName,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
