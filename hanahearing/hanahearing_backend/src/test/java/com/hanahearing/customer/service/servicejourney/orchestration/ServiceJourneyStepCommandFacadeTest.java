package com.hanahearing.customer.service.servicejourney.orchestration;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyChecklistItemPatch;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyChecklistPatchRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyGetResponse;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.assembler.ServiceJourneyDetailAssembler;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyProgressDomainService;
import com.hanahearing.customer.service.servicejourney.file.ServiceJourneyAttachmentService;
import com.hanahearing.customer.service.servicejourney.reconcile.HanacareAppUsageAutoCheckService;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyAutoRuleEvaluator;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.exception.CommonException;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;

/** ServiceJourneyStepCommandFacade 주요 회귀 시나리오 단위 테스트 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ServiceJourneyStepCommandFacade 테스트")
class ServiceJourneyStepCommandFacadeTest {

	@Mock
	private ServiceJourneyMapper serviceJourneyMapper;

	@Mock
	private ServiceJourneyReconcileService serviceJourneyReconcileService;

	@Mock
	private ServiceJourneyDetailAssembler detailAssembler;

	@Mock
	private ServiceJourneyAttachmentService attachmentService;

	@Mock
	private ServiceJourneyProgressDomainService progressDomainService;

	@Mock
	private JourneyStepCommandContextResolver stepContextResolver;

	@Mock
	private HanacareAppUsageAutoCheckService hanacareAppUsageAutoCheckService;

	@InjectMocks
	private ServiceJourneyStepCommandFacade stepCommandFacade;

	@Test
	@DisplayName("현재 진행 스텝에서 AUTO 조건 충족 항목 해제 시 예외를 반환한다")
	void patchStepChecklist_uncheckForbidden_throwException() {
		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setCurrentStepNo(6);
		head.setCompletedAt(null);
		ServiceJourneyStepDto step = new ServiceJourneyStepDto();
		step.setJourneyStepId(100L);
		JourneyStepCommandContext context =
				new JourneyStepCommandContext(head, step, 10L, 6);
		when(stepContextResolver.resolve(1L, 6, true)).thenReturn(context);

		ServiceJourneyItemDto existingRow = new ServiceJourneyItemDto();
		existingRow.setJourneyStepItemId(200L);
		when(serviceJourneyMapper.selectJourneyStepItemsByJourneyStepId(100L))
				.thenReturn(List.of(existingRow));
		when(serviceJourneyReconcileService.itemRulesDemandChecked(1L, 10L, 200L)).thenReturn(true);

		ServiceJourneyChecklistItemPatch patch = new ServiceJourneyChecklistItemPatch();
		patch.setJourneyStepItemId(200L);
		patch.setChecked(false);
		ServiceJourneyChecklistPatchRequest request = new ServiceJourneyChecklistPatchRequest();
		request.setItems(List.of(patch));

		assertThrows(
				CommonException.class,
				() -> stepCommandFacade.patchStepChecklist(1L, 2L, 6, request));
		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(eq(200L), anyBoolean(), any());
	}

	@Test
	@DisplayName("과거 스텝 재수정(current 아님)에서는 AUTO 조건 충족 항목도 해제 가능하다")
	void patchStepChecklist_pastStepUncheck_allowsEvenIfRulesDemandChecked() {
		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setCurrentStepNo(8);
		head.setCompletedAt(null);
		ServiceJourneyStepDto step = new ServiceJourneyStepDto();
		step.setJourneyStepId(100L);
		JourneyStepCommandContext context =
				new JourneyStepCommandContext(head, step, 10L, 6);
		when(stepContextResolver.resolve(1L, 6, true)).thenReturn(context);

		ServiceJourneyItemDto existingRow = new ServiceJourneyItemDto();
		existingRow.setJourneyStepItemId(200L);
		when(serviceJourneyMapper.selectJourneyStepItemsByJourneyStepId(100L))
				.thenReturn(List.of(existingRow));
		when(serviceJourneyMapper.countUncheckedJourneyStepItems(100L)).thenReturn(1);
		when(detailAssembler.buildGetResponse(1L, 10L)).thenReturn(new ServiceJourneyGetResponse());

		ServiceJourneyChecklistItemPatch patch = new ServiceJourneyChecklistItemPatch();
		patch.setJourneyStepItemId(200L);
		patch.setChecked(false);
		ServiceJourneyChecklistPatchRequest request = new ServiceJourneyChecklistPatchRequest();
		request.setItems(List.of(patch));

		stepCommandFacade.patchStepChecklist(1L, 2L, 6, request);

		verify(serviceJourneyReconcileService, never())
				.itemRulesDemandChecked(any(), any(), any());
		verify(serviceJourneyMapper).updateJourneyStepItemChecked(eq(200L), eq(false), eq(null));
	}

	@Test
	@DisplayName("첨부 업로드 후 reconcile을 즉시 호출한다")
	void postStepAttachment_runsReconcileAfterStore() {
		ServiceJourneyStepDto step = new ServiceJourneyStepDto();
		step.setJourneyStepId(100L);
		JourneyStepCommandContext context =
				new JourneyStepCommandContext(null, step, 10L, 6);
		when(stepContextResolver.resolve(1L, 6, false)).thenReturn(context);

		ServiceJourneyGetResponse response = new ServiceJourneyGetResponse();
		when(detailAssembler.buildGetResponse(1L, 10L)).thenReturn(response);
		MockMultipartFile file = new MockMultipartFile("file", "a.txt", "text/plain", "x".getBytes());

		stepCommandFacade.postStepAttachment(1L, 2L, 6, 300L, file);

		verify(attachmentService).storeStepAttachment(1L, 10L, 6, 300L, file);
		verify(serviceJourneyReconcileService).reconcileJourney(1L, 10L);
		verify(detailAssembler).buildGetResponse(1L, 10L);
	}
}
