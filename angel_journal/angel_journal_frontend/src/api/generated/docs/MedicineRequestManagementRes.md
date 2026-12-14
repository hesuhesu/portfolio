# MedicineRequestManagementRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** |  oid | [optional] [default to undefined]
**memberOid** | **number** | 등록 요청 유저 oid | [optional] [default to undefined]
**company** | **string** | 제조사 | [optional] [default to undefined]
**name** | **string** | 정식 약품명 | [optional] [default to undefined]
**state** | **string** | 진행 상황(0: 접수, 1: 확인 중, 2: 등록 완료, 3: 반려) | [optional] [default to undefined]
**note** | **string** | 비고 | [optional] [default to undefined]
**packageUnit** | **string** | 포장 단위 수량 | [optional] [default to undefined]
**link** | **string** | 참고 링크 | [optional] [default to undefined]
**registDt** | **string** | 등록 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**memberName** | **string** | 요청자 이름 | [optional] [default to undefined]
**schoolName** | **string** | 소속 학교명 | [optional] [default to undefined]

## Example

```typescript
import { MedicineRequestManagementRes } from './api';

const instance: MedicineRequestManagementRes = {
    oid,
    memberOid,
    company,
    name,
    state,
    note,
    packageUnit,
    link,
    registDt,
    updateDt,
    memberName,
    schoolName,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
