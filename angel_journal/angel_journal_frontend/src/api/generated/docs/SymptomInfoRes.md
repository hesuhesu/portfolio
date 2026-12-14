# SymptomInfoRes

증상 정보

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**symptomCommcodeOid** | **number** | 증상 commcode oid | [optional] [default to undefined]
**symptomLogOid** | **number** | 증상 기록 oid | [optional] [default to undefined]
**code** | **string** | 증상 계통 코드 | [optional] [default to undefined]
**name** | **string** | 증상 이름 | [optional] [default to undefined]
**symptomOid** | **number** | 기본 증상 oid | [optional] [default to undefined]
**symptomBaseOid** | **number** | 학교별 증상 oid | [optional] [default to undefined]
**symptomHandwritingYn** | **string** | 수기 입력 여부(Y/N) | [optional] [default to undefined]

## Example

```typescript
import { SymptomInfoRes } from './api';

const instance: SymptomInfoRes = {
    symptomCommcodeOid,
    symptomLogOid,
    code,
    name,
    symptomOid,
    symptomBaseOid,
    symptomHandwritingYn,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
