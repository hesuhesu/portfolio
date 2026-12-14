package com.hanahearing_mobile.ema.repository;

import com.hanahearing_mobile.ema.domain.Ema;
import com.hanahearing_mobile.ema.domain.EmaDailyScheduledSendTime;
import com.hanahearing_mobile.ema.domain.EmaItem;
import com.hanahearing_mobile.ema.domain.EmaQuestion;
import com.hanahearing_mobile.ema.domain.EmaQuestionBranch;
import com.hanahearing_mobile.ema.domain.EmaQuestionBranchItem;
import com.hanahearing_mobile.ema.domain.EmaQuestionItem;
import com.hanahearing_mobile.ema.domain.EmaRound;
import com.hanahearing_mobile.ema.domain.EmaFile;
import com.hanahearing_mobile.ema.dto.EmaFileNamingRow;
import com.hanahearing_mobile.ema.dto.response.EmaCalendarRow;
import com.hanahearing_mobile.ema.dto.response.EmaRoundDetailRow;
import com.hanahearing_mobile.ema.dto.response.EmaSummaryRow;
import com.hanahearing_mobile.ema.mapper.EmaMapper;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

/** EMA 영속성 — Mapper 호출·DB 오류 처리 */
@Repository
@RequiredArgsConstructor
public class EmaRepository {

    private final EmaMapper emaMapper;

    public void insertScheduledSendTimes(List<EmaDailyScheduledSendTime> times) {
        emaMapper.insertScheduledSendTimes(times);
    }

    public List<EmaDailyScheduledSendTime> getTodayScheduledSendTimes() {
        return emaMapper.selectTodayScheduledSendTimes();
    }

    public Ema findEmaByAppCodeAndDate(String appCode, LocalDate emaDate) {
        return emaMapper.findEmaByAppCodeAndDate(appCode, emaDate);
    }

    public Long findAppCodeIdByCode(String appCode) {
        return emaMapper.selectAppCodeIdByCode(appCode);
    }

    public EmaFileNamingRow findFileNamingContextByAppCode(String appCode) {
        return emaMapper.selectFileNamingContextByAppCode(appCode);
    }

    public EmaRound findRoundByEmaIdAndSequence(Long emaId, Integer dailySequence) {
        return emaMapper.findRoundByEmaIdAndSequence(emaId, dailySequence);
    }

    public EmaRound findActiveRoundByEmaIdAndSequence(Long emaId, Integer dailySequence) {
        return emaMapper.findActiveRoundByEmaIdAndSequence(emaId, dailySequence);
    }

    public void insertEma(Ema ema) {
        emaMapper.insertEma(ema);
    }

    public void insertRound(EmaRound round) {
        emaMapper.insertRound(round);
    }

    public void updateRoundStartAt(Long emaRoundId, LocalDateTime startAt) {
        emaMapper.updateRoundStartAt(emaRoundId, startAt);
    }

    // --- 설문 응답 제출 ---

    public void insertEmaItems(List<EmaItem> items) {
        emaMapper.insertEmaItems(items);
    }

    public void updateRoundEndAt(Long emaRoundId, LocalDateTime endAt) {
        emaMapper.updateRoundEndAt(emaRoundId, endAt);
    }

    public void clearRoundEndAt(Long emaRoundId) {
        emaMapper.clearRoundEndAt(emaRoundId);
    }

    public void deleteEmaItemsByRoundId(Long emaRoundId) {
        emaMapper.deleteEmaItemsByRoundId(emaRoundId);
    }

    public void insertEmaComment(Long emaRoundId, String comment) {
        emaMapper.insertEmaComment(emaRoundId, comment);
    }

    public void upsertEmaComment(Long emaRoundId, String comment) {
        emaMapper.upsertEmaComment(emaRoundId, comment);
    }

    public boolean emaCommentExists(Long emaRoundId) {
        return emaMapper.selectEmaCommentCountByRoundId(emaRoundId) > 0;
    }

    public void insertEmaFile(EmaFile emaFile) {
        emaMapper.insertEmaFile(emaFile);
    }

    // --- 설문 질문 전체 조회 ---

    public List<EmaQuestion> findAllQuestions() {
        return emaMapper.selectAllQuestions();
    }

    public List<EmaQuestionItem> findAllQuestionItems() {
        return emaMapper.selectAllQuestionItems();
    }

    public List<EmaQuestionBranch> findAllBranches() {
        return emaMapper.selectAllBranches();
    }

    public List<EmaQuestionBranchItem> findAllBranchItems() {
        return emaMapper.selectAllBranchItems();
    }

    // --- 기록 요약 조회 ---

    public List<EmaSummaryRow> findSummaryItems(String appCode, LocalDate emaDate, Integer dailySequence) {
        return emaMapper.selectSummaryItems(appCode, emaDate, dailySequence);
    }

    public String findCommentByRoundId(Long emaRoundId) {
        return emaMapper.selectCommentByRoundId(emaRoundId);
    }

    public String findCommentRecordUrlByRoundId(Long emaRoundId) {
        return emaMapper.selectCommentRecordUrlByRoundId(emaRoundId);
    }

    // --- 캘린더 월별 조회 ---

    public List<EmaCalendarRow> findCalendarSummary(String appCode, LocalDate startDate, LocalDate endDate) {
        return emaMapper.selectCalendarSummary(appCode, startDate, endDate);
    }

    // --- 캘린더 일별 조회 ---

    public List<EmaDailyScheduledSendTime> findScheduledSendTimesByDate(LocalDate emaDate) {
        return emaMapper.selectScheduledSendTimesByDate(emaDate);
    }

    public List<EmaRound> findRoundsByAppCodeAndDate(String appCode, LocalDate emaDate) {
        return emaMapper.selectRoundsByAppCodeAndDate(appCode, emaDate);
    }

    // --- 차수별 상세 기록 조회 ---

    public List<EmaRoundDetailRow> findRoundDetailItems(String appCode, Long emaRoundId) {
        return emaMapper.selectRoundDetailItems(appCode, emaRoundId);
    }

    // --- FCM 알림 ---

    public List<EmaDailyScheduledSendTime> findUnsentScheduledSendTimes() {
        return emaMapper.selectUnsentScheduledSendTimes();
    }

    public void markNotificationSent(Integer dailySequence, LocalDateTime sendTime) {
        emaMapper.markNotificationSent(dailySequence, sendTime);
    }

    /** 실전(1~4차) 완료 회차 누적 — 마일스톤 보너스·summary 공통 */
    public int countCompletedRoundsByAppCodeId(Long appCodeId) {
        return emaMapper.countCompletedRoundsByAppCodeId(appCodeId);
    }
}
