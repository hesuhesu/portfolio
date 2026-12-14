package com.healingsam.angeljournal.user.admin.medical.survey.mapper;

import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurveyRes;
import com.healingsam.angeljournal.user.domain.AdminMedicalSurvey;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AdminMedicalSurveyMapper {

    Optional<AdminMedicalSurvey> selectByOid(Integer oid);

    Optional<AdminMedicalSurvey> selectBySchoolOid(Integer schoolOid);

    Optional<AdminMedicalSurvey> selectByOidAndSchoolOid(Integer oid, Integer schoolOid);

    Optional<AdminMedicalSurveyRes> selectDetails(Integer schoolOid);

    Optional<AdminMedicalSurvey> selectDetails2(Integer schoolOid);

    int insertAdminMedicalSurvey2(AdminMedicalSurvey adminMedicalSurvey);

    int updateAdminMedicalSurvey2(AdminMedicalSurvey adminMedicalSurvey);
}
