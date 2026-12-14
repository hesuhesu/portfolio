# SurveyQuestionInfo

설문 질문 목록

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**surveyQuestionOid** | **number** | 질문 OID | [optional] [default to undefined]
**surveyQuestionContent** | **string** | 질문 내용 | [optional] [default to undefined]
**surveyQuestionType** | **number** | 질문 유형 (0: 객관식, 1: 주관식) | [optional] [default to undefined]
**surveyAnswerList** | [**Array&lt;SurveyAnswerInfo&gt;**](SurveyAnswerInfo.md) | 답변 정보 | [optional] [default to undefined]

## Example

```typescript
import { SurveyQuestionInfo } from './api';

const instance: SurveyQuestionInfo = {
    surveyQuestionOid,
    surveyQuestionContent,
    surveyQuestionType,
    surveyAnswerList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
