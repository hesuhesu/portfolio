# StudentSaveReqWrapper


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **string** | 생성/수정 여부 (INESRT: 생성, UPDATE: 수정) | [default to undefined]
**mode** | **string** | 수정요청의 경우, 요보호/특수반 구분 | [optional] [default to undefined]
**list** | [**Array&lt;StudentSaveReq&gt;**](StudentSaveReq.md) |  | [default to undefined]

## Example

```typescript
import { StudentSaveReqWrapper } from './api';

const instance: StudentSaveReqWrapper = {
    type,
    mode,
    list,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
