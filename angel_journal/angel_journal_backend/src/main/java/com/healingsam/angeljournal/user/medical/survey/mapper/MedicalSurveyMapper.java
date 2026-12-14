package com.healingsam.angeljournal.user.medical.survey.mapper;

import com.healingsam.angeljournal.user.domain.MedicalSurvey;
import com.healingsam.angeljournal.user.medical.survey.dto.req.WaitingListReq;
import com.healingsam.angeljournal.user.medical.survey.dto.res.MedicalSurveyWaitingListRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MedicalSurveyMapper {

    Optional<MedicalSurvey> selectByOid(Integer id);

    List<Integer> selectSchoolOidListByOid(List<Integer> oid);

    List<MedicalSurveyWaitingListRes> selectWaitingList(WaitingListReq request);

    int insertMedicalSurvey(MedicalSurvey medicalSurvey);

    void updateWaitingStatus(int oid, int state);

    int updateDiaryLogInfo(int oid, int diaryLogOid);

    /**
     * 문진표 OID 로 소속 학교 OID 조회(환자가 학생 또는 교직원).
     */
    Integer selectSchoolOidByMedicalSurveyOid(int medicalSurveyOid);
}
