# DiaryLogSummaryRes

치료 기록 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | diary_log(치료이력) oid | [optional] [default to undefined]
**diaryOid** | **number** | 일지 oid | [optional] [default to undefined]
**exitTime** | **string** | 퇴실 시간 | [optional] [default to undefined]
**treater** | **string** | 치료 담당자명 | [optional] [default to undefined]
**registDt** | **string** | 치료 등록일자 | [optional] [default to undefined]
**date** | **string** | 날짜 | [optional] [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]
**caution** | **string** | 주의사항 | [optional] [default to undefined]
**tocareYn** | **string** | 요보호 여부 | [optional] [default to undefined]
**specialYn** | **string** | 특수 여부 | [optional] [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 | [optional] [default to undefined]
**symptomList** | [**Array&lt;SymptomInfoRes&gt;**](SymptomInfoRes.md) | 증상 리스트 | [optional] [default to undefined]
**symptoms** | **string** | 증상 리스트 string | [optional] [default to undefined]
**treatmentList** | [**Array&lt;TreatmentInfoRes&gt;**](TreatmentInfoRes.md) | 처치 리스트 | [optional] [default to undefined]
**treatments** | **string** | 처리 리스트 string | [optional] [default to undefined]
**imageList** | [**Array&lt;DiaryLogFileRes&gt;**](DiaryLogFileRes.md) | 이미지 목록 | [optional] [default to undefined]
**healthRoomPass** | [**HealthRoomPassRes**](HealthRoomPassRes.md) |  | [optional] [default to undefined]
**healthManagementMethod** | [**HealthManagementMethodRes**](HealthManagementMethodRes.md) |  | [optional] [default to undefined]
**orderNo** | **number** | 순서 | [optional] [default to undefined]
**myTreatmentYn** | **string** | 맞춤처방 등록 여부 | [optional] [default to undefined]
**ltime** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { DiaryLogSummaryRes } from './api';

const instance: DiaryLogSummaryRes = {
    oid,
    diaryOid,
    exitTime,
    treater,
    registDt,
    date,
    healthMemo,
    caution,
    tocareYn,
    specialYn,
    grade,
    className,
    symptomList,
    symptoms,
    treatmentList,
    treatments,
    imageList,
    healthRoomPass,
    healthManagementMethod,
    orderNo,
    myTreatmentYn,
    ltime,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
