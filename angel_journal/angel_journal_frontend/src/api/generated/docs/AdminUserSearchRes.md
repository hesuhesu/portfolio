# AdminUserSearchRes

회원 검색 결과

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**memberOid** | **number** | 회원 OID | [optional] [default to undefined]
**memberId** | **string** | 아이디 | [optional] [default to undefined]
**memberName** | **string** | 이름 | [optional] [default to undefined]
**schoolName** | **string** | 학교명 | [optional] [default to undefined]
**businessNum** | **string** | 사업자번호 | [optional] [default to undefined]
**region01** | **string** | 지역 (시/도) | [optional] [default to undefined]
**level** | **number** | 천사방 레벨 | [optional] [default to undefined]
**tel** | **string** | 핸드폰 | [optional] [default to undefined]
**loginCnt** | **number** | 로그인 횟수 | [optional] [default to undefined]
**registDt** | **string** | 사용자 등록일 (YYYYMMDD) | [optional] [default to undefined]
**loginStatus** | **string** | 접속상태 (접속중 또는 최종접속일 YYYYMMDD) | [optional] [default to undefined]
**dbsts** | **string** | 사용여부 (A&#x3D;사용중, D&#x3D;사용해제) | [optional] [default to undefined]
**adminMemo** | **string** | 관리자메모 | [optional] [default to undefined]
**email** | **string** | 이메일 | [optional] [default to undefined]
**adminYn** | **string** | 권한 (대표 학교 기준, 관리자 여부) | [optional] [default to undefined]
**schoolList** | [**Array&lt;AdminUserSchoolRes&gt;**](AdminUserSchoolRes.md) | 소속 학교 목록 (승인된 학교만) | [optional] [default to undefined]
**bang1004MemberOid** | **number** | 천사방 PK | [optional] [default to undefined]
**menuInfo** | [**MenuInfoRes**](MenuInfoRes.md) |  | [optional] [default to undefined]

## Example

```typescript
import { AdminUserSearchRes } from './api';

const instance: AdminUserSearchRes = {
    memberOid,
    memberId,
    memberName,
    schoolName,
    businessNum,
    region01,
    level,
    tel,
    loginCnt,
    registDt,
    loginStatus,
    dbsts,
    adminMemo,
    email,
    adminYn,
    schoolList,
    bang1004MemberOid,
    menuInfo,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
