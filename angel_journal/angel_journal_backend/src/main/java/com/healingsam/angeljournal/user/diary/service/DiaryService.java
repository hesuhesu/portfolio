package com.healingsam.angeljournal.user.diary.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.diary.dto.req.BannerContentModifyReq;
import com.healingsam.angeljournal.user.diary.dto.req.DailyReportReq;
import com.healingsam.angeljournal.user.diary.dto.req.DiaryReq;
import com.healingsam.angeljournal.user.diary.dto.req.DiarySaveReq;
import com.healingsam.angeljournal.user.diary.dto.res.DailyReportRes;
import com.healingsam.angeljournal.user.diary.dto.res.DiaryLogRes;
import com.healingsam.angeljournal.user.diary.dto.res.DiaryRes;
import com.healingsam.angeljournal.user.diary.dto.res.DiarySaveRes;
import com.healingsam.angeljournal.user.diary.enums.BannerType;
import com.healingsam.angeljournal.user.diary.mapper.DiaryMapper;
import com.healingsam.angeljournal.user.domain.Diary;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class DiaryService {

    private final DiaryMapper diaryMapper;
    private final AuthUtils authUtils;

    // 특정 날짜 일지 조회 (없으면 자동 생성)
    @Transactional
    public DiaryRes findDiaryByDate(DiaryReq request) {

        Diary diary = diaryMapper.selectByDate(request)
            .orElse(null);

        AuthenticationObject ao = authUtils.getPrincipal();

        if (diary != null) {
            return DiaryRes.builder().diaryOid(diary.getOid())
                .memberOid(diary.getMemberOid())
                .date(diary.getDdate()).memo1(diary.getMemo1())
                .memo2(diary.getMemo2())
                .memo3(diary.getMemo3()).memo4(diary.getMemo4())
                .schoolOid(diary.getSchoolOid()).schoolSub(diary.getSchoolSub())
                .memo1Name(diary.getMemo1Name()).memo2Name(diary.getMemo2Name())
                .memo3Name(diary.getMemo3Name()).memo4Name(diary.getMemo4Name()).build();
        }

        DiarySaveRes diarySaveRes = saveDiary(
            DiarySaveReq.builder().schoolOid(request.getSchoolOid())
                .memberOid(ao.getMember().getOid()).date(request.getDate())
                .schoolSub(request.getSchoolSub()).build());

        return DiaryRes.builder().diaryOid(diarySaveRes.getDiaryOid())
            .memberOid(diarySaveRes.getMemberOid())
            .date(diarySaveRes.getDate()).memo1(diarySaveRes.getMemo1())
            .memo2(diarySaveRes.getMemo2())
            .memo3(diarySaveRes.getMemo3()).memo4(diarySaveRes.getMemo4())
            .schoolOid(diarySaveRes.getSchoolOid()).schoolSub(diarySaveRes.getSchoolSub())
            .memo1Name(diarySaveRes.getMemo1Name()).memo2Name(diarySaveRes.getMemo2Name())
            .memo3Name(diarySaveRes.getMemo3Name()).memo4Name(diarySaveRes.getMemo4Name()).build();
    }

    // 일지 등록
    @Transactional
    public DiarySaveRes saveDiary(DiarySaveReq request) {

        log.info("일지 생성 시작 - schoolOid: {}, schoolSub: {}, date: {}", request.getSchoolOid(),
            request.getSchoolSub(), request.getDate());

        if (diaryMapper.selectByDate(
            DiaryReq.builder().schoolOid(request.getSchoolOid()).date(request.getDate())
                .schoolSub(request.getSchoolSub()).build()).isPresent()) {
            throw new CommonException(ExceptionCode.DIARY_EXISTS);
        }

        Diary entity = Diary.builder()
            .memberOid(request.getMemberOid())
            .schoolOid(request.getSchoolOid())
            .schoolSub(request.getSchoolSub())
            .weather(request.getWeather()).ddate(request.getDate()).build();

        int result = diaryMapper.insertDiary(entity);
        if (result != 1) {
            throw new CommonException(ExceptionCode.DIARY_FAILED_INSERT);
        }

        Diary diary = diaryMapper.selectByDate(
                DiaryReq.builder().schoolOid(request.getSchoolOid()).date(request.getDate())
                    .schoolSub(request.getSchoolSub()).build())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

        return DiarySaveRes.builder().diaryOid(diary.getOid())
            .date(diary.getDdate())
            .memberOid(diary.getMemberOid()).schoolOid(diary.getSchoolOid())
            .schoolSub(diary.getSchoolSub()).memo1(diary.getMemo1())
            .memo2(diary.getMemo2()).memo3(diary.getMemo3()).memo4(diary.getMemo4())
            .memo1Name(diary.getMemo1Name()).memo2Name(diary.getMemo2Name())
            .memo3Name(diary.getMemo3Name()).memo4Name(diary.getMemo4Name()).build();
    }

    // 메인 배너 내용 수정
    public void modifyBannerContent(BannerContentModifyReq request) {

        request.setContent(StringProcessingUtils.getNullableValue(request.getContent()));

        log.info("메인 배너 내용 수정 - 학교 oid: {}, 학교 구분: {}, 새 내용: {}", request.getSchoolOid(),
            request.getSchoolSub().name(), request.getContent());

        // 일지 조회
        Diary diary = diaryMapper.selectBySchoolAndDate(request.getSchoolOid(),
                request.getSchoolSub().name(),
                request.getDate())
            .orElseThrow(() -> new CommonException(ExceptionCode.DIARY_NOT_FOUND));

        request.setDiaryOid(diary.getOid());

        if (request.getType() == BannerType.A
            || request.getType() == BannerType.B) {
            diaryMapper.updateBannerContent(request);
        } else {
            diaryMapper.updateBannerName(request);
        }
    }

    // 증상계통별 일일 집계
    public List<DailyReportRes> findDailyReport(DailyReportReq request) {

        log.info("일지 정보 조회 - oid: {}, 학교 oid: {}", request.getDiaryOid(), request.getSchoolOid());

        // 일지 정보 유효성 확인
        diaryMapper.selectByOidAndSchoolOidAndDate(request.getDiaryOid(), request.getSchoolOid(),
                request.getDate())
            .orElseThrow(() -> new CommonException(
                ExceptionCode.DIARY_NOT_FOUND));

        return diaryMapper.selectDailyReport(request);
    }

    // 메인 처치 기록 조회
    public List<DiaryLogRes> getDiaryLogList(Integer diaryOid, String orderby) {
        return diaryMapper.selectDiaryLogList(diaryOid, orderby);
    }
}
