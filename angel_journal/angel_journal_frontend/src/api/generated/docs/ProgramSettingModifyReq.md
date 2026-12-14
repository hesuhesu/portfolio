# ProgramSettingModifyReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **string** | 저장할 데이터 종류 | [default to undefined]
**bodyMapYn** | **string** | 인체도 사용 여부(N: 사용, Y: 미사용) | [optional] [default to undefined]
**logPopupYn** | **string** | 보건이용기록 팝업표시 여부(Y: 표시, N: 미표시) | [optional] [default to undefined]
**entryOffsetMin** | **number** | \&#39;입실시간 - 일시작성 시작 n분전\&#39; 에서 n값 | [optional] [default to undefined]
**exitOffsetMin** | **number** | \&#39;퇴실시간 - 일시작성 시작 n분후\&#39; 에서 n값 | [optional] [default to undefined]
**exitOffsetYn** | **string** | 퇴실시간 - 자동설정 사용 여부(Y: 사용(미체크), N: 미사용(체크)) | [optional] [default to undefined]
**studentRegistSort** | **number** | 학생/여보소 등록 정렬(0: 번호순, 1: 이름순) | [optional] [default to undefined]
**employeeRegistSort** | **number** | 교직원 등록 및 현황 정렬(0: 등록순, 1: 이름순) | [optional] [default to undefined]
**exitTimeYn** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { ProgramSettingModifyReq } from './api';

const instance: ProgramSettingModifyReq = {
    type,
    bodyMapYn,
    logPopupYn,
    entryOffsetMin,
    exitOffsetMin,
    exitOffsetYn,
    studentRegistSort,
    employeeRegistSort,
    exitTimeYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
