package com.hanahearing.customer.service.servicejourney.integration;

import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyHeadResolver;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.domain.Sale;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.sale.mapper.SaleMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/** PDF 출력 후 여정 reconcile 훅 */
@ExtendWith(MockitoExtension.class)
class SaleExperiencePdfPrintJourneyHookTest {

	@Mock
	private SaleMapper saleMapper;

	@Mock
	private ExperienceMapper experienceMapper;

	@Mock
	private ServiceJourneyHeadResolver headResolver;

	@Mock
	private ServiceJourneyReconcileService reconcileService;

	@InjectMocks
	private SaleExperiencePdfPrintJourneyHook hook;

	@Test
	@DisplayName("판매 계약서 출력 — 앵커 일치 시 reconcile 호출")
	void afterSaleContractPdfPrinted_reconcilesWhenSaleAnchorMatches() {
		Long saleId = 10L;
		Long customerId = 1L;
		Long journeyId = 100L;

		Sale sale = new Sale();
		sale.setSaleId(saleId);
		sale.setCustomerId(customerId);

		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setServiceJourneyId(journeyId);
		head.setSaleId(saleId);

		when(saleMapper.findSaleById(saleId)).thenReturn(sale);
		when(headResolver.resolveActiveJourneyHead(customerId)).thenReturn(head);

		hook.afterSaleContractPdfPrinted(saleId);

		verify(saleMapper).markSaleContractPdfPrinted(saleId);
		verify(reconcileService).reconcileJourney(eq(customerId), eq(journeyId));
	}

	@Test
	@DisplayName("판매 계약서 출력 — 여정 sale 앵커 불일치 시 reconcile 생략")
	void afterSaleContractPdfPrinted_skipsReconcileWhenAnchorMismatch() {
		Long saleId = 10L;
		Long customerId = 1L;

		Sale sale = new Sale();
		sale.setSaleId(saleId);
		sale.setCustomerId(customerId);

		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setServiceJourneyId(100L);
		head.setSaleId(99L);

		when(saleMapper.findSaleById(saleId)).thenReturn(sale);
		when(headResolver.resolveActiveJourneyHead(customerId)).thenReturn(head);

		hook.afterSaleContractPdfPrinted(saleId);

		verify(saleMapper).markSaleContractPdfPrinted(saleId);
		verify(reconcileService, never()).reconcileJourney(eq(customerId), eq(100L));
	}
}
