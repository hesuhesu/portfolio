package com.hanahearing.consultation.service;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.consultation.dto.model.ConsultationDetailData;
import com.hanahearing.consultation.dto.request.ConsultationReportPreviewReq;
import com.hanahearing.consultation.dto.request.InsertConsultationReq;
import com.hanahearing.consultation.dto.request.UpdateConsultationReq;
import com.hanahearing.consultation.mapper.ConsultationMapper;
import com.hanahearing.customer.dto.CustomerRegisterRequest.HearingAid;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.service.servicejourney.consultationai.ServiceJourneyConsultationAiOrchestrator;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiSnapshot;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.product.dto.ProductFileData;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.report.CarpInput;
import com.hanahearing.report.CaseReportGenerateRequest;
import com.hanahearing.report.CaseReportLlmService;
import com.hanahearing.slack.service.SlackService;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;


@Service
@RequiredArgsConstructor
@Slf4j
public class ConsultationService {

	@Value("${slack.channel}")
	private String channelId;
	private final ConsultationMapper consultationMapper;
	private final ProductMapper productMapper;
	private final CustomerMapper customerMapper;
	private final SmsScheduledService smsScheduledService;
	private final FranchiseMapper franchiseMapper;
	private final SmsUtil smsUtil;
	private final SlackService slackService;
	private final CaseReportLlmService caseReportLlmService;
	private final GcsService gcsService;
	/** 상담 저장 커밋 후 서비스 여정 ANOS 체크리스트 LLM 자동체크(비동기) */
	private final ServiceJourneyConsultationAiOrchestrator consultationAiOrchestrator;

	// 고객 관리 가운데 탭 카드 조회하는 로직
	public List<ConsultationCardData> getConsultationForCustomerMiddleCard(
			GetCustomerMiddleCardReq req) {
		List<ConsultationCardData> consultationCardDataList =
				consultationMapper.getConsultationForCustomerMiddleCard(req);

		// 보청기 상품 정보 불러오기
		consultationCardDataList.forEach(consultationCardData ->
				consultationCardData.getHearingAidInfoList().forEach(aid -> aid.setProductDetailData(
						productMapper.findProductInfoByProductId(aid.getProductId())
				))
		);

		return consultationCardDataList;
	}

	@Transactional
	public Long insertConsultation(InsertConsultationReq req, MultipartFile file, MultipartFile audiogramImage) {
		Long result = consultationMapper.insertConsultation(req);

		if (result != 1) {
			throw new CommonException(ExceptionCode.CONSULTATION_FAILED_INSERT);
		}

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(
				req.getFranchiseId());

		//	방문상담 및 착용 상태일 경우 상담 24시간 후 문자 전송
		if (franchiseAligoInfo != null && Objects.equals(req.getType1(), "방문상담") && Objects.equals(
				req.getType2(), "착용")) {
			smsScheduledService.sendSmsByConsultation(req.getCustomerId(), req.getFranchiseId(),
					req.getConsultationId(), "D", req.getConsultationDate(), req.getIsSkipSend());
		}

		consultationMapper.insultConsultationReport(req.getConsultationId(), "");

		String originalFileName = null;
		String gcsPath = null;

		if (file != null && !file.isEmpty()) {
			originalFileName = file.getOriginalFilename();
			gcsPath = gcsService.uploadConsultationAudio(file);
			consultationMapper.insultConsultationFile(req.getConsultationId(), originalFileName, gcsPath);
		}

		// insert 트랜잭션 커밋 후 — transcript 스냅샷으로 여정 체크리스트 AI 평가 예약
		consultationAiOrchestrator.scheduleAfterSave(
				req.getCustomerId(), req.getConsultationId(), ConsultationAiSnapshot.from(req));

		return req.getConsultationId();
	}

	public String generateReportPreview(ConsultationReportPreviewReq req) {
		CaseReportGenerateRequest llmRequest = CaseReportGenerateRequest.builder()
				.complain(req.getComplain())
				.action(req.getAction())
				.record(req.getRecord())
				.plan(req.getPlan())
				.transcript(req.getTranscript())
				.audiogram(req.getAudiogram())
				.franchiseName(req.getFranchiseName())
				.managerName(req.getManagerName())
				.build();
		return caseReportLlmService.generateCaseReport(llmRequest, req.getLlmProvider());
	}

	public void sendReportToSlack(
			String report, MultipartFile audiogramImage, Integer franchiseId, User user) {
		assertDirectOwnedFranchiseForSlack(franchiseId, user);
		if (report == null || report.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST, "보고서 본문이 비어 있습니다.");
		}
		if (audiogramImage != null && !audiogramImage.isEmpty()) {
			try {
				String filename = audiogramImage.getOriginalFilename() == null
						? "audiogram.png"
						: audiogramImage.getOriginalFilename();
				slackService.sendImage(channelId, filename, audiogramImage.getBytes(), audiogramImage.getContentType(), "");
			} catch (Exception e) {
				log.error("오디오그램 이미지 Slack 전송 실패", e);
			}
		}
		slackService.sendMessage(channelId, report);
	}

	/** Slack 전송: 선택 가맹이 H/HH 직영이고 사용자가 해당 가맹에 접근 가능한지 검증 */
	private void assertDirectOwnedFranchiseForSlack(Integer franchiseId, User user) {
		ConsultationSlackFranchiseGuard.assertAllowed(
				franchiseId, user, franchiseMapper.getFranchiseDetail(franchiseId));
	}

	@Transactional
	public Long updateConsultation(UpdateConsultationReq req, MultipartFile file, MultipartFile audiogramImage) {
		ConsultationDetailData consultationDetailData = getConsultationDetail(req.getConsultationId());

		Long result = consultationMapper.updateConsultation(req);

		Long franchiseId = consultationMapper.getFranchiseIdByConsultation(req.getConsultationId());

		if (result != 1) {
			throw new CommonException(ExceptionCode.CONSULTATION_FAILED_UPDATE);
		}

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

		if (franchiseAligoInfo != null) {
			// 일단 문자를 취소한 후
			cancelConsultationSms(req.getConsultationId());

			// 방문상담 및 착용 상태일 경우 재설정
			if (Objects.equals(req.getType1(), "방문상담") && Objects.equals(req.getType2(), "착용")) {
				smsScheduledService.sendSmsByConsultation(consultationDetailData.getCustomerId(),
						consultationDetailData.getFranchiseId(),
						req.getConsultationId(), "D", req.getConsultationDate(), req.getIsSkipSend());
			}
		}

		// update — customerId는 req에 없어 상세 조회값으로 스냅샷 보강
		consultationAiOrchestrator.scheduleAfterSave(
				consultationDetailData.getCustomerId(),
				req.getConsultationId(),
				ConsultationAiSnapshot.from(req, consultationDetailData.getCustomerId()));

		String originalFileName = null;
		String gcsPath = null;

		if (file != null && !file.isEmpty()) {
			originalFileName = file.getOriginalFilename();
			gcsPath = gcsService.uploadConsultationAudio(file);
			consultationMapper.updateConsultationFile(req.getConsultationId(), originalFileName, gcsPath);
		}

		return req.getConsultationId();
	}

	@Transactional
	public void deleteConsultation(Long consultationId) {
		Long franchiseId = consultationMapper.getFranchiseIdByConsultation(consultationId);

		FranchiseAligoInfo franchiseAligoInfo = franchiseMapper.getFranchiseAligoInfo(franchiseId);

		if (franchiseAligoInfo != null) {
			cancelConsultationSms(consultationId);
		}

		consultationMapper.deleteConsultationFile(consultationId);
		consultationMapper.deleteConsultationReport(consultationId);

		Long result = consultationMapper.deleteConsultation(consultationId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.CONSULTATION_FAILED_DELETE);
		}
	}

	public List<CustomerHearingAid> getConsultationOwnedHearingAid(Long customerId) {
		List<CustomerHearingAid> hearingAidList = customerMapper.selectCustomerHearingAidList(
				customerId);
		for (CustomerHearingAid aid : hearingAidList) {
			if (aid.getProductId() != null) {

				Long productId = aid.getProductId();

				ProductDetailData productDetailData = productMapper.findProductInfoByProductId(productId);
				if (productDetailData == null) {
					throw new CommonException(ExceptionCode.PRODUCT_DETAIL_FAILED);
				}

				List<ProductFileData> allFiles = productMapper.findProductFilesByProductId(productId);

				Map<String, List<ProductFileData>> groupedFiles = allFiles.stream()
						.collect(Collectors.groupingBy(f -> f.getFileType().toUpperCase())); // 대소문자 구분 제거

				ProductDetailResponse productRes = ProductDetailResponse.builder()
						.productDetailData(productDetailData)
						.filesByType(groupedFiles)
						.build();
				aid.setProductDetailData(productRes);
			}
		}

		return hearingAidList;
	}

	@Transactional
	public void insertConsultationOwnedHearingAid(Long customerId, HearingAid hearingAid) {
		Long result = customerMapper.insertCustomerHearingAid(customerId, hearingAid);

		if (result != 1) {
			throw new CommonException(ExceptionCode.CONSULTATION_FAILED_INSERT_CUSTOMER_HEARING_AID);
		}
	}

	private void cancelConsultationSms(Long consultationId) {
		String msgId = smsUtil.getSmsReserveMessageMsgIdOne("D", consultationId);
		Long franchiseId = consultationMapper.getFranchiseIdByConsultation(consultationId);
		if (msgId != null) {
			smsUtil.cancelSmsReserveMessage(msgId, franchiseId);
		}
	}

	private ConsultationDetailData getConsultationDetail(Long consultationId) {
		ConsultationDetailData consultationDetailData =
				consultationMapper.getConsultationDetail(consultationId);

		// 보청기 상품 정보 불러오기
		consultationDetailData.getHearingAidInfoList().forEach(aid -> aid.setProductDetailData(
				productMapper.findProductInfoByProductId(aid.getProductId())
		));

		return consultationDetailData;
	}
}
