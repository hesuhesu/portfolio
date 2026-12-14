package com.hanahearing.customer.service.servicejourney.integration;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyHeadResolver;
import com.hanahearing.customer.service.servicejourney.reconcile.ServiceJourneyReconcileService;
import com.hanahearing.domain.Sale;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.sale.mapper.SaleMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/** 판매/체험 PDF 출력 성공 후 스텝7 「전달」 reconcile 트리거 */
@Component
@RequiredArgsConstructor
@Slf4j
public class SaleExperiencePdfPrintJourneyHook {

	private final SaleMapper saleMapper;
	private final ExperienceMapper experienceMapper;
	private final ServiceJourneyHeadResolver headResolver;
	private final ServiceJourneyReconcileService reconcileService;

	/** 판매계약서 PDF 출력 기록 + 여정 reconcile */
	public void afterSaleContractPdfPrinted(Long saleId) {
		if (saleId == null) {
			return;
		}
		saleMapper.markSaleContractPdfPrinted(saleId);
		reconcileSaleIfAnchored(saleId);
	}

	/** 인도완료증 PDF 출력 기록 + 여정 reconcile */
	public void afterSaleDeliverPdfPrinted(Long saleId) {
		if (saleId == null) {
			return;
		}
		saleMapper.markSaleDeliverPdfPrinted(saleId);
		reconcileSaleIfAnchored(saleId);
	}

	/** 체험 구매계약서 PDF 출력 기록 + 여정 reconcile */
	public void afterExperienceContractPdfPrinted(Long experienceId) {
		if (experienceId == null) {
			return;
		}
		experienceMapper.markExperienceContractPdfPrinted(experienceId);
		reconcileExperienceIfAnchored(experienceId);
	}

	/** 체험 인도완료증 PDF 출력 기록 + 여정 reconcile */
	public void afterExperienceDeliverPdfPrinted(Long experienceId) {
		if (experienceId == null) {
			return;
		}
		experienceMapper.markExperienceDeliverPdfPrinted(experienceId);
		reconcileExperienceIfAnchored(experienceId);
	}

	private void reconcileSaleIfAnchored(Long saleId) {
		Sale sale = saleMapper.findSaleById(saleId);
		if (sale == null || sale.getCustomerId() == null) {
			return;
		}
		reconcileCustomerJourney(sale.getCustomerId(), saleId, null);
	}

	private void reconcileExperienceIfAnchored(Long experienceId) {
		Long customerId = experienceMapper.selectCustomerIdByExperienceId(experienceId);
		if (customerId == null) {
			return;
		}
		reconcileCustomerJourney(customerId, null, experienceId);
	}

	/** 대표설정(앵커) 일치 여부와 무관 — 고객 활성 여정 reconcile */
	private void reconcileCustomerJourney(Long customerId, Long saleId, Long experienceId) {
		try {
			ServiceJourneyDto head = headResolver.resolveActiveJourneyHead(customerId);
			if (head == null) {
				return;
			}
			reconcileService.reconcileJourney(customerId, head.getServiceJourneyId());
		} catch (Exception e) {
			log.warn(
					"service_journey pdf print reconcile skipped customerId={} saleId={} experienceId={}",
					customerId,
					saleId,
					experienceId,
					e);
		}
	}
}
