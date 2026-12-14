# RemoveCheckRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**isPossible** | **string** | 모두 삭제 가능 여부 | [optional] [default to undefined]
**message** | **string** | 일지 기록 존재 학생 안내 메시지(모달) - isPossible 이 Y 이면, 무의미 | [optional] [default to undefined]
**oid** | **Array&lt;number&gt;** | 삭제 불가능한 학생 oid 목록 | [optional] [default to undefined]

## Example

```typescript
import { RemoveCheckRes } from './api';

const instance: RemoveCheckRes = {
    isPossible,
    message,
    oid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
