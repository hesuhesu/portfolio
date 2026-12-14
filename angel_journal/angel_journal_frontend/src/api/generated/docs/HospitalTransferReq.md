# HospitalTransferReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | PK(수정 시 필요) | [optional] [default to undefined]
**diaryLogOid** | **number** | diary_log oid | [optional] [default to undefined]
**date** | **string** | 날짜 | [optional] [default to undefined]
**gradeClass** | **string** | 학년반 | [optional] [default to undefined]
**studentName** | **string** | 학생명 | [optional] [default to undefined]
**gender** | **string** | 성별 | [optional] [default to undefined]
**guardianTel** | **string** | 보호자 전화번호 | [optional] [default to undefined]
**teacher** | **string** | 담임 교사 | [optional] [default to undefined]
**symptom** | **string** | 주증상 | [optional] [default to undefined]
**muscul1Yn** | **string** | 부종 여부 | [default to undefined]
**muscul2Yn** | **string** | 통증 여부 | [default to undefined]
**muscul3Yn** | **string** | 열상 여부 | [default to undefined]
**muscul4Yn** | **string** | 자상 여부 | [default to undefined]
**muscul5Yn** | **string** | 멍 여부 | [default to undefined]
**muscul6Yn** | **string** | 기타 여부 | [default to undefined]
**muscul6Content** | **string** | 기타 내용 | [optional] [default to undefined]
**circul1Yn** | **string** | 흉통 여부 | [default to undefined]
**circul2Yn** | **string** | 부정맥 여부 | [default to undefined]
**circul3Yn** | **string** | 심계항진 여부 | [default to undefined]
**circul4Yn** | **string** | 기타 여부 | [default to undefined]
**circul4Content** | **string** | 기타 내용 | [optional] [default to undefined]
**breath1Yn** | **string** | 호흡곤란 여부 | [default to undefined]
**breath2Yn** | **string** | 청색증 여부 | [default to undefined]
**breath3Yn** | **string** | 기타 여부 | [default to undefined]
**breath3Content** | **string** | 기타 내용 | [optional] [default to undefined]
**neural1Yn** | **string** | 시력장애 여부 | [default to undefined]
**neural1Content** | **string** | 시력장애 내용 | [optional] [default to undefined]
**neural2Yn** | **string** | 청력장애 여부 | [default to undefined]
**neural2Content** | **string** | 청력장애 내용 | [optional] [default to undefined]
**neural3Yn** | **string** | 마비 여부 | [default to undefined]
**neural3Content** | **string** | 마비 내용 | [optional] [default to undefined]
**neural4Yn** | **string** | 경련 여부 | [default to undefined]
**digest1Yn** | **string** | 오심 여부 | [default to undefined]
**digest2Yn** | **string** | 구토 여부 | [default to undefined]
**digest3Yn** | **string** | 토혈 여부 | [default to undefined]
**digest4Yn** | **string** | 복부통증 여부 | [default to undefined]
**digest5Yn** | **string** | 기타 여부 | [default to undefined]
**digest5Content** | **string** | 기타 내용 | [optional] [default to undefined]
**conscious1Yn** | **string** | 정상 여부 | [default to undefined]
**conscious2Yn** | **string** | 언어반응 여부 | [default to undefined]
**conscious3Yn** | **string** | 통증반응 여부 | [default to undefined]
**conscious4Yn** | **string** | 반응없음 여부 | [default to undefined]
**occurPlace** | **string** | 발생 장소 | [optional] [default to undefined]
**occurFirstWitness** | **string** | 최초 목격자 | [optional] [default to undefined]
**occurFirstFoundTime** | **string** | 최초 발견 시간 | [optional] [default to undefined]
**occurTeacherTime** | **string** | 보건 교사 확인 시간 | [optional] [default to undefined]
**vsCheckTime** | **string** | 측정 시간 | [optional] [default to undefined]
**vsBloodPressure** | **string** | 혈압 | [optional] [default to undefined]
**vsPulse** | **string** | 맥박 | [optional] [default to undefined]
**vsBreath** | **string** | 호흡 | [optional] [default to undefined]
**vsBodyTemperature** | **string** | 체온 | [optional] [default to undefined]
**vsSp02** | **string** | SP02 | [optional] [default to undefined]
**vsEtc** | **string** | 활력징후 기타 | [optional] [default to undefined]
**accidentOverview** | **string** | 사고 개요 | [optional] [default to undefined]
**treatTime** | **string** | 응급처치 시간 | [optional] [default to undefined]
**treatContent** | **string** | 응급처치 내용 | [optional] [default to undefined]
**transferTime** | **string** | 이송 시간 | [optional] [default to undefined]
**transferCar1Yn** | **string** | 이송 차량 - 구급차 여부 | [optional] [default to undefined]
**transferCar2Yn** | **string** | 이송 차량 - 일반 차량 여부 | [optional] [default to undefined]
**transferCar3Yn** | **string** | 이송 차량 - 기타 여부 | [optional] [default to undefined]
**transferCar3Content** | **string** | 이송 차량 - 기타 내용 | [optional] [default to undefined]
**transferPerson1Yn** | **string** | 119대원 여부 | [default to undefined]
**transferPerson2Yn** | **string** | 보건교사 여부 | [default to undefined]
**transferPerson3Yn** | **string** | 담임 여부 | [default to undefined]
**transferPerson4Yn** | **string** | 학부모 여부 | [default to undefined]
**transferPerson5Yn** | **string** | 기타 여부 | [default to undefined]
**transferPerson5Content** | **string** | 기타 내용 | [optional] [default to undefined]
**transferHospital** | **string** | 이송 병원 | [optional] [default to undefined]

## Example

```typescript
import { HospitalTransferReq } from './api';

const instance: HospitalTransferReq = {
    oid,
    diaryLogOid,
    date,
    gradeClass,
    studentName,
    gender,
    guardianTel,
    teacher,
    symptom,
    muscul1Yn,
    muscul2Yn,
    muscul3Yn,
    muscul4Yn,
    muscul5Yn,
    muscul6Yn,
    muscul6Content,
    circul1Yn,
    circul2Yn,
    circul3Yn,
    circul4Yn,
    circul4Content,
    breath1Yn,
    breath2Yn,
    breath3Yn,
    breath3Content,
    neural1Yn,
    neural1Content,
    neural2Yn,
    neural2Content,
    neural3Yn,
    neural3Content,
    neural4Yn,
    digest1Yn,
    digest2Yn,
    digest3Yn,
    digest4Yn,
    digest5Yn,
    digest5Content,
    conscious1Yn,
    conscious2Yn,
    conscious3Yn,
    conscious4Yn,
    occurPlace,
    occurFirstWitness,
    occurFirstFoundTime,
    occurTeacherTime,
    vsCheckTime,
    vsBloodPressure,
    vsPulse,
    vsBreath,
    vsBodyTemperature,
    vsSp02,
    vsEtc,
    accidentOverview,
    treatTime,
    treatContent,
    transferTime,
    transferCar1Yn,
    transferCar2Yn,
    transferCar3Yn,
    transferCar3Content,
    transferPerson1Yn,
    transferPerson2Yn,
    transferPerson3Yn,
    transferPerson4Yn,
    transferPerson5Yn,
    transferPerson5Content,
    transferHospital,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
