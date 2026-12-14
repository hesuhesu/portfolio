package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.FileRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingListItemResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 통화 AI 분류 aggregate/result/file 매퍼 */
@Mapper
public interface CallAiClassificationMapper {

	RequestRow selectRequestByDbid(@Param("dbid") String dbid);

	RequestRow selectRequestById(@Param("requestId") Long requestId);

	Long insertRequest(RequestRow row);

	int updateRequestBaseInfo(RequestRow row);

	int updateRequestCustomerResolution(RequestRow row);

	int updateAudioUpload(@Param("requestId") Long requestId, @Param("fileKey") String fileKey,
			@Param("uploadedAt") java.time.LocalDateTime uploadedAt);

	int updateTranscriptUpload(@Param("requestId") Long requestId, @Param("fileKey") String fileKey,
			@Param("uploadedAt") java.time.LocalDateTime uploadedAt);

	int refreshReadyStatus(@Param("requestId") Long requestId);

	int markClassifyingIfEligible(@Param("requestId") Long requestId,
			@Param("requestedAt") java.time.LocalDateTime requestedAt);

	int updateRequestPendingReview(@Param("requestId") Long requestId,
			@Param("completedAt") java.time.LocalDateTime completedAt);

	int updateRequestFailed(@Param("requestId") Long requestId,
			@Param("completedAt") java.time.LocalDateTime completedAt);

	int updateRequestRejected(@Param("requestId") Long requestId);

	/** 예약·상담 없음 자동 종료 — gpt_status 는 PENDING_REVIEW 유지, review 만 NO_ACTION_REQUIRED */
	int updateRequestNoActionRequired(@Param("requestId") Long requestId,
			@Param("completedAt") java.time.LocalDateTime completedAt);

	int updateRequestConfirmed(@Param("requestId") Long requestId);

	int insertRecordingFile(FileRow row);

	int insertTranscriptFile(FileRow row);

	FileRow selectTranscriptFileByKey(@Param("fileKey") String fileKey);

	List<FileRow> selectTranscriptFilesByRequestId(@Param("requestId") Long requestId);

	int updateRecordingFileLinksByRequestId(@Param("requestId") Long requestId,
			@Param("reserveId") Long reserveId,
			@Param("consultationId") Long consultationId);

	int updateRecordingFileCustomerByRequestId(@Param("requestId") Long requestId,
			@Param("customerId") Long customerId);

	int updateTranscriptFileLinksByRequestId(@Param("requestId") Long requestId,
			@Param("reserveId") Long reserveId,
			@Param("consultationId") Long consultationId);

	int updateTranscriptFileCustomerByRequestId(@Param("requestId") Long requestId,
			@Param("customerId") Long customerId);

	ResultRow selectResultByRequestId(@Param("requestId") Long requestId);

	int insertResult(ResultRow row);

	int updateResultSuccess(ResultRow row);

	int updateResultGoogleSheetRowNumber(@Param("requestId") Long requestId,
			@Param("googleSheetRowNumber") Integer googleSheetRowNumber);

	int updateResultFailure(ResultRow row);

	int updateResultRejected(@Param("requestId") Long requestId,
			@Param("reason") String reason);

	/** 예약 쪽만 검토 제외 — is_reservation=0 으로 pending 페이지에서 숨김(부분 거절). */
	int updateResultDismissReservationSide(@Param("requestId") Long requestId,
			@Param("reason") String reason);

	/** 상담 쪽만 검토 제외 — is_consultation=0 (부분 거절). */
	int updateResultDismissConsultationSide(@Param("requestId") Long requestId,
			@Param("reason") String reason);

	int updateResultNoActionRequired(@Param("requestId") Long requestId);

	int updateResultConfirmed(@Param("requestId") Long requestId,
			@Param("reserveId") Long reserveId,
			@Param("consultationId") Long consultationId);

	/** 예약/상담 중 일부만 확정했을 때 ID만 반영하고 검토 상태는 유지한다. */
	int updateResultConfirmedIdsOnly(@Param("requestId") Long requestId,
			@Param("reserveId") Long reserveId,
			@Param("consultationId") Long consultationId);

	int updateResultCustomerByRequestId(@Param("requestId") Long requestId,
			@Param("customerId") Long customerId);

	List<PendingListItemResponse> selectPendingList(@Param("franchiseIds") List<Integer> franchiseIds);

	/** CLASSIFYING 장기 정체(재기동 등) 후보 request_id 목록 */
	List<Long> selectStaleClassifyingRequestIds(@Param("staleBefore") java.time.LocalDateTime staleBefore,
			@Param("limit") int limit);

	/** Stale CLASSIFYING 을 READY_FOR_CLASSIFICATION 으로 되돌린다 */
	int releaseStaleClassifyingByIds(@Param("requestIds") List<Long> requestIds);

	/** 스케줄 재시도 대상: FAILED + 일시적 failure_code + retry 상한 미만 */
	List<Long> selectRetryableFailedRequestIds(@Param("maxRetryCount") int maxRetryCount,
			@Param("failureCodes") List<String> failureCodes,
			@Param("limit") int limit);
}
