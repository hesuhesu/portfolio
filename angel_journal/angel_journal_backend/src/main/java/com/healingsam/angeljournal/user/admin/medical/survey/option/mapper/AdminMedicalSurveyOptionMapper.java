package com.healingsam.angeljournal.user.admin.medical.survey.option.mapper;

import com.healingsam.angeljournal.user.domain.AdminMedicalSurveyOption;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface AdminMedicalSurveyOptionMapper {

    int insertAll(List<AdminMedicalSurveyOption> options);

    int deleteAllByAdminMedicalSurveyOid(Integer adminMedicalSurveyOid);
}
