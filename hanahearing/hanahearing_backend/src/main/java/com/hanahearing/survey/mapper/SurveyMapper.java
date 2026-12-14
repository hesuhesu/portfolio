package com.hanahearing.survey.mapper;

import com.hanahearing.domain.Survey;
import com.hanahearing.domain.SurveyAnswer;
import com.hanahearing.domain.SurveyOption;
import com.hanahearing.domain.SurveyQuestion;
import com.hanahearing.survey.SurveyAnswerRaw;
import com.hanahearing.survey.dto.SurveyListReq;
import com.hanahearing.survey.dto.SurveyInfoRes;
import com.hanahearing.survey.dto.SurveyFranchiseParticipationData;
import com.hanahearing.survey.dto.SurveyOptionRespondentData;
import com.hanahearing.survey.dto.SurveyParticipantData;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface SurveyMapper {



// select

	// 설문 조회 (질문 포함)
	Survey selectSurveyWithQuestions(int surveyId);


	//	설문 질문 옵션 조회
	List<SurveyOption> selectOptionsBySurveyId(int surveyId);

	//	설문만 조회
	Survey selectSurveyById(int surveyId);

	/**
	 * 종료일이 지났고 아직 완료(2)가 아닌 설문 ID 목록 조회
	 */
	List<Integer> selectSurveyIdsExpiredAndNotCompleted(@Param("today") LocalDate today);


	//	설문에 속한 질문들 조회
	List<SurveyQuestion> selectQuestionsBySurveyId(int surveyId);

//	유저 설문 답변 조회
	List<SurveyAnswer> selectAnswersBySurveyAndUser(int surveyId, int userId);


// 설문 검색
	List<SurveyInfoRes> getSurveyList(SurveyListReq req);

	int getSurveyListCount(SurveyListReq req);

//	설문 통계
	List<SurveyAnswerRaw> getAnswersBySurveyId(int surveyId);

	int getSurveyStatus(int surveyId);

//	설문 가맹점 참여 현황
	/**
	 * 설문에 참여한 가맹점 목록 조회 (첫 참여자 정보 포함)
	 */
	List<SurveyFranchiseParticipationData> findParticipatedFranchiseListBySurveyId(
	    @Param("surveyId") int surveyId);

	/**
	 * 설문에 미참여한 가맹점 목록 조회
	 */
	List<SurveyFranchiseParticipationData> findUnparticipatedFranchiseListBySurveyId(
	    @Param("surveyId") int surveyId);

	/**
	 * 설문의 전체 참여자 조회 (모달용)
	 */
	List<SurveyParticipantData> findAllParticipantsBySurveyId(
	    @Param("surveyId") int surveyId);

	/** 객관식 등 특정 선택지를 선택한 응답자 (센터·사용자), 상한 LIMIT은 XML에서 고정 */
	List<SurveyOptionRespondentData> findSurveyOptionRespondents(
	    @Param("surveyId") int surveyId,
	    @Param("surveyQuestionId") int surveyQuestionId,
	    @Param("surveyOptionId") int surveyOptionId);


	// 설문 응답 존재 여부
	boolean existsSurveyAnswer(int surveyId);




//	insert

	void insertSurvey(Survey survey);

	void insertSurveyQuestion(SurveyQuestion surveyQuestion);

	void insertSurveyOption(SurveyOption surveyOption);

	void insertSurveyAnswer(SurveyAnswer surveyAnswer);

//	update

	void updateSurvey(Survey survey);

	void updateSurveyQuestion(SurveyQuestion surveyQuestion);

	void updateSurveyStatus(int surveyId, int status);



//	delete
		void deleteSurveyQuestion(int surveyQuestionId);

		void deleteOptionsByQuestionId(int surveyQuestionId);

		void deleteAnswersBySurveyAndUser(int surveyId, int userId);


}
