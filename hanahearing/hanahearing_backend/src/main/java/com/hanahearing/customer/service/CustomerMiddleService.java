package com.hanahearing.customer.service;


import com.hanahearing.call.history.dto.CallCardData;
import com.hanahearing.call.history.dto.req.GetCallHistoryCalendarReq;
import com.hanahearing.call.history.service.CallHistoryService;
import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.consultation.service.ConsultationService;
import com.hanahearing.customer.dto.memo.CustomMiddleMemoData;
import com.hanahearing.customer.dto.memo.GetMemosReq;
import com.hanahearing.customer.dto.middle.CustomerMiddleCardCommon;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.listeningrecord.dto.model.ListeningRecordCardData;
import com.hanahearing.customer.listeningrecord.service.CustomerListeningRecordService;
import com.hanahearing.experience.dto.model.ExperienceCardData;
import com.hanahearing.experience.service.ExperienceService;
import com.hanahearing.repair.dto.model.RepairCardData;
import com.hanahearing.repair.service.RepairService;
import com.hanahearing.reserve.dto.model.ReserveCardData;
import com.hanahearing.reserve.service.ReserveService;
import com.hanahearing.sale.dto.model.SaleCardData;
import com.hanahearing.sale.service.SaleService;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CustomerMiddleService {

	private final ConsultationService consultationService;
	private final SaleService saleService;
	private final ReserveService reserveService;
	private final RepairService repairService;
	private final ExperienceService experienceService;
	private final CallHistoryService callHistoryService;
	private final CustomerService customerService;
	private final CustomerListeningRecordService customerListeningRecordService;

	@Transactional
	public List<CustomerMiddleCardCommon> getCustomerMiddleCard(GetCustomerMiddleCardReq req) {
		String tab = req.getTab();

		List<CustomerMiddleCardCommon> mergedList = new ArrayList<>();

		// 고객관리 전체 조회(0), 일정관리 전체 조회(7), 고객관리 예약만 조회(1)
		if (Objects.equals(tab, "0") || Objects.equals(tab, "7") || Objects.equals(tab, "1")) {
			List<ReserveCardData> reserveList =
					reserveService.getReserveForCustomerMiddleCard(req);
			mergedList.addAll(reserveList);
		}

		// 고객관리 전체 조회(0), 일정관리 전체 조회(7), 고객관리 상담만 조회(2)
		if (Objects.equals(tab, "0") || Objects.equals(tab, "7") || Objects.equals(tab, "2")) {
			List<ConsultationCardData> consultationList =
					consultationService.getConsultationForCustomerMiddleCard(req);
			mergedList.addAll(consultationList);
		}

		// 고객관리 전체 조회(0), 일정관리 전체 조회(7), 고객관리 수리만 조회(4)
		if (Objects.equals(tab, "0") || Objects.equals(tab, "7") || Objects.equals(tab, "4")) {
			List<RepairCardData> repairList = repairService.getRepairForCustomerMiddleCard(req);
			mergedList.addAll(repairList);
		}

		// 고객관리 전체 조회(0), 일정관리 전체 조회(7), 고객관리 전화만 조회(6)
		if (Objects.equals(tab, "0") || Objects.equals(tab, "6")) {
			List<CallCardData> callList = callHistoryService.getCallHistoryForCustomerMiddleCard(req);
			mergedList.addAll(callList);
		} else if (Objects.equals(tab, "7")) {
			GetCallHistoryCalendarReq tmpreq = new GetCallHistoryCalendarReq();
			tmpreq.setFranchiseId(req.getFranchiseId());
			tmpreq.setDate(req.getDate());
			List<CallCardData> callList = callHistoryService.getCallHistoryForCardRight(tmpreq);
			mergedList.addAll(callList);
		}

		// 고객관리 전체 조회(0), 고객관리 판매만 조회(3)
		if (Objects.equals(tab, "0") || Objects.equals(tab, "3")) {
			List<SaleCardData> saleList = saleService.getSaleForCustomerMiddleCard(req);
			mergedList.addAll(saleList);
		}

		// 판매 탭(3): 체험에서 판매 확정(sale_at)된 카드도 노출 (SQL에서 sale_at IS NOT NULL)
		if (Objects.equals(tab, "3")) {
			List<ExperienceCardData> experienceSoldOnSaleTab =
					experienceService.getExperienceForCustomerMiddleCard(req);
			mergedList.addAll(experienceSoldOnSaleTab);
		}

		// 고객관리 전체 조회(0), 고객관리 체험만 조회(5)
		if (Objects.equals(tab, "0") || Objects.equals(tab, "5")) {
			List<ExperienceCardData> experienceList =
					experienceService.getExperienceForCustomerMiddleCard(req);
			mergedList.addAll(experienceList);
		}

		// 일정관리 전체 조회(7), 일정관리 판매만 조회(8)
		// NOTE: 일정 관리에서 체험 카드가 판매처럼 보여야 해서 사용
		if (Objects.equals(tab, "7") || Objects.equals(tab, "8")) {
			List<SaleCardData> saleList = saleService.getSaleForCustomerMiddleCard(req);
			mergedList.addAll(saleList);

			List<ExperienceCardData> experienceList =
					experienceService.getExperienceForCustomerMiddleCard(req);
			mergedList.addAll(experienceList);
		}

		// 고객관리 전체 조회(0), 고객관리 메모만 조회(9)
		if(Objects.equals(tab, "0") || Objects.equals(tab, "9")) {
			GetMemosReq getMemosReq = GetMemosReq.builder()
					.customerId(req.getCustomerId())
					.keyword(req.getKeyword())
					.build();
			List<CustomMiddleMemoData> memoDataList = customerService.getMemos(getMemosReq);
			mergedList.addAll(memoDataList);
		}

		// 고객관리 전체 조회(0), 고객관리 청취기록만 조회(10)
		if (Objects.equals(tab, "0") || Objects.equals(tab, "10")) {
			List<ListeningRecordCardData> listeningRecordList =
					customerListeningRecordService.getListeningRecordForCustomerMiddleCard(req);
			mergedList.addAll(listeningRecordList);
		}

		// 병합 리스트 정렬
		mergedList.sort(
				Comparator.comparing(
						CustomerMiddleCardCommon::getDateForSort,
						Comparator.nullsLast(Comparator.reverseOrder())));

		return mergedList;
	}
}
