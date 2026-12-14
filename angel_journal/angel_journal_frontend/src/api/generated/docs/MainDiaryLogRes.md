# MainDiaryLogRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 일지 로그 OID | [optional] [default to undefined]
**diaryOid** | **number** | 일지 OID | [optional] [default to undefined]
**patientOid** | **number** | 환자 OID (학생 또는 교직원) | [optional] [default to undefined]
**flag** | **string** | 플래그 (S: 학생, W: 교직원) | [optional] [default to undefined]
**exitTime** | **string** | 퇴실 시간 (HH:mm:ss) | [optional] [default to undefined]
**treater** | **string** | 처치자 | [optional] [default to undefined]
**grade** | **string** | 학년 또는 직군명 | [optional] [default to undefined]
**className** | **string** | 반 또는 직군명 | [optional] [default to undefined]
**stdNo** | **string** | 번호 | [optional] [default to undefined]
**name** | **string** | 이름 | [optional] [default to undefined]
**gender** | **string** | 성별 | [optional] [default to undefined]
**tocareYn** | **string** | 보호관리 여부 | [optional] [default to undefined]
**specialYn** | **string** | 특이사항 여부 | [optional] [default to undefined]
**date** | **string** | 날짜 | [optional] [default to undefined]
**healthMemo** | **string** | 건강 상태 | [optional] [default to undefined]
**caution** | **string** | 주의사항 | [optional] [default to undefined]
**myTreatmentYn** | **string** | 맞춤처방 등록 여부 | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**medicalSurveyOid** | **number** | 문진표 oid | [optional] [default to undefined]
**symptomList** | [**Array&lt;SymptomInfoRes&gt;**](SymptomInfoRes.md) | 증상 정보 | [optional] [default to undefined]
**treatmentList** | [**Array&lt;TreatmentInfoRes&gt;**](TreatmentInfoRes.md) | 처치 정보 | [optional] [default to undefined]
**imageList** | [**Array&lt;DiaryLogFileRes&gt;**](DiaryLogFileRes.md) | 이미지 목록 | [optional] [default to undefined]
**healthRoomPass** | [**HealthRoomPassRes**](HealthRoomPassRes.md) |  | [optional] [default to undefined]
**healthManagementMethod** | [**HealthManagementMethodRes**](HealthManagementMethodRes.md) |  | [optional] [default to undefined]
**healthConsultationCardOid** | **number** | 건강상담 카드 데이터 oid | [optional] [default to undefined]
**hospitalTransferOid** | **number** | 병원이송 데이터 oid | [optional] [default to undefined]
**category** | **string** | 교직원 구분 | [optional] [default to undefined]
**ltime** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { MainDiaryLogRes } from './api';

const instance: MainDiaryLogRes = {
    oid,
    diaryOid,
    patientOid,
    flag,
    exitTime,
    treater,
    grade,
    className,
    stdNo,
    name,
    gender,
    tocareYn,
    specialYn,
    date,
    healthMemo,
    caution,
    myTreatmentYn,
    registDt,
    updateDt,
    medicalSurveyOid,
    symptomList,
    treatmentList,
    imageList,
    healthRoomPass,
    healthManagementMethod,
    healthConsultationCardOid,
    hospitalTransferOid,
    category,
    ltime,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
