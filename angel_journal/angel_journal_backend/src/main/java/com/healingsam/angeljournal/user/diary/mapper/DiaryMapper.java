package com.healingsam.angeljournal.user.diary.mapper;

import com.healingsam.angeljournal.user.diary.dto.req.DiaryLogReq;
import com.healingsam.angeljournal.user.diary.dto.req.DiaryReq;
import com.healingsam.angeljournal.user.diary.dto.req.BannerContentModifyReq;
import com.healingsam.angeljournal.user.diary.dto.res.DiaryLogRes;
import com.healingsam.angeljournal.user.domain.Diary;
import com.healingsam.angeljournal.user.diary.dto.req.DailyReportReq;
import com.healingsam.angeljournal.user.diary.dto.res.DailyReportRes;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DiaryMapper {

    Optional<Diary> selectByOid(Integer oid);

    Optional<Diary> selectByDate(DiaryReq diaryReq);

    List<Diary> selectListBySchool(int schoolOid, String date);

    Optional<Diary> selectBySchoolAndDate(int schoolOid, String schoolSub, String date);

    Optional<Diary> selectByOidAndSchoolOidAndDate(Integer diaryOid, Integer schoolOid,
        String date);

    List<DailyReportRes> selectDailyReport(@Param("data") DailyReportReq request);

    List<DiaryLogRes> selectMainTreatmentList(DiaryLogReq request);

    List<DiaryLogRes> selectDiaryLogList(Integer diaryOid, String orderby);

    List<Diary> selectListByDate(List<String> list, int schoolOid,
        SchoolSubType schoolSub);

    int insertDiary(Diary diary);

    int updateBannerContent(BannerContentModifyReq request);
    
    int updateBannerName(BannerContentModifyReq request);
}
