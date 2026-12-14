package com.healingsam.angeljournal.user.main.service;

import com.healingsam.angeljournal.owner.adminsettings.banner.dto.res.BannerListRes;
import com.healingsam.angeljournal.owner.adminsettings.banner.service.BannerService;
import com.healingsam.angeljournal.user.bang1004.service.Bang1004Service;
import com.healingsam.angeljournal.user.community.dto.res.CommunityPostRes;
import com.healingsam.angeljournal.user.community.enums.CommunityType;
import com.healingsam.angeljournal.user.community.service.CommunityService;
import com.healingsam.angeljournal.user.diary.dto.req.DiaryReq;
import com.healingsam.angeljournal.user.diary.dto.res.DiaryRes;
import com.healingsam.angeljournal.user.diary.mapper.DiaryMapper;
import com.healingsam.angeljournal.user.diary.service.DiaryService;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.diary.dto.req.DailyReportReq;
import com.healingsam.angeljournal.user.main.dto.req.MainReq;
import com.healingsam.angeljournal.user.main.dto.req.MainUserReq;
import com.healingsam.angeljournal.user.diary.dto.res.DailyReportRes;
import com.healingsam.angeljournal.user.main.dto.res.MainRes;
import com.healingsam.angeljournal.user.main.dto.res.MainUserRes;
import com.healingsam.angeljournal.user.main.mapper.MainMapper;
import com.healingsam.angeljournal.user.medical.survey.dto.req.WaitingListReq;
import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyWaitingListRes;
import com.healingsam.angeljournal.user.medical.survey.service.MedicalSurveyService;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import com.healingsam.angeljournal.user.school.service.SchoolService;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyReq;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyRes;
import com.healingsam.angeljournal.user.survey.service.SurveyService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class MainService {

    private final MainMapper mainMapper;
    private final BannerService bannerService;
    private final Bang1004Service bang1004Service;
    private final CommunityService communityService;
    private final MedicalSurveyService medicalSurveyService;
    private final SchoolService schoolService;
    private final DiaryService diaryService;
    private final DiaryMapper diaryMapper;
    private final SurveyService surveyService;

    // 메인페이지 종합 데이터 조회
    public void mainData(MainReq request, MainRes response) {

        log.info("메인페이지 종합 데이터 조회 시작 - schoolOid: {}, date: {}", request.getSchoolOid(),
            request.getDate());

        /**
         * 추후 리팩토링 예정..
         */

        // 메인배너
        BannerListRes mainBanners = bannerService.findAllMainBanners();
        response.setMainBanner(mainBanners);

        // 보건일지 QnA
        List<CommunityPostRes> qnaList = communityService.findCommunityPostTop(4,
            CommunityType.QNA);
        response.setQnaList(qnaList);

        // 진료 대기 목록
        WaitingListReq waitingListReq = WaitingListReq.builder()
            .date(request.getDate()).schoolOid(request.getSchoolOid())
            .state("0").build();
        List<MedicalSurveyWaitingListRes> waitingList = medicalSurveyService.findWaitingList(
            waitingListReq);
        response.setTreatmentWaitingList(waitingList);

        // 학교 정보
        SchoolInfoRes schoolInfo = schoolService.findByOid(request.getSchoolOid());
        response.setSchoolInfo(schoolInfo);

        // 일지 정보
        DiaryRes diaryInfo = diaryService.findDiaryByDate(
            DiaryReq.builder().schoolOid(request.getSchoolOid())
                .schoolSub(request.getSchoolSub().name()).date(request.getDate()).build());
        response.setDiaryInfo(diaryInfo);

        // 일일 집계
        List<DailyReportRes> dailyReport = findDailyReport(
            DailyReportReq.builder().schoolOid(request.getSchoolOid())
                .diaryOid(request.getDiaryOid()).date(request.getDate()).build());
        response.setDailyReport(dailyReport);

        // 공지사항
        List<CommunityPostRes> noticeList = communityService.findCommunityPostTop(4,
            CommunityType.NOTICE);
        response.setNoticeList(noticeList);

        // 질문서식
        List<SurveyRes> surveyList = surveyService.findSurveyList(
            SurveyReq.builder().schoolOid(request.getSchoolOid()).schoolSub(request.getSchoolSub())
                .size(4)
                .build());
        response.setSurveyList(surveyList);
    }

    // 메인페이지 유저 검색 조회
    public List<MainUserRes> selectUserInMain(MainUserReq request) {

        return mainMapper.selectUserInMain(request.getName(),
            request.getSchoolOid(), request.getYear(),
            request.getSchoolSub().name());
    }

    // 메인페이지 증상계통별 일일 집계
    public List<DailyReportRes> findDailyReport(DailyReportReq request) {

        log.info("일지 정보 조회 - oid: {}, 학교 oid: {}", request.getDiaryOid(), request.getSchoolOid());

        // 일지 정보 유효성 확인
        diaryMapper.selectByOidAndSchoolOidAndDate(request.getDiaryOid(), request.getSchoolOid(),
                request.getDate())
            .orElseThrow(() -> new CommonException(
                ExceptionCode.DIARY_NOT_FOUND));

        return diaryMapper.selectDailyReport(request);
    }
}
