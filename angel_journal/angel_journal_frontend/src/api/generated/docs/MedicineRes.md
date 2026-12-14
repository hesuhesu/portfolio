# MedicineRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 의약품 oid | [optional] [default to undefined]
**drugCode** | **string** | 의약품 고유 코드 | [optional] [default to undefined]
**drugName** | **string** | 이름 | [optional] [default to undefined]
**abbrName** | **string** | 약칭 | [optional] [default to undefined]
**qttyDose** | **string** | 1회 사용량 | [optional] [default to undefined]
**unitDose** | **string** | 단위 | [optional] [default to undefined]
**bang1004ItemOid** | **string** | 천사방 의약품 상품 PK | [optional] [default to undefined]
**url** | **string** | 링크 | [optional] [default to undefined]
**usage** | **string** | 용법 및 용량 | [optional] [default to undefined]
**effect** | **string** | 효능 효과 | [optional] [default to undefined]
**storeMethod** | **string** | 보관 방법 | [optional] [default to undefined]
**maker** | **string** | 제조사 | [optional] [default to undefined]
**type** | **string** | 구분 | [optional] [default to undefined]
**symptomCategoryList** | **Array&lt;string&gt;** | 사용 증상계통 목록 | [optional] [default to undefined]
**symptomCategoryInfo** | [**Array&lt;SymptomInfo&gt;**](SymptomInfo.md) | 사용 증상계통 목록 (New) | [optional] [default to undefined]
**expireDate1** | **string** | 사용기한 1 | [optional] [default to undefined]
**expireDate2** | **string** | 사용기한 2 | [optional] [default to undefined]
**form** | **string** | 구분/형태 | [optional] [default to undefined]

## Example

```typescript
import { MedicineRes } from './api';

const instance: MedicineRes = {
    oid,
    drugCode,
    drugName,
    abbrName,
    qttyDose,
    unitDose,
    bang1004ItemOid,
    url,
    usage,
    effect,
    storeMethod,
    maker,
    type,
    symptomCategoryList,
    symptomCategoryInfo,
    expireDate1,
    expireDate2,
    form,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
