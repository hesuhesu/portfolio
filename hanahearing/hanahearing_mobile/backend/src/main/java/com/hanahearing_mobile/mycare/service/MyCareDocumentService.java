package com.hanahearing_mobile.mycare.service;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.mycare.dto.response.GetMyCareDocumentsResponse;
import com.hanahearing_mobile.mycare.mapper.MyCareDocumentMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** 문서함 — JWT code → customerId → 급여·적합관리 등록 파일 목록 */
@Service
@RequiredArgsConstructor
public class MyCareDocumentService {

	private final MoAppCodeAuthMapper moAppCodeAuthMapper;
	private final MyCareDocumentMapper myCareDocumentMapper;

	@Transactional(readOnly = true)
	public GetMyCareDocumentsResponse getDocuments(String code) {
		Long customerId = moAppCodeAuthMapper.selectCustomerIdByCode(code);
		if (customerId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
		return MyCareDocumentAssembler.assemble(
				myCareDocumentMapper.selectDocumentsByCustomerId(customerId));
	}
}
