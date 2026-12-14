package com.hanahearing_mobile.terms.mapper;

import com.hanahearing_mobile.terms.dto.response.TermsResponse;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 공용 terms 테이블 조회 + 모바일 약관 동의 이력(mo_terms_agreement) 저장 */
@Mapper
public interface TermsMapper {

	/** 전체 약관 목록 — anos find-terms 와 동일 컬럼 */
	List<TermsResponse> findAllTerms();

	/** 앱코드 단위 약관 동의 이력 UPSERT (terms_id 당 1행) */
	int upsertTermsAgreement(
			@Param("appCodeId") Long appCodeId,
			@Param("termsId") Integer termsId,
			@Param("termsVersion") String termsVersion);
}
