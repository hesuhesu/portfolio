# TreatmentInfo

처치 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**treatment** | **string** | 처치 내용(or 의약품 이름) | [default to undefined]
**treatmentCode** | **string** | 처치 코드(의약품이 아닌 경우) | [optional] [default to undefined]
**medicineOid** | **number** | 의약품 oid(처치가 의약품인 경우) | [optional] [default to undefined]

## Example

```typescript
import { TreatmentInfo } from './api';

const instance: TreatmentInfo = {
    treatment,
    treatmentCode,
    medicineOid,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
