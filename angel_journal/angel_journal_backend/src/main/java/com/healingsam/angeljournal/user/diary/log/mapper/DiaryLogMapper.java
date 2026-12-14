package com.healingsam.angeljournal.user.diary.log.mapper;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogStatisticReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryStatusListReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.MainDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.SaveDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.TreatmentHistoryReq;
import com.healingsam.angeljournal.user.diary.log.dto.res.CountRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogStatisticRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogSummaryRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryStatusListRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.MainDiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.TreatmentHistoryRes;
import com.healingsam.angeljournal.user.diary.log.enums.RunHistoryType;
import com.healingsam.angeljournal.user.diary.log.file.dto.res.DiaryLogFileRes;
import com.healingsam.angeljournal.user.domain.Diary;
import com.healingsam.angeljournal.user.domain.DiaryLog;
import com.healingsam.angeljournal.user.domain.DiaryLogFile;
import com.healingsam.angeljournal.user.domain.Student;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DiaryLogMapper {

    /** 보건이용기록(교직원): 페이징된 OID 한 번에 조회 + order_no + 상세 (JDBC 1회) */
    List<DiaryLogSummaryRes> selectWorkerTreatmentHistory(@Param("workerOid") int workerOid,
        @Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate,
        @Param("page") PaginationReq pageRequest);

    /** 보건이용기록(학생) */
    List<DiaryLogSummaryRes> selectStudentTreatmentHistory(@Param("student") Student student,
        @Param("request") TreatmentHistoryReq request,
        @Param("page") PaginationReq pageRequest);

    /** 보건이용기록(외부학생/기타외부인) */
    List<DiaryLogSummaryRes> selectExternalTreatmentHistory(
        @Param("externalPersonOid") int externalPersonOid,
        @Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate,
        @Param("page") PaginationReq pageRequest);

    List<DiaryStatusListRes> selectDiaryStatusList(DiaryStatusListReq diaryStatusListReq);

    List<DiaryLogFileRes> selectDiaryLogFileByDiaryLogOid(int diaryLogOid);

    Optional<DiaryLog> selectByOid(int oid);

    Optional<DiaryLogRes> selectByOid2(int oid);

    Optional<DiaryLog> selectByOidAndSchoolOid(int oid, int schoolOid);

    List<MainDiaryLogRes> selectMainDiaryLogList(MainDiaryLogReq mainDiaryLogReq);

    List<MainDiaryLogRes> selectMainDiaryLogListOnly(MainDiaryLogReq mainDiaryLogReq);

    List<MainDiaryLogRes> selectMainDiaryLogByDiaryList(MainDiaryLogReq mainDiaryLogReq);

    List<DiaryLogRes> selectByDate(int schoolOid, String date);

    List<CountRes> selectCount(int schoolOid, String schoolSub, String startDate, String endDate,
        boolean hasWorker);

    List<CountRes> selectStatisticByDateRange(int schoolOid, String schoolSub, String startDate,
        String endDate,
        boolean hasWorker);

    DiaryLogStatisticRes selectDayCount(DiaryLogStatisticReq diaryLogStatisticReq);

    DiaryLogStatisticRes selectMonthCount(DiaryLogStatisticReq diaryLogStatisticReq);

    DiaryLogStatisticRes selectYearCount(DiaryLogStatisticReq diaryLogStatisticReq);

    Integer selectHistoryOrderNo(int diaryOid, int diaryLogOid);

    String findClosedYearIfExists(Integer diaryOid);

    void insertDiaryLog(SaveDiaryLogReq req);

    int insertDiaryLog2(DiaryLog diaryLog);

    void updateDiaryLog(SaveDiaryLogReq req);

    void updateDiaryLog2(int diaryLogOid, String column, Object data);

    int updateStateAsDelete(int oid);

    int updateStateAsActive(int oid);

    int updateMyTreatmentStatus(int diaryLogOid, int memberOid);

    int updateTime(int oid, String lTime, String exitTime);

    Integer selectDiaryOidByOid(int oid);

    Integer selectSchoolOidByOid(int oid);
}
