package com.hanahearing.customer.service.callai.application;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.call.support.CallLegResolver;
import com.hanahearing.consultation.service.ConsultationTranscriptRefineService;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.UploadResponse;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.service.callai.support.CallAiCandidateCustomerFinder;
import com.hanahearing.domain.Franchise;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.api.io.TempDir;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
class CallAiUploadServiceTest {

	private static final String ORIGINAL = "DBID: x\n\n[1~2][발신] 하나혀리";
	private static final String REFINED = "DBID: x\n\n[1~2][발신] 하나히어링";

	@TempDir
	Path uploadRoot;

	@Mock
	private CallAiClassificationMapper mapper;

	@Mock
	private CallLegResolver callLegResolver;

	@Mock
	private CallAiCandidateCustomerFinder candidateCustomerFinder;

	@Mock
	private ConsultationTranscriptRefineService consultationTranscriptRefineService;

	@InjectMocks
	private CallAiUploadService uploadService;

	@BeforeEach
	void setUp() {
		ReflectionTestUtils.setField(CommonFileManager.class, "UPLOAD_PATH", uploadRoot.toString());
		ReflectionTestUtils.setField(uploadService, "sttRefineMaxTranscriptChars", 48_000);
	}

	@Test
	void should_SaveRefinedTranscript_When_RefineChangesText() throws Exception {
		Franchise franchise = new Franchise();
		franchise.setFranchiseId(2);
		when(callLegResolver.requireFranchiseByCallLegs("01011112222", "0232889305")).thenReturn(franchise);
		when(callLegResolver.resolveCustomerPhoneLeg("01011112222", "0232889305", franchise))
				.thenReturn("01011112222");
		when(candidateCustomerFinder.findPhoneNumbersInFranchise(2L, "01011112222")).thenReturn(java.util.List.of());
		when(mapper.selectRequestByDbid("dbid-1")).thenReturn(null);
		when(consultationTranscriptRefineService.refineCallAiTranscript(ORIGINAL)).thenReturn(REFINED);

		org.mockito.Mockito.doAnswer(invocation -> {
			RequestRow row = invocation.getArgument(0);
			row.setRequestId(99L);
			return 99L;
		}).when(mapper).insertRequest(any());

		when(mapper.selectRequestById(99L)).thenReturn(
				RequestRow.builder()
						.requestId(99L)
						.gptStatus("WAITING_FILES")
						.reviewStatus("WAITING")
						.build());

		MockMultipartFile file = new MockMultipartFile(
				"file", "transcript.txt", "text/plain", ORIGINAL.getBytes(StandardCharsets.UTF_8));

		UploadResponse response = uploadService.saveTranscriptUpload(
				"dbid-1", "call_dbid-1", "1", "01011112222", "0232889305", null, null, file);

		assertThat(response.getRequestId()).isEqualTo(99L);
		verify(consultationTranscriptRefineService).refineCallAiTranscript(ORIGINAL);
		verify(mapper).insertTranscriptFile(any());
		verify(mapper).updateTranscriptUpload(eq(99L), any(), any());

		Path savedFile = Files.walk(uploadRoot)
				.filter(Files::isRegularFile)
				.findFirst()
				.orElseThrow();
		String savedContent = Files.readString(savedFile, StandardCharsets.UTF_8);
		assertThat(savedContent).isEqualTo(REFINED);
	}
}
