# ProgramSettingRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | oid | [optional] [default to undefined]
**memberOid** | **number** | 학교 oid | [optional] [default to undefined]
**bodyMapYn** | **string** | 인체도 사용 여부(N: 사용, Y: 미사용) | [optional] [default to undefined]
**logPopupYn** | **string** | 보건이용기록 팝업표시 여부(Y: 표시, N: 미표시) | [optional] [default to undefined]
**entryOffsetMin** | **number** | \&#39;입실시간 - 일시작성 시작 n분전\&#39; 에서 n값 | [optional] [default to undefined]
**exitOffsetMin** | **number** | \&#39;퇴실시간 - 일시작성 시작 n분후\&#39; 에서 n값 | [optional] [default to undefined]
**exitOffsetYn** | **string** | 퇴실시간 - 자동설정 사용 여부(Y: 사용, N: 미사용) | [optional] [default to undefined]
**studentRegistSort** | **number** | 학생/여보소 등록 정렬(0: 번호순, 1: 이름순) | [optional] [default to undefined]
**employeeRegistSort** | **number** | 교직원 등록 및 현황 정렬(0: 등록순, 1: 이름순) | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**exitTimeYn** | **string** | 퇴실시간 사용 여부 | [optional] [default to undefined]

## Example

```typescript
import { ProgramSettingRes } from './api';

const instance: ProgramSettingRes = {
    oid,
    memberOid,
    bodyMapYn,
    logPopupYn,
    entryOffsetMin,
    exitOffsetMin,
    exitOffsetYn,
    studentRegistSort,
    employeeRegistSort,
    registDt,
    updateDt,
    exitTimeYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
