# SurveyStatisticRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**surveyOid** | **number** | 설문 OID | [optional] [default to undefined]
**surveyTitle** | **string** | 설문 제목 | [optional] [default to undefined]
**totalAnswerCount** | **number** | 총 답변 수 | [optional] [default to undefined]
**surveyQuestionList** | [**Array&lt;SurveyQuestionInfo&gt;**](SurveyQuestionInfo.md) | 설문 질문 목록 | [optional] [default to undefined]

## Example

```typescript
import { SurveyStatisticRes } from './api';

const instance: SurveyStatisticRes = {
    surveyOid,
    surveyTitle,
    totalAnswerCount,
    surveyQuestionList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
