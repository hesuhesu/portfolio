# TreatmentStatDataRes

테이블2: 처치 통계 데이터

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**category** | **string** | 분류 (BASIC&#x3D;기본처치, DRUG&#x3D;의약품, QUASI&#x3D;의약외품) | [optional] [default to undefined]
**name** | **string** | 처치명/약품명 | [optional] [default to undefined]
**treatmentCode** | **string** | 처치코드 (기본처치인 경우만) | [optional] [default to undefined]
**medicineOid** | **number** | 약품 OID (의약품인 경우만) | [optional] [default to undefined]
**schoolSubStats** | [**{ [key: string]: SchoolSubStatRes; }**](SchoolSubStatRes.md) | 학교급별 통계 (K, E, M, H, S, W) | [optional] [default to undefined]

## Example

```typescript
import { TreatmentStatDataRes } from './api';

const instance: TreatmentStatDataRes = {
    category,
    name,
    treatmentCode,
    medicineOid,
    schoolSubStats,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
