package com.healingsam.angeljournal.user.survey.mapper;

import com.healingsam.angeljournal.user.domain.Survey;
import com.healingsam.angeljournal.user.domain.SurveyAnswer;
import com.healingsam.angeljournal.user.domain.SurveyQuestion;
import com.healingsam.angeljournal.user.domain.SurveyQuestionOption;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyAnswerReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyQuestionReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyReq;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyStatisticRes;
import java.util.List;
import java.util.Optional;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SurveyMapper {

    Optional<Survey> selectByOidAndSchool(int oid, int schoolOid);

    Optional<Survey> selectByOid(int oid);

    Optional<SurveyRes> selectSurveyByOid(int oid);

    List<SurveyRes> selectSurveyList(SurveyReq request);

    List<SurveyRes> selectByLink(String link);

    List<SurveyStatisticRes> selectStatistic(int oid);

    int insertSurvey(Survey survey);

    int insertSurveyQuestion(SurveyQuestion surveyQuestion);

    int insertSurveyQuestionOption(List<SurveyQuestionOption> list);

    int insertSurveyAnswer(SurveyAnswer surveyAnswer);

    int updateSurvey(Survey survey);

    int updateLink(int oid, int schoolOid, String link);

    int deleteByOid(int oid, int schoolOid);

    int deleteQuestionBySurveyOid(int surveyOid);

    Boolean hasAnswer(int surveyOid);
}
