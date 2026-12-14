# SurveyRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 설문서식 oid | [optional] [default to undefined]
**schoolOid** | **number** | 학교 oid | [optional] [default to undefined]
**schoolSub** | **string** | 학교 구분 | [optional] [default to undefined]
**title** | **string** | 설문 제목 (HTML?) | [optional] [default to undefined]
**link** | **string** | 설문 링크 | [optional] [default to undefined]
**content** | **string** | 제목 상세 내용 | [optional] [default to undefined]
**registDt** | **string** | 생성 일시 | [optional] [default to undefined]
**updateDt** | **string** | 수정 일시 | [optional] [default to undefined]
**questionList** | [**Array&lt;SurveyQuestionRes&gt;**](SurveyQuestionRes.md) | 질문 목록 | [optional] [default to undefined]

## Example

```typescript
import { SurveyRes } from './api';

const instance: SurveyRes = {
    oid,
    schoolOid,
    schoolSub,
    title,
    link,
    content,
    registDt,
    updateDt,
    questionList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
