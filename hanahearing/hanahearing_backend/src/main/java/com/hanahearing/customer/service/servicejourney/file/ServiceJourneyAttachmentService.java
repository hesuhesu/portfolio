package com.hanahearing.customer.service.servicejourney.file;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyAttachmentDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

/** 서비스여정 첨부 저장/삭제 및 service_journey_file 동기화 전담 */
@Component
@RequiredArgsConstructor
public class ServiceJourneyAttachmentService {

	private final ServiceJourneyMapper serviceJourneyMapper;

	/** 스텝 첨부 업로드 + CommonFile 공개 경로 연동 테이블 동기화 */
	public void storeStepAttachment(
			Long customerId,
			Long serviceJourneyId,
			int stepNo,
			Long templateItemId,
			MultipartFile file) {
		if (templateItemId == null || file == null || file.isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}

		int ok =
				serviceJourneyMapper.countTemplateItemOnJourneyStep(
						serviceJourneyId, stepNo, templateItemId);
		if (ok == 0) {
			throw new CommonException(ExceptionCode.NO_MATCH_DATA);
		}

		ServiceJourneyStepDto step =
				serviceJourneyMapper.selectJourneyStepForActiveJourney(
						customerId, serviceJourneyId, stepNo);
		if (step == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		String key = UUID.randomUUID().toString();
		String dir = CommonFileManager.getFileUrl("service_journey", serviceJourneyId);
		CommonFileManager.saveFile(key, file, dir);

		serviceJourneyMapper.insertJourneyStepAttachment(
				step.getJourneyStepId(),
				templateItemId,
				key,
				dir,
				file.getOriginalFilename(),
				file.getSize());
		// CommonFileMapper → service_journey_file (hanahearingFile/service_journey/{key})
		serviceJourneyMapper.insertServiceJourneyFile(key, dir, file.getOriginalFilename());
	}

	/** 고객의 첨부 행 조회(없으면 예외) */
	public ServiceJourneyAttachmentDto getAttachmentForCustomerOrThrow(
			Long customerId, Long attachmentId) {
		ServiceJourneyAttachmentDto row =
				serviceJourneyMapper.selectJourneyAttachmentForCustomer(attachmentId, customerId);
		if (row == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		return row;
	}

	/** 첨부 소프트삭제 후 파일 키 공유 여부에 따라 물리 파일/매핑 테이블 정리 */
	public void softDeleteAttachmentAndCleanup(ServiceJourneyAttachmentDto row) {
		int activeWithSameKey =
				serviceJourneyMapper.countActiveJourneyAttachmentsByFileKey(row.getFileKey());
		serviceJourneyMapper.softDeleteJourneyStepAttachment(row.getAttachmentId());
		// 동일 file_key 를 공유하는 다른 활성 첨부가 있으면 물리 파일·service_journey_file 유지
		if (activeWithSameKey <= 1) {
			CommonFileManager.deleteFile(row.getFileKey(), row.getOriginalFilename(), row.getFileUrl());
			serviceJourneyMapper.deleteServiceJourneyFileByFileKey(row.getFileKey());
		}
	}
}
