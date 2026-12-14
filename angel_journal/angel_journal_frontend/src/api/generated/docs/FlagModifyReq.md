# FlagModifyReq

게시글 공개/비공개 상태 변경 요청 (Owner 전용)

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 게시글 OID | [default to undefined]
**flag** | **string** | 공개 여부 (1: 공개, 2: 비공개) | [default to undefined]

## Example

```typescript
import { FlagModifyReq } from './api';

const instance: FlagModifyReq = {
    oid,
    flag,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
