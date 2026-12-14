package com.healingsam.angeljournal.user.survey.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.NumberUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.domain.Survey;
import com.healingsam.angeljournal.user.domain.SurveyAnswer;
import com.healingsam.angeljournal.user.domain.SurveyQuestion;
import com.healingsam.angeljournal.user.domain.SurveyQuestionOption;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyAnswerReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyAnswerReq.AnswerInfo;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyLinkModifyReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyQuestionOptionReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyQuestionReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveyReq;
import com.healingsam.angeljournal.user.survey.dto.req.SurveySaveReq;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyQuestionOptionRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyQuestionRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveySaveRes;
import com.healingsam.angeljournal.user.survey.dto.res.SurveyStatisticRes;
import com.healingsam.angeljournal.user.survey.mapper.SurveyMapper;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class SurveyService {

    private final SurveyMapper surveyMapper;
    private final SchoolMapper schoolMapper;
    private final AuthUtils authUtils;

    // oid로 설문서식 조회
    public SurveyRes findSurvey(int oid) {

        SurveyRes surveyRes = surveyMapper.selectSurveyByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SURVEY_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(surveyRes.getSchoolOid());

        return surveyRes;
    }

    // 학교 정보로 설문서식 목록 조회
    public List<SurveyRes> findSurveyList(SurveyReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        return surveyMapper.selectSurveyList(request);
    }

    // 통계 조회
    public List<SurveyStatisticRes> findStatistic(int oid) {

        Survey survey = surveyMapper.selectByOid(oid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SURVEY_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(survey.getSchoolOid());

        return surveyMapper.selectStatistic(oid);
    }

    // 응답
    @Transactional
    public void answerSurvey(SurveyAnswerReq request) {

        SurveyRes survey = surveyMapper.selectSurveyByOid(request.getSurveyOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SURVEY_NOT_FOUND));

        List<SurveyQuestionRes> questionList = survey.getQuestionList();

        for (AnswerInfo answer : request.getAnswerList()) {
            if ((answer.getSurveyAnswer() == null || answer.getSurveyAnswer().isEmpty())
                && answer.getSurveyQuestionOptionOid() == null) {
                throw new CommonException("답변을 선택 또는 작성 해주세요.", HttpStatus.BAD_REQUEST);
            }

            List<SurveyQuestionRes> foundQuestionList = questionList.stream()
                .filter(e -> Objects.equals(e.getOid(), answer.getSurveyQuestionOid())).toList();

            // 실제로 있는 질문인지 체크
            if (foundQuestionList.size() != 1) {
                log.error("존재하지 않는 설문 질문 - question oid: {}", answer.getSurveyQuestionOid());
                throw new CommonException("존재하지 않는 질문입니다.", HttpStatus.BAD_REQUEST);
            }

            List<SurveyQuestionOptionRes> optionList = foundQuestionList.getFirst().getOptionList();

            SurveyAnswer surveyAnswer = SurveyAnswer.builder()
                .surveyQuestionOid(answer.getSurveyQuestionOid()).build();

            // 객관식 답변
            if (answer.getSurveyQuestionOptionOid() != null) {
                if (optionList.stream()
                    .filter(e -> Objects.equals(e.getOid(), answer.getSurveyQuestionOptionOid()))
                    .toList().isEmpty()) {
                    log.error("존재하지 않는 질문 옵션 - option oid: {}",
                        answer.getSurveyQuestionOptionOid());
                    throw new CommonException("존재하지 않는 옵션입니다.", HttpStatus.BAD_REQUEST);
                }

                surveyAnswer.setSurveyQuestionOptionOid(answer.getSurveyQuestionOptionOid());
            } else {
                // 주관식 답변
                surveyAnswer.setAnswerContent(answer.getSurveyAnswer());
            }

            int result = surveyMapper.insertSurveyAnswer(surveyAnswer);

            if (result != 1) {
                log.error("답변 생성 에러 - question oid: {}, 선택 옵션 oid: {}, 객관식 답변: {}",
                    answer.getSurveyQuestionOid(), answer.getSurveyQuestionOptionOid(),
                    answer.getSurveyAnswer());
                throw new CommonException(ExceptionCode.SURVEY_ANSWER_INSERT_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }

            // 모든 질문에 답변했는지 확인을 위한 삭제 처리
            questionList.remove(foundQuestionList.getFirst());
        }

        if (!questionList.isEmpty()) {
            throw new CommonException("모든 질문에 답변을 해주세요.", HttpStatus.BAD_REQUEST);
        }
    }

    // 설문 생성
    @Transactional
    public SurveySaveRes addSurvey(SurveySaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        log.info("설문 서식 생성/수정 시작 - 학교 oid: {}, 학교 구분(sub): {}", request.getSchoolOid(),
            request.getSchoolSub().name());

        SurveyRes foundSurvey = null;
        if (request.getOid() != null) {
            // 응답이 존재한다면
            if (surveyMapper.hasAnswer(request.getOid())) {
                throw new CommonException(ExceptionCode.SURVEY_ANSWER_EXISTS);
            }

            foundSurvey = surveyMapper.selectSurveyByOid(request.getOid())
                .orElseThrow(() -> new CommonException(ExceptionCode.SURVEY_NOT_FOUND));
        }

        SurveySaveRes response = SurveySaveRes.builder().build();

        School school = schoolMapper.selectByOid(request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 학교에 해당 학교 구분 값이 있는지 확인
        if (!StringProcessingUtils.containsValue(school.getSchoolSub(),
            request.getSchoolSub().name(), ",") && !StringProcessingUtils.containsValue(
            school.getType(),
            request.getSchoolSub().name(), ",")) {
            throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONTAINS);
        }

        log.info("설문 서식 저장 - 학교 oid: {}, 학교 구분(sub): {}", request.getSchoolOid(),
            request.getSchoolSub().name());

        Survey survey = Survey.builder().schoolOid(request.getSchoolOid())
            .schoolSub(request.getSchoolSub())
            .title(request.getTitle())
            .link(foundSurvey == null ? UUID.randomUUID().toString() : foundSurvey.getLink())
            .content(request.getContent()).build();

        // 수정의 경우 기존 oid 세팅
        if (foundSurvey != null) {
            survey.setOid(foundSurvey.getOid());
        }

        int result;

        if (foundSurvey == null) {
            result = surveyMapper.insertSurvey(survey);
        } else {
            result = surveyMapper.updateSurvey(survey);
        }

        if (result != 1) {
            log.error("설문 서식 저장 실패 - 학교 oid: {}, 학교 구분(sub): {}", request.getSchoolOid(),
                request.getSchoolSub().name());
            throw new CommonException(ExceptionCode.SURVEY_INSERT_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        int surveyOid = survey.getOid();
        response.setSurveyOid(surveyOid);

        log.info("설문 서식 질문 목록 저장 시작 - 설문서식 oid: {}", surveyOid);

        // 수정의 경우 기준 질문 목록 삭제
        if (foundSurvey != null) {
            surveyMapper.deleteQuestionBySurveyOid(foundSurvey.getOid());
        }

        // 질문 순서(번호)가 순서대로 입력 됐는지 확인
        List<Integer> orderList = request.getQuestionList().stream()
            .map(SurveyQuestionReq::getOrder).toList();
        if (!NumberUtils.isOneToN(orderList)) {
            log.error("설문 서식 질문 목록 저장 실패 - 순서(번호)가 순차적으로 입력되지 않음");
            throw new CommonException(ExceptionCode.SURVEY_ORDER_NOT_SEQUENCE);
        }

        for (SurveyQuestionReq questionReq : request.getQuestionList()) {
            SurveyQuestion newQuestion = SurveyQuestion.builder().surveyOid(surveyOid)
                .content(questionReq.getContent()).type(questionReq.getType())
                .requireYn(questionReq.getRequireYn().name()).order(questionReq.getOrder()).build();

            // 질문 저장
            result = surveyMapper.insertSurveyQuestion(newQuestion);
            if (result < 1) {
                log.error("설문 서식 질문 저장 실패");
                throw new CommonException(ExceptionCode.SURVEY_QUESTION_INSERT_FAILED,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }

            int surveyQuestionOid = newQuestion.getOid();

            // 주관식이면
            if (questionReq.getType() == 1) {
                continue;
            }

            // 객관식인데, 옵션 목록이 비어있으면
            if (questionReq.getOptionList().isEmpty()) {
                log.error("설문 서식 객관식 옵션 저장 실패 - 옵션 요청 데이터 없음");
                throw new CommonException(ExceptionCode.SURVEY_NEW_OPTIONS_EMPTY);
            }

            orderList = questionReq.getOptionList().stream().map(SurveyQuestionOptionReq::getOrder)
                .toList();

            if (!NumberUtils.isOneToN(orderList)) {
                log.error("설문 서식 옵션 목록 저장 실패 - 순서(번호)가 순차적으로 입력되지 않음");
                throw new CommonException(ExceptionCode.SURVEY_ORDER_NOT_SEQUENCE);
            }

            List<SurveyQuestionOption> newOptionList = new ArrayList<>();
            for (SurveyQuestionOptionReq optionReq : questionReq.getOptionList()) {
                SurveyQuestionOption newOption = SurveyQuestionOption.builder()
                    .content(optionReq.getContent()).order(optionReq.getOrder())
                    .surveyQuestionOid(surveyQuestionOid).build();
                newOptionList.add(newOption);
            }

            // 옵션 목록 저장
            result = surveyMapper.insertSurveyQuestionOption(newOptionList);
            if (result < 1) {
                log.error("설문 서식 옵션 목록 저장 실패");
                throw new CommonException(ExceptionCode.SURVEY_QUESTION_OPTION_INSERT_FAILED,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }

        return response;
    }

    // 링크(UUID)로 조회
    public SurveyRes findByLink(String link) {

        List<SurveyRes> surveyRes = surveyMapper.selectByLink(link);

        if (surveyRes.size() > 1) {
            throw new CommonException(ExceptionCode.INVALID_CONDITION);
        }

        if (surveyRes.isEmpty()) {
            throw new CommonException(ExceptionCode.SURVEY_NOT_FOUND);
        }

        return surveyRes.getFirst();
    }

    // 링크(UUID) 업데이트
    public Survey modifyLink(SurveyLinkModifyReq request) {

        Survey survey = surveyMapper.selectByOidAndSchool(request.getOid(), request.getSchoolOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.SURVEY_NOT_FOUND));

        authUtils.isSchoolMemberBySchoolOid(survey.getSchoolOid());

        surveyMapper.updateLink(request.getOid(), request.getSchoolOid(), request.getLink());

        survey.setLink(request.getLink());

        return survey;
    }


    // 삭제
    @Transactional
    public void removeSurvey(String oidList, int schoolOid) {

        String[] split = oidList.split(",");

        for (String oid : split) {

            Survey survey = surveyMapper.selectByOid(Integer.parseInt(oid))
                .orElseThrow(() -> new CommonException(ExceptionCode.SURVEY_NOT_FOUND));

            authUtils.isSchoolMemberBySchoolOid(survey.getSchoolOid());

            int result = surveyMapper.deleteByOid(Integer.parseInt(oid), schoolOid);

            if (result < 1) {
                throw new CommonException(ExceptionCode.SURVEY_DELETE_ERROR,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }
}
