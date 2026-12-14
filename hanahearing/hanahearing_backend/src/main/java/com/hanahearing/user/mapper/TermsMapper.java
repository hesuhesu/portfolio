package com.hanahearing.user.mapper;

import com.hanahearing.domain.Terms;
import com.hanahearing.domain.UserTermsAgreement;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface TermsMapper {

    // 전체 약관 조회
    List<Terms> findAllTerms();

    // 사용자의 약관 동의 기록 조회
    List<UserTermsAgreement> findUserTermsAgreements(@Param("userId") Integer userId);

    // 약관 동의 저장 (확장된 컬럼 포함)
    void insertUserTermsAgreementFull(UserTermsAgreement agreement);

    // 약관 동의 저장 (간소화 - 서명 정보만)
    void insertUserTermsAgreementSimple(UserTermsAgreement agreement);
}
