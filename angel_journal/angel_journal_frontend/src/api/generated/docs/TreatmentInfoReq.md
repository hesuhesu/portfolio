# TreatmentInfoReq

처치 정보 리스트

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**medicineOid** | **string** | 의약품 oid(처치 목록 데이터의 codeInfoList.code 값. 의약품일 때만 입력) | [optional] [default to undefined]
**treatmentCode** | **string** | 치료 code(처치 목록 데이터의 codeInfoList.code값. 일반 처치 데이터(의약품X)일 경우만 입력), 직접 입력한 치료 내용일 경우, \&#39;Z\&#39; | [optional] [default to undefined]
**treatment** | **string** | 치료 내용(드레싱, 타이레놀, 직접 입력한 내용 등등) | [default to undefined]
**treatmentDetail** | [**TreatmentDetailReq**](TreatmentDetailReq.md) |  | [optional] [default to undefined]
**handwritingYn** | **string** | 수기 입력 여(Y/N) | [default to undefined]

## Example

```typescript
import { TreatmentInfoReq } from './api';

const instance: TreatmentInfoReq = {
    medicineOid,
    treatmentCode,
    treatment,
    treatmentDetail,
    handwritingYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
