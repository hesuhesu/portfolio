# MainRes


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mainBanner** | [**BannerListRes**](BannerListRes.md) |  | [optional] [default to undefined]
**dugQnaList** | [**Array&lt;DrugQnaSummaryListRes&gt;**](DrugQnaSummaryListRes.md) | 상단 의약품 QnA 목록 | [optional] [default to undefined]
**planFormList** | [**Array&lt;PlanFormSummaryListRes&gt;**](PlanFormSummaryListRes.md) | 상단 계획서식 목록 | [optional] [default to undefined]
**qnaList** | [**Array&lt;CommunityPostRes&gt;**](CommunityPostRes.md) | 상단 보건일지 QnA 목록 | [optional] [default to undefined]
**treatmentWaitingList** | [**Array&lt;MedicalSurveyWaitingListRes&gt;**](MedicalSurveyWaitingListRes.md) | 진료 대기자 목록 | [optional] [default to undefined]
**schoolInfo** | [**SchoolInfoRes**](SchoolInfoRes.md) |  | [optional] [default to undefined]
**diaryInfo** | [**DiaryRes**](DiaryRes.md) |  | [optional] [default to undefined]
**dailyReport** | [**Array&lt;DailyReportRes&gt;**](DailyReportRes.md) | 일일 집계 | [optional] [default to undefined]
**noticeList** | [**Array&lt;CommunityPostRes&gt;**](CommunityPostRes.md) | 공지사항 목록 | [optional] [default to undefined]
**surveyList** | [**Array&lt;SurveyRes&gt;**](SurveyRes.md) | 설문서식 목록 | [optional] [default to undefined]

## Example

```typescript
import { MainRes } from './api';

const instance: MainRes = {
    mainBanner,
    dugQnaList,
    planFormList,
    qnaList,
    treatmentWaitingList,
    schoolInfo,
    diaryInfo,
    dailyReport,
    noticeList,
    surveyList,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
