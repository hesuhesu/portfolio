# SurveySaveReq


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**oid** | **number** | 설문 서식 oid (null 이면 생성, 아니면 수정) | [optional] [default to undefined]
**schoolOid** | **number** | 학교 oid | [default to undefined]
**schoolSub** | **string** | 학교 구분 | [default to undefined]
**title** | **string** | 설문 제목 (HTML?) | [default to undefined]
**content** | **string** | 제목 상세 내용 | [optional] [default to undefined]
**questionList** | [**Array&lt;SurveyQuestionReq&gt;**](SurveyQuestionReq.md) | 질문 목록 | [optional] [default to undefined]

## Example

```typescript
import { SurveySaveReq } from './api';

const instance: SurveySaveReq = {
    oid,
    schoolOid,
    schoolSub,
    title,
    content,
    questionList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
