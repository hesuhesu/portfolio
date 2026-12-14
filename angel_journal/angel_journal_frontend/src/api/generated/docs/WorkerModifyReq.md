# WorkerModifyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**workerOid** | **number** | 교직원 oid | [optional] [default to undefined]
**category** | **string** | 교원: T, 직원: E | [optional] [default to undefined]
**grade** | **string** |  | [optional] [default to undefined]
**className** | **string** |  | [optional] [default to undefined]
**department** | **string** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**gender** | **string** |  | [optional] [default to undefined]
**tocareYn** | **string** |  | [optional] [default to undefined]
**healthMemo** | **string** |  | [optional] [default to undefined]
**caution** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { WorkerModifyReq } from './api';

const instance: WorkerModifyReq = {
    workerOid,
    category,
    grade,
    className,
    department,
    name,
    gender,
    tocareYn,
    healthMemo,
    caution,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
