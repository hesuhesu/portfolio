# SaveDiaryLogRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**year** | **string** | 마감된 연도 (마감 시 반환) | [optional] [default to undefined]
**diaryOid** | **number** | 일지 OID | [optional] [default to undefined]
**diarylogOid** | **number** | 일지 로그 OID | [optional] [default to undefined]
**flag** | **string** | 학생/교직원/외부인 구분 | [optional] [default to undefined]
**patientOid** | **number** | 환자(학생) OID | [optional] [default to undefined]
**entryTime** | **string** | 입실 시간 (HH:mm 형식) | [optional] [default to undefined]
**exitTime** | **string** | 퇴실 시간 (HH:mm 형식) | [optional] [default to undefined]
**treater** | **string** | 처치자 이름 (예: 보건교사명) | [optional] [default to undefined]
**dbMode** | **string** | DB 처리 모드 (insert / update) | [optional] [default to undefined]
**healthMemo** | **string** | 환자 건강상태 | [optional] [default to undefined]
**caution** | **string** | 환자 주의사항 | [optional] [default to undefined]

## Example

```typescript
import { SaveDiaryLogRes } from './api';

const instance: SaveDiaryLogRes = {
    year,
    diaryOid,
    diarylogOid,
    flag,
    patientOid,
    entryTime,
    exitTime,
    treater,
    dbMode,
    healthMemo,
    caution,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
