# MedicineStockRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**medicineOid** | **number** | 약품 oid | [optional] [default to undefined]
**bang1004ItemOid** | **string** | 천사방 약품 oid | [optional] [default to undefined]
**drugName** | **string** | 약품 이름 | [optional] [default to undefined]
**abbrName** | **string** | 약품 약칭 | [optional] [default to undefined]
**symptomCategoryCodeList** | **Array&lt;string&gt;** | 사용 증상 계통 코드 목록 | [optional] [default to undefined]
**symptomCategoryList** | **Array&lt;string&gt;** | 사용 증상 계통 목록 | [optional] [default to undefined]
**url** | **string** | 약품 링크 | [optional] [default to undefined]
**unitDose** | **string** | 단위 | [optional] [default to undefined]
**qttyDose** | **string** | 규격 | [optional] [default to undefined]
**memo** | **string** | 비고 | [optional] [default to undefined]
**used** | **number** | 사용량 | [optional] [default to undefined]
**buy** | **number** | 구매량 | [optional] [default to undefined]
**stock** | **number** | 재고량 | [optional] [default to undefined]
**expireDate1** | **string** |  | [optional] [default to undefined]
**expireDate2** | **string** |  | [optional] [default to undefined]
**type** | **string** | 구분 | [optional] [default to undefined]
**usage** | **string** | 용법 및 용량 | [optional] [default to undefined]
**effect** | **string** | 효능 효과 | [optional] [default to undefined]
**storeMethod** | **string** | 보관 방법 | [optional] [default to undefined]
**maker** | **string** | 제조사 | [optional] [default to undefined]

## Example

```typescript
import { MedicineStockRes } from './api';

const instance: MedicineStockRes = {
    medicineOid,
    bang1004ItemOid,
    drugName,
    abbrName,
    symptomCategoryCodeList,
    symptomCategoryList,
    url,
    unitDose,
    qttyDose,
    memo,
    used,
    buy,
    stock,
    expireDate1,
    expireDate2,
    type,
    usage,
    effect,
    storeMethod,
    maker,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
