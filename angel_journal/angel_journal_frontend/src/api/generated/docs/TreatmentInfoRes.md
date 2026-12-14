# TreatmentInfoRes

증상 정보 리스트

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**treatmentLogOid** | **number** | 처치 기록 oid | [optional] [default to undefined]
**medicineOid** | **string** | 의약품 oid | [optional] [default to undefined]
**treatmentCode** | **string** | 처치 code | [optional] [default to undefined]
**treatment** | **string** | 처치 내용(드레싱, 타이레놀, 직접 입력한 내용 등등) | [optional] [default to undefined]
**treatmentDetail** | [**TreatmentDetailRes**](TreatmentDetailRes.md) |  | [optional] [default to undefined]
**treatmentHandwritingYn** | **string** | 수기 입력 여부(Y/N) | [optional] [default to undefined]

## Example

```typescript
import { TreatmentInfoRes } from './api';

const instance: TreatmentInfoRes = {
    treatmentLogOid,
    medicineOid,
    treatmentCode,
    treatment,
    treatmentDetail,
    treatmentHandwritingYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
