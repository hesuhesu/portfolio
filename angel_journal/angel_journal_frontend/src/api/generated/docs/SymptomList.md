# SymptomList

생성/수정 할 증상 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 증상 oid(null이면 생성) | [optional] [default to undefined]
**orderNum** | **number** | 증상 순서 번호(0~) | [default to undefined]
**symptom** | **string** | 증상 이름 | [default to undefined]

## Example

```typescript
import { SymptomList } from './api';

const instance: SymptomList = {
    oid,
    orderNum,
    symptom,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
