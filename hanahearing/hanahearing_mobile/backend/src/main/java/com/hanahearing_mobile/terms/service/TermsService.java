package com.hanahearing_mobile.terms.service;

import com.hanahearing_mobile.terms.dto.response.TermsResponse;
import com.hanahearing_mobile.terms.mapper.TermsMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 약관 조회 — 공용 terms 테이블(anos 와 동일) */
@Service
@RequiredArgsConstructor
public class TermsService {

	private final TermsMapper termsMapper;

	@Transactional(readOnly = true)
	public List<TermsResponse> findTerms() {
		return termsMapper.findAllTerms();
	}
}
