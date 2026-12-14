# SymptomInfoReq

증상 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 증상 commcode oid | [default to undefined]
**code** | **string** | 증상 계통 코드 | [default to undefined]
**name** | **string** | 증상 이름 | [default to undefined]
**handwritingYn** | **string** | 수기 입력 여부 (Y/N) | [default to undefined]

## Example

```typescript
import { SymptomInfoReq } from './api';

const instance: SymptomInfoReq = {
    oid,
    code,
    name,
    handwritingYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
