package com.hanahearing.taxinvoice;


import com.hanahearing.domain.Orders;
import com.hanahearing.taxinvoice.dto.RegistTaxInvoiceReq;
import com.hanahearing.taxinvoice.service.TaxInvoiceService;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
public class TaxIssueScheduler {


	private TaxInvoiceService taxInvoiceService;

//	@Scheduled(cron = "0 0 4 * * *") // 매일 오전 4시 실행  (스케쥴러)
	public void autoIssueTaxInvoiceBySchedule() {
		LocalDate today = LocalDate.now();

		int issueDate = taxInvoiceService.getTaxIssueDate();

		// 익월 5일이 아닌 경우 실행 안 함
		if (today.getDayOfMonth() != issueDate) {
			log.info("오늘은 세금계산서 발행일이 아닙니다. ({})", today);
			return;
		}

		// 대상: 전달의 주문
		YearMonth targetMonth = YearMonth.now().minusMonths(1);
		LocalDate fromDate = targetMonth.atDay(1);
		LocalDate toDate = targetMonth.atEndOfMonth();

		log.info("자동 세금계산서 발행 시작 - 대상 주문 기간: {} ~ {}", fromDate, toDate);

		List<Orders> orders = taxInvoiceService.findOrdersBetweenDates(fromDate, toDate);

		for (Orders order : orders) {
			try {

				// 발행 요청 객체 생성 (영세/과세 분리)
				List<RegistTaxInvoiceReq> reqs = taxInvoiceService.convertOrdersToRegistTaxInvoiceReq(order);

				// 각 세금계산서별로 발행 실행
				for (RegistTaxInvoiceReq req : reqs) {
					int result = taxInvoiceService.registAndIssueTaxInvoice(req);
					String taxTypeDesc = (req.getTaxType() == 2) ? "(영세)" : "(과세)";
					log.info("✅ 세금계산서 자동 발행 성공 - 주문 ID: {}, 세금타입: {}, 결과: {}", 
							order.getOrdersId(), taxTypeDesc, result);
				}

			} catch (Exception e) {
				log.error("❌ 세금계산서 자동 발행 실패 - 주문 ID: {}", order.getOrdersId(), e);
			}
		}
	}

}
