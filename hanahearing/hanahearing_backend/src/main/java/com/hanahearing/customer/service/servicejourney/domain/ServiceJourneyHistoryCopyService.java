package com.hanahearing.customer.service.servicejourney.domain;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyAttachmentDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 서비스여정 이력 복제/복원(스텝·체크·첨부 스냅샷) 전담 */
@Component
@RequiredArgsConstructor
public class ServiceJourneyHistoryCopyService {

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyProgressDomainService progressDomainService;

	/** 기존 여정 전체를 신규 여정으로 깊은 복사(스텝·아이템·첨부) */
	public void copyJourneyDeep(Long oldJourneyId, Long newJourneyId) {
		List<ServiceJourneyStepDto> oldSteps = serviceJourneyMapper.selectJourneySteps(oldJourneyId);
		Map<Long, Long> stepIdMap = new LinkedHashMap<>();
		for (ServiceJourneyStepDto os : oldSteps) {
			ServiceJourneyStepDto ns = new ServiceJourneyStepDto();
			ns.setServiceJourneyId(newJourneyId);
			ns.setStepNo(os.getStepNo());
			// 재트래킹·아카이브 복사 시에도 COMMON 고정 (구 SALE/EXPERIENCE 스냅샷 전파 방지)
			ns.setContextType(progressDomainService.resolveContextTypeForStep(
					os.getStepNo() != null ? os.getStepNo() : 1, null, null));
			ns.setContextId(null);
			ns.setScheduledDate(os.getScheduledDate());
			ns.setStepMemo(os.getStepMemo());
			ns.setForceCompleteReason(os.getForceCompleteReason());
			ns.setCompletedAt(os.getCompletedAt());
			ns.setStartedAt(os.getStartedAt());
			serviceJourneyMapper.insertJourneyStepRow(ns);
			stepIdMap.put(os.getJourneyStepId(), ns.getJourneyStepId());
		}

		List<ServiceJourneyItemDto> items = serviceJourneyMapper.selectJourneyStepItems(oldJourneyId);
		for (ServiceJourneyItemDto it : items) {
			Long newStepId = stepIdMap.get(it.getJourneyStepId());
			if (newStepId == null) {
				continue;
			}
			serviceJourneyMapper.insertJourneyStepItemCopy(
					newStepId,
					it.getTemplateItemId(),
					Boolean.TRUE.equals(it.getIsChecked()),
					it.getCheckedBy(),
					it.getCheckedAt());
		}

		List<ServiceJourneyAttachmentDto> attachments =
				serviceJourneyMapper.selectJourneyStepAttachments(oldJourneyId);
		for (ServiceJourneyAttachmentDto a : attachments) {
			Long newStepId = stepIdMap.get(a.getJourneyStepId());
			if (newStepId == null) {
				continue;
			}
			serviceJourneyMapper.insertJourneyStepAttachment(
					newStepId,
					a.getTemplateItemId(),
					a.getFileKey(),
					a.getFileUrl(),
					a.getOriginalFilename(),
					a.getFileSize());
		}
	}

	/** 이력 소스에서 특정 스텝 구간을 복원(메모·체크·첨부 포함) */
	public void applyStepRangeFromSource(
			Long targetJourneyId,
			Long sourceJourneyId,
			int fromStepNo,
			int toStepNo,
			Long saleId,
			Long experienceId) {
		Map<Integer, ServiceJourneyStepDto> targetStepByNo = stepByNo(targetJourneyId);
		Map<Integer, ServiceJourneyStepDto> sourceStepByNo = stepByNo(sourceJourneyId);
		Map<Integer, Map<Long, ServiceJourneyItemDto>> targetItems = itemByTemplateByStepNo(targetJourneyId);
		Map<Integer, Map<Long, ServiceJourneyItemDto>> sourceItems = itemByTemplateByStepNo(sourceJourneyId);
		Map<Integer, List<ServiceJourneyAttachmentDto>> sourceAttachments = attachmentsByStepNo(sourceJourneyId);

		for (int stepNo = fromStepNo; stepNo <= toStepNo; stepNo++) {
			ServiceJourneyStepDto targetStep = targetStepByNo.get(stepNo);
			if (targetStep == null) {
				continue;
			}
			ServiceJourneyStepDto sourceStep = sourceStepByNo.get(stepNo);
			String contextType = progressDomainService.resolveContextTypeForStep(stepNo, saleId, experienceId);
			Long contextId = progressDomainService.resolveContextIdForStep(stepNo, saleId, experienceId);
			if (sourceStep == null) {
				serviceJourneyMapper.updateJourneyStepSnapshot(
						targetStep.getJourneyStepId(),
						contextType,
						contextId,
						null,
						null,
						null,
						null,
						null);
				resetItemsForStep(targetItems.get(stepNo));
				serviceJourneyMapper.softDeleteJourneyStepAttachmentsByJourneyStepId(
						targetStep.getJourneyStepId());
				continue;
			}
			serviceJourneyMapper.updateJourneyStepSnapshot(
					targetStep.getJourneyStepId(),
					contextType,
					contextId,
					sourceStep.getScheduledDate(),
					sourceStep.getStepMemo(),
					sourceStep.getForceCompleteReason(),
					sourceStep.getStartedAt(),
					sourceStep.getCompletedAt());
			copyItemsForStep(targetItems.get(stepNo), sourceItems.get(stepNo));
			serviceJourneyMapper.softDeleteJourneyStepAttachmentsByJourneyStepId(
					targetStep.getJourneyStepId());
			List<ServiceJourneyAttachmentDto> copyRows = sourceAttachments.get(stepNo);
			if (copyRows == null || copyRows.isEmpty()) {
				continue;
			}
			for (ServiceJourneyAttachmentDto row : copyRows) {
				serviceJourneyMapper.insertJourneyStepAttachment(
						targetStep.getJourneyStepId(),
						row.getTemplateItemId(),
						row.getFileKey(),
						row.getFileUrl(),
						row.getOriginalFilename(),
						row.getFileSize());
			}
		}
	}

	/** 복원 소스가 없을 때 특정 스텝 구간을 초기 상태로 리셋 */
	public void resetStepRange(
			Long targetJourneyId,
			int fromStepNo,
			int toStepNo,
			Long saleId,
			Long experienceId) {
		Map<Integer, ServiceJourneyStepDto> targetStepByNo = stepByNo(targetJourneyId);
		Map<Integer, Map<Long, ServiceJourneyItemDto>> targetItems = itemByTemplateByStepNo(targetJourneyId);
		for (int stepNo = fromStepNo; stepNo <= toStepNo; stepNo++) {
			ServiceJourneyStepDto targetStep = targetStepByNo.get(stepNo);
			if (targetStep == null) {
				continue;
			}
			serviceJourneyMapper.updateJourneyStepSnapshot(
					targetStep.getJourneyStepId(),
					progressDomainService.resolveContextTypeForStep(stepNo, saleId, experienceId),
					progressDomainService.resolveContextIdForStep(stepNo, saleId, experienceId),
					null,
					null,
					null,
					null,
					null);
			resetItemsForStep(targetItems.get(stepNo));
			serviceJourneyMapper.softDeleteJourneyStepAttachmentsByJourneyStepId(
					targetStep.getJourneyStepId());
		}
	}

	private Map<Integer, ServiceJourneyStepDto> stepByNo(Long serviceJourneyId) {
		Map<Integer, ServiceJourneyStepDto> byNo = new LinkedHashMap<>();
		for (ServiceJourneyStepDto step : serviceJourneyMapper.selectJourneySteps(serviceJourneyId)) {
			if (step.getStepNo() != null) {
				byNo.put(step.getStepNo(), step);
			}
		}
		return byNo;
	}

	private Map<Integer, Map<Long, ServiceJourneyItemDto>> itemByTemplateByStepNo(Long serviceJourneyId) {
		Map<Long, Integer> stepNoByStepId = new LinkedHashMap<>();
		for (ServiceJourneyStepDto step : serviceJourneyMapper.selectJourneySteps(serviceJourneyId)) {
			if (step.getJourneyStepId() != null && step.getStepNo() != null) {
				stepNoByStepId.put(step.getJourneyStepId(), step.getStepNo());
			}
		}
		Map<Integer, Map<Long, ServiceJourneyItemDto>> result = new LinkedHashMap<>();
		for (ServiceJourneyItemDto row : serviceJourneyMapper.selectJourneyStepItems(serviceJourneyId)) {
			Integer stepNo = stepNoByStepId.get(row.getJourneyStepId());
			if (stepNo == null || row.getTemplateItemId() == null) {
				continue;
			}
			result.computeIfAbsent(stepNo, ignore -> new LinkedHashMap<>()).put(row.getTemplateItemId(), row);
		}
		return result;
	}

	private Map<Integer, List<ServiceJourneyAttachmentDto>> attachmentsByStepNo(Long serviceJourneyId) {
		Map<Long, Integer> stepNoByStepId = new LinkedHashMap<>();
		for (ServiceJourneyStepDto step : serviceJourneyMapper.selectJourneySteps(serviceJourneyId)) {
			if (step.getJourneyStepId() != null && step.getStepNo() != null) {
				stepNoByStepId.put(step.getJourneyStepId(), step.getStepNo());
			}
		}
		Map<Integer, List<ServiceJourneyAttachmentDto>> result = new LinkedHashMap<>();
		for (ServiceJourneyAttachmentDto row : serviceJourneyMapper.selectJourneyStepAttachments(serviceJourneyId)) {
			Integer stepNo = stepNoByStepId.get(row.getJourneyStepId());
			if (stepNo == null) {
				continue;
			}
			result.computeIfAbsent(stepNo, ignore -> new java.util.ArrayList<>()).add(row);
		}
		return result;
	}

	private void resetItemsForStep(Map<Long, ServiceJourneyItemDto> targetItems) {
		if (targetItems == null || targetItems.isEmpty()) {
			return;
		}
		for (ServiceJourneyItemDto target : targetItems.values()) {
			serviceJourneyMapper.updateJourneyStepItemSnapshot(
					target.getJourneyStepItemId(), false, null, null);
		}
	}

	private void copyItemsForStep(
			Map<Long, ServiceJourneyItemDto> targetItems,
			Map<Long, ServiceJourneyItemDto> sourceItems) {
		if (targetItems == null || targetItems.isEmpty()) {
			return;
		}
		for (Map.Entry<Long, ServiceJourneyItemDto> entry : targetItems.entrySet()) {
			ServiceJourneyItemDto source = sourceItems != null ? sourceItems.get(entry.getKey()) : null;
			if (source == null) {
				serviceJourneyMapper.updateJourneyStepItemSnapshot(
						entry.getValue().getJourneyStepItemId(), false, null, null);
				continue;
			}
			serviceJourneyMapper.updateJourneyStepItemSnapshot(
					entry.getValue().getJourneyStepItemId(),
					Boolean.TRUE.equals(source.getIsChecked()),
					source.getCheckedBy(),
					source.getCheckedAt());
		}
	}
}
