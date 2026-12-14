package com.hanahearing.orders.service;

import com.hanahearing.account.deposit.dto.DepositSpendRequest;
import com.hanahearing.account.deposit.service.DepositService;
import com.hanahearing.account.postpaid.mapper.PostpaidMapper;
import com.hanahearing.account.postpaid.service.PostpaidService;
import com.hanahearing.alert.service.AlertService;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.Orders;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.hqinvoice.service.HqInvoiceService;
import com.hanahearing.orders.dto.req.CreateOrdersPaymentReq;
import com.hanahearing.orders.dto.req.OrderDepositPaymentReq;
import com.hanahearing.orders.dto.res.OrderDepositPaymentRes;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.taxinvoice.service.TaxInvoiceService;
import java.math.BigDecimal;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderDepositPaymentService {

	private final DepositService depositService;
	private final OrdersService ordersService;
	private final TaxInvoiceService taxInvoiceService;
	private final OrdersMapper ordersMapper;
	private final PostpaidService postpaidService;
	private final HqInvoiceService hqInvoiceService;
	private final PostpaidMapper postpaidMapper;
	private final FranchiseMapper franchiseMapper;
	private final AlertService alertService;


	@Transactional
	public OrderDepositPaymentRes processDepositPayment(User user, OrderDepositPaymentReq request) {
		log.info("예치금 결제 통합 처리 시작 - franchiseId: {}, ordersId: {}, amount: {}",
				request.getFranchiseId(), request.getOrdersId(), request.getPaymentAmount());

		try {
			// Step 0: 가맹점 코드 조회 (직영점 여부 판단)
			Franchise franchise = franchiseMapper.getFranchiseDetail(request.getFranchiseId().intValue());
			if (franchise == null) {
				throw new CommonException(ExceptionCode.NO_FRANCHISE_DATA);
			}
			boolean isHQ = "hh".equalsIgnoreCase(franchise.getFranchiseCode());

			// Step 1: 주문 정보 조회 및 검증
			Orders order = ordersMapper.getOrdersById(request.getOrdersId());
			if (order == null) {
				throw new CommonException(ExceptionCode.ORDERS_NOT_FOUND);
			}
			if (!order.getFranchiseId().equals(request.getFranchiseId().intValue())) {
				throw new CommonException(ExceptionCode.ORDERS_FRANCHISE_MISMATCH);
			}

			// Step 2: (직영점이 아니면) 2개월 이전 미납 존재 여부 확인
			if (!isHQ) {
				boolean hasOverdueUnpaid = postpaidMapper.existsOverdueUnpaidByFranchise(
						request.getFranchiseId().intValue(), 2);
				if (hasOverdueUnpaid) {
					throw new CommonException(ExceptionCode.OVERDUE_UNPAID_EXISTS);
				}
			} else {
				log.info("직영점(hh) 프리패스: 미납 체크 건너뜀");
			}

			// Step 3: 예치금 잔액 확인/차감 (직영점은 스킵)
			Long depositTransactionId = null;
			BigDecimal currentBalance = getCurrentBalance(request.getFranchiseId());

			if (!isHQ) {
				DepositSpendRequest depositSpendRequest = DepositSpendRequest.forOrder(
						request.getFranchiseId(),
						request.getPaymentAmount().longValue(),
						request.getUserId(),
						request.getOrdersId(),
						request.isIssueTaxInvoice()
				);
				depositTransactionId = depositService.spendDeposit(depositSpendRequest);
				log.info("예치금 차감 완료 - depositTransactionId: {}", depositTransactionId);

				// 차감 후 최신 잔액 반영
				currentBalance = getCurrentBalance(request.getFranchiseId());
			} else {
				log.info("직영점(hh) 프리패스: 예치금 차감 건너뜀 (잔액 변경 없음)");
			}

			// Step 4: 주문 결제 기록 생성
			CreateOrdersPaymentReq paymentReq = CreateOrdersPaymentReq.forDepositPayment(
					request.getPaymentAmount(),
					currentBalance,
					request.isIssueTaxInvoice()
			);
			Long paymentId = ordersService.createOrdersPayment(
					user, request.getOrdersId(), paymentReq, request.getFranchiseId().intValue()
			);
			log.info("주문 결제 기록 생성 완료 - paymentId: {}", paymentId);

			// 본부 사용자 전체에게 주문 알림 생성
			List<Integer> userList = alertService.getAlertTarget("O");
			alertService.createAlert(request.getOrdersId().intValue(), "O", "신규 주문 등록", userList,
					franchise.getFranchiseId());

			// TODO: 후입금 데이터 삽입

//            createEarMoldInvoicesForOrder(request.getOrdersId(), request.getFranchiseId());

//             Step 4: 세금계산서 발행 (옵션)
			String taxInvoiceNo = null;
//            if (request.isIssueTaxInvoice()) {
//                try {
//                    List<RegistTaxInvoiceReq> taxInvoiceReqs = taxInvoiceService.convertOrdersToRegistTaxInvoiceReq(order);
//                    StringBuilder taxInvoiceNumbers = new StringBuilder();
//                    int totalResults = 0;
//
//                    // 영세/과세 분리된 세금계산서 각각 발행
//                    /*for (RegistTaxInvoiceReq taxInvoiceReq : taxInvoiceReqs)    {
//                        int result = taxInvoiceService.registAndIssueTaxInvoice(taxInvoiceReq);
//
//
//                        if (result > 0) {
//                            totalResults += result;
//                            if (!taxInvoiceNumbers.isEmpty()) {
//                                taxInvoiceNumbers.append(",");
//                            }
//                            String taxTypeDesc = (taxInvoiceReq.getTaxType() == 2) ? "(영세)" : "(과세)";
//                            taxInvoiceNumbers.append(result).append(taxTypeDesc);
//                        }
//                        log.info("세금계산서 발행 완료 - taxType: {}, result: {}", taxInvoiceReq.getTaxType(), result);
//                    }*/
//
//                    if (totalResults > 0) {
//                        taxInvoiceNo = taxInvoiceNumbers.toString();
//                        // OrdersPayment에 세금계산서 번호 업데이트
//                        updatePaymentTaxInvoiceNo(paymentId, taxInvoiceNo);
//                        log.info("전체 세금계산서 발행 완료 - taxInvoiceNo: {}", taxInvoiceNo);
//                    }
//                } catch (Exception e) {
//                    log.error("세금계산서 발행 실패 - ordersId: {}", request.getOrdersId(), e);
//                    // 세금계산서 발행 실패 시 전체 트랜잭션 롤백
//                    throw new CommonException(ExceptionCode.ORDERS_TAX_INVOICE_ISSUE_FAILED);
//                }
//            }

			// Step 5: 응답 생성
			return OrderDepositPaymentRes.builder()
					.ordersId(request.getOrdersId())
					.paymentId(paymentId)
					.depositTransactionId(depositTransactionId)
					.remainingDeposit(getCurrentBalance(request.getFranchiseId()))
					.taxInvoiceIssued(request.isIssueTaxInvoice() ? "Y" : "N")
					.taxInvoiceNo(taxInvoiceNo)
					.paymentStatus("F")
					.paymentMethod("D")
					.paymentAmount(request.getPaymentAmount())
					.build();

		} catch (CommonException e) {
			log.error("예치금 결제 처리 실패 - ordersId: {}, error: {}", request.getOrdersId(), e.getMessage());
			throw e;
		} catch (Exception e) {
			log.error("예치금 결제 처리 중 예외 발생 - ordersId: {}", request.getOrdersId(), e);
			throw new CommonException(ExceptionCode.DEPOSIT_PAYMENT_FAILED);
		}
	}


	private Integer mapTaxType(String code) {
		if (code == null) {
			return null;      // DB가 nullable이면 null 허용
		}
		switch (code) {
			case "T":
				return 1; // 과세
			case "Z":
				return 2; // 영세
			default:
				return 1; // 알 수 없는 코드 → 정책에 따라 1로 강제도 가능
		}
	}

//	@Transactional
//	public void createEarMoldInvoicesForOrder(Long ordersId,
//			Long franchiseId) {
//
//		List<GetEarMoldRes> items = ordersMapper.findEarMoldItemsByOrdersId(ordersId);
//		if (items == null || items.isEmpty()) {
//			return;
//		}
//
//		for (GetEarMoldRes it : items) {
//			HqInvoiceReq inv = new HqInvoiceReq();
//			inv.setFranchiseId(Math.toIntExact(franchiseId));
//			inv.setType("1"); // 주문
//
//			// (선택) 브랜드명 조인/변환 로직이 있으면 적용
//			inv.setBrand(it.getPlatformName());
//			inv.setContent(it.getProductName());
//			inv.setQuantity(it.getQuantity());
//			inv.setAmount(it.getPurchaseTotalPrice());
//			inv.setInvoiceDate(LocalDate.now());
//			inv.setOrdersId(ordersId);
//			inv.setDirectInsertFlag(false);
//
//			// 세금계산서 유형
//			inv.setTaxType(mapTaxType(it.getTaxType()));
//
//			hqInvoiceService.insertHqInvoice(inv);
//		}
//	}

	private BigDecimal getCurrentBalance(Long franchiseId) {
		Long balance = depositService.getDepositBalance(franchiseId.intValue());
		return balance != null ? BigDecimal.valueOf(balance) : BigDecimal.ZERO;
	}

	private void updatePaymentTaxInvoiceNo(Long paymentId, String taxInvoiceNo) {
		try {
			ordersMapper.updateOrdersPaymentTaxInvoiceNo(paymentId, taxInvoiceNo);
			log.info("결제 기록에 세금계산서 번호 업데이트 완료 - paymentId: {}, taxInvoiceNo: {}", paymentId,
					taxInvoiceNo);
		} catch (Exception e) {
			log.error("결제 기록 세금계산서 번호 업데이트 실패 - paymentId: {}, taxInvoiceNo: {}", paymentId, taxInvoiceNo,
					e);
			// 세금계산서 번호 업데이트 실패는 치명적이지 않으므로 예외를 던지지 않음
			// 단, 로그로 남겨서 추후 수동 처리 가능하도록 함
		}
	}
}
