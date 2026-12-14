package com.hanahearing_mobile.ema.mapper;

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
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** EMA MyBatis Mapper */
@Mapper
public interface EmaMapper {

    void insertScheduledSendTimes(List<EmaDailyScheduledSendTime> times);

    List<EmaDailyScheduledSendTime> selectTodayScheduledSendTimes();

    Ema findEmaByAppCodeAndDate(String appCode, LocalDate emaDate);

    Long selectAppCodeIdByCode(String appCode);

    EmaFileNamingRow selectFileNamingContextByAppCode(String appCode);

    EmaRound findRoundByEmaIdAndSequence(Long emaId, Integer dailySequence);

    EmaRound findActiveRoundByEmaIdAndSequence(Long emaId, Integer dailySequence);

    void insertEma(Ema ema);

    void insertRound(EmaRound round);

    void updateRoundStartAt(Long emaRoundId, LocalDateTime startAt);

    // --- 설문 응답 제출 ---

    void insertEmaItems(List<EmaItem> items);

    void updateRoundEndAt(Long emaRoundId, LocalDateTime endAt);

    void clearRoundEndAt(Long emaRoundId);

    void deleteEmaItemsByRoundId(Long emaRoundId);

    void insertEmaComment(Long emaRoundId, String comment);

    void upsertEmaComment(Long emaRoundId, String comment);

    int selectEmaCommentCountByRoundId(Long emaRoundId);

    void insertEmaFile(EmaFile emaFile);

    // --- 설문 질문 전체 조회 ---

    List<EmaQuestion> selectAllQuestions();

    List<EmaQuestionItem> selectAllQuestionItems();

    List<EmaQuestionBranch> selectAllBranches();

    List<EmaQuestionBranchItem> selectAllBranchItems();

    // --- 기록 요약 조회 ---

    List<EmaSummaryRow> selectSummaryItems(String appCode, LocalDate emaDate, Integer dailySequence);

    String selectCommentByRoundId(Long emaRoundId);

    String selectCommentRecordUrlByRoundId(Long emaRoundId);

    // --- 캘린더 월별 조회 ---

    List<EmaCalendarRow> selectCalendarSummary(String appCode, LocalDate startDate, LocalDate endDate);

    // --- 캘린더 일별 조회 ---

    List<EmaDailyScheduledSendTime> selectScheduledSendTimesByDate(LocalDate emaDate);

    List<EmaRound> selectRoundsByAppCodeAndDate(String appCode, LocalDate emaDate);

    // --- 차수별 상세 기록 조회 ---

    List<EmaRoundDetailRow> selectRoundDetailItems(String appCode, Long emaRoundId);

    // --- FCM 알림 ---

    List<EmaDailyScheduledSendTime> selectUnsentScheduledSendTimes();

    int markNotificationSent(@Param("dailySequence") Integer dailySequence, @Param("sendTime") LocalDateTime sendTime);

    int countCompletedRoundsByAppCodeId(@Param("appCodeId") Long appCodeId);
}
