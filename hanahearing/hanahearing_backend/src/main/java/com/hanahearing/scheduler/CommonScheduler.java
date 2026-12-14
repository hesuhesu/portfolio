package com.hanahearing.scheduler;

import com.hanahearing.alert.service.AlertService;
import com.hanahearing.customer.service.CustomerService;
import com.hanahearing.domain.Customer;
import com.hanahearing.franchise.dto.FranchiseListRes;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;

@Configuration
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
public class CommonScheduler {

	private final FranchiseService franchiseService;
	private final AlertService alertService;
	private final CustomerService customerService;
	private final SmsScheduledService smsScheduledService;

	/**
	 * 평일 오전 06시 30분에 미납 가맹점의 가맹점주에게 미납 알림 발송
	 */
	@Scheduled(cron = "0 30 6 * * 1-5") // 평일 오전 06시 30분 (1=월요일, 5=금요일)
	public void schedulingUnpaidAlert() {
		List<FranchiseListRes> franchiseList = franchiseService.getAllFranchiseList(false);

		if (franchiseList != null && !franchiseList.isEmpty()) {
			List<Integer> franchiseIdList =
					franchiseList.stream().map(FranchiseListRes::getFranchiseId).toList();

			List<Integer> userIdList = alertService.getAlertTarget("U", franchiseIdList);
			alertService.createAlert(0, "U", "미납 알림", userIdList);
		}
	}

	/**
	 * 매일 자정 00시에 오늘 생일 고객에게 문자 세팅
	 */
	@Scheduled(cron = "0 0 0 * * *")
	public void schedulingBirthdaySms() {
		List<Customer> birthdayCustomerList = customerService.getCustomerTodayBirth();

		birthdayCustomerList.forEach(customer -> smsScheduledService.sendSmsByBirthday(
				customer.getCustomerId(), Long.valueOf(customer.getFranchiseId()), false));
	}
}
