# MedicineStockSaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**idx** | **number** | 의약품 재고 정보 oid | [optional] [default to undefined]
**medicineOid** | **number** | 의약품 oid | [default to undefined]
**qtty** | **number** | 수량 | [default to undefined]
**date** | **string** |  | [default to undefined]
**type** | **string** | 재고보정: C, 구매: P | [default to undefined]
**note** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { MedicineStockSaveReq } from './api';

const instance: MedicineStockSaveReq = {
    idx,
    medicineOid,
    qtty,
    date,
    type,
    note,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
