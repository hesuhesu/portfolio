package com.healingsam.angeljournal.user.main.dto.res;

import com.healingsam.angeljournal.owner.adminsettings.banner.dto.res.BannerListRes;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugQnaSummaryListRes;
import com.healingsam.angeljournal.user.bang1004.dto.res.PlanFormSummaryListRes;
import com.healingsam.angeljournal.user.community.dto.res.CommunityPostRes;
import com.healingsam.angeljournal.user.diary.dto.res.DailyReportRes;
import com.healingsam.angeljournal.user.diary.dto.res.DiaryRes;
import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyWaitingListRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MainRes {

    @Schema(description = "메인 배너 정보")
    private BannerListRes mainBanner;

    @Schema(description = "상단 의약품 QnA 목록")
    private List<DrugQnaSummaryListRes> dugQnaList;

    @Schema(description = "상단 계획서식 목록")
    private List<PlanFormSummaryListRes> planFormList;

    @Schema(description = "상단 보건일지 QnA 목록")
    private List<CommunityPostRes> qnaList;

    @Schema(description = "진료 대기자 목록")
    private List<MedicalSurveyWaitingListRes> treatmentWaitingList;

    @Schema(description = "학교 정보")
    private SchoolInfoRes schoolInfo;

    @Schema(description = "일지 정보")
    private DiaryRes diaryInfo;

    @Schema(description = "일일 집계")
    private List<DailyReportRes> dailyReport;

    @Schema(description = "공지사항 목록")
    private List<CommunityPostRes> noticeList;

    @Schema(description = "설문서식 목록")
    private List<SurveyRes> surveyList;
}
