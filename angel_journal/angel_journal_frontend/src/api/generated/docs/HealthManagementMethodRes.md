# HealthManagementMethodRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 보건실 이용 확인증 OID (PK) | [optional] [default to undefined]
**diaryLogOid** | **number** | 일지 기록 OID | [optional] [default to undefined]
**grade** | **string** | 학년 | [optional] [default to undefined]
**className** | **string** | 반 | [optional] [default to undefined]
**name** | **string** | 학생 이름 | [optional] [default to undefined]
**symptom** | **string** | 증상 및 보건실 방문 이유 | [optional] [default to undefined]
**treatment** | **string** | 처치 및 처방 | [optional] [default to undefined]
**method** | **string** | 건강관리 방법 | [optional] [default to undefined]
**teacherName** | **string** | 교사 이름 | [optional] [default to undefined]
**registDt** | **string** | 등록 일시 (생성일) | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**signFileOid** | **number** | 서명 파일 pk | [optional] [default to undefined]
**signFileType** | **string** | 서명 파일 유형(SIGN) | [optional] [default to undefined]

## Example

```typescript
import { HealthManagementMethodRes } from './api';

const instance: HealthManagementMethodRes = {
    oid,
    diaryLogOid,
    grade,
    className,
    name,
    symptom,
    treatment,
    method,
    teacherName,
    registDt,
    updateDt,
    signFileOid,
    signFileType,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
