# SaveSymptomLogReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**schoolOid** | **number** | 학교 oid | [default to undefined]
**diaryLogOid** | **number** | 일지 로그 OID | [default to undefined]
**symptomList** | [**Array&lt;SymptomInfoReq&gt;**](SymptomInfoReq.md) | 증상 목록 | [default to undefined]

## Example

```typescript
import { SaveSymptomLogReq } from './api';

const instance: SaveSymptomLogReq = {
    schoolOid,
    diaryLogOid,
    symptomList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
