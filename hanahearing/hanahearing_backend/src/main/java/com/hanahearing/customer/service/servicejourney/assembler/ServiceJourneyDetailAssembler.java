package com.hanahearing.customer.service.servicejourney.assembler;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyAttachmentDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDocsPreviewSaleDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.consultationai.ConsultationJourneyAiEvaluationBinder;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepEditPolicy;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/** 서비스여정 조회 응답 조립(헤더·스텝·아이템·첨부 결합) 전담 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyDetailAssembler {

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyStepEditPolicy stepEditPolicy;
	private final ConsultationJourneyAiEvaluationBinder consultationJourneyAiEvaluationBinder;

	/** 고객/여정 기준으로 focus + journey 상세를 응답 객체로 조립 */
	public ServiceJourneyGetResponse buildGetResponse(Long customerId, Long serviceJourneyId) {
		ServiceJourneyGetResponse response = new ServiceJourneyGetResponse();
		response.setFocus(serviceJourneyMapper.selectCustomerJourneyFocus(customerId));
		response.setJourney(assembleJourneyForCustomer(customerId, serviceJourneyId));
		return response;
	}

	/** 고객·여정 ID로 스텝·체크리스트·첨부까지 채운 DTO 생성 */
	public ServiceJourneyDto assembleJourneyForCustomer(Long customerId, Long serviceJourneyId) {
		ServiceJourneyDto journey =
				serviceJourneyMapper.selectServiceJourneyByIdForCustomer(serviceJourneyId, customerId);
		if (journey == null) {
			return null;
		}
		loadJourneyDetails(journey);
		// 스텝7 계약서·완료증 상세보기 — 판매카드 목록(셀렉트) + 기본 선택
		List<ServiceJourneyDocsPreviewSaleDto> docsSales =
				serviceJourneyMapper.selectDocsPreviewSalesForCustomer(customerId);
		journey.setDocsPreviewSales(docsSales != null ? docsSales : List.of());
		journey.setDocsPreviewSaleId(
				serviceJourneyMapper.selectLatestSaleIdForDocsPreview(customerId));
		return journey;
	}

	/** 스텝/아이템/첨부를 조립해 단일 journey DTO로 적재 */
	public void loadJourneyDetails(ServiceJourneyDto journey) {
		if (journey == null || journey.getServiceJourneyId() == null) {
			return;
		}
		long totalStartedAt = System.nanoTime();
		long stepsStartedAt = System.nanoTime();
		List<ServiceJourneyStepDto> steps =
				serviceJourneyMapper.selectJourneySteps(journey.getServiceJourneyId());
		long stepsElapsedMs = elapsedMs(stepsStartedAt);
		long itemsStartedAt = System.nanoTime();
		List<ServiceJourneyItemDto> items =
				serviceJourneyMapper.selectJourneyStepItems(journey.getServiceJourneyId());
		// 고객 최신 judged_at 행을 step_no + item_label 정확 일치로 툴팁 필드에 올린다
		consultationJourneyAiEvaluationBinder.bindLatestFailReasons(journey.getCustomerId(), items);
		long itemsElapsedMs = elapsedMs(itemsStartedAt);
		long attachmentsStartedAt = System.nanoTime();
		List<ServiceJourneyAttachmentDto> attachments =
				serviceJourneyMapper.selectJourneyStepAttachments(journey.getServiceJourneyId());
		long attachmentsElapsedMs = elapsedMs(attachmentsStartedAt);

		long assembleStartedAt = System.nanoTime();
		Map<Long, ServiceJourneyStepDto> stepById = new LinkedHashMap<>();
		for (ServiceJourneyStepDto step : steps) {
			stepById.put(step.getJourneyStepId(), step);
		}

		for (ServiceJourneyItemDto item : items) {
			ServiceJourneyStepDto step = stepById.get(item.getJourneyStepId());
			if (step != null) {
				step.getItems().add(item);
			}
		}

		for (ServiceJourneyAttachmentDto attachment : attachments) {
			ServiceJourneyStepDto step = stepById.get(attachment.getJourneyStepId());
			if (step != null) {
				step.getAttachments().add(attachment);
			}
		}

		boolean journeyComplete = journey.getCompletedAt() != null;
		List<Long> pendingIds =
				serviceJourneyMapper.selectPendingRollbackJourneyStepIds(journey.getServiceJourneyId());
		Set<Long> pendingRollbackStepIds =
				pendingIds == null ? Set.of() : new HashSet<>(pendingIds);
		for (ServiceJourneyStepDto step : steps) {
			if (step.getStepNo() == null) {
				continue;
			}
			ServiceJourneyStepEditPolicy.EditMode mode =
					stepEditPolicy.resolveEditMode(
							step.getStepNo(), journey.getCurrentStepNo(), step, journeyComplete);
			step.setEditMode(mode.name());
			step.setEditWindowExpiresAt(stepEditPolicy.editWindowExpiresAt(step));
			step.setRollbackRequestPending(
					pendingRollbackStepIds.contains(step.getJourneyStepId()));
		}

		journey.setSteps(steps);
		log.info(
				"[perf][service-journey][assembler] serviceJourneyId={} stepsSelectMs={} itemsSelectMs={} attachmentsSelectMs={} assembleMs={} totalMs={} steps={} items={} attachments={}",
				journey.getServiceJourneyId(),
				stepsElapsedMs,
				itemsElapsedMs,
				attachmentsElapsedMs,
				elapsedMs(assembleStartedAt),
				elapsedMs(totalStartedAt),
				steps.size(),
				items.size(),
				attachments.size());
	}

	private long elapsedMs(long startedAt) {
		return (System.nanoTime() - startedAt) / 1_000_000;
	}
}
