package com.hanahearing.domain;

import com.hanahearing.orders.dto.req.CreateOrdersPaymentReq;
import com.hanahearing.orders.dto.req.CreateOrdersReq;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class Orders {

	@Schema(description = "주문ID")
	private Long ordersId;

	@Schema(description = "주문 고유 코드") // 20250428_001
	private String orderCode;

	@Schema(description = "주문이 발생한 가맹점ID")
	private Integer franchiseId;


	@Schema(description = "주문을 처리한 매니저 식별자") // 담당자ID, 지점에서 본점으로 발주를 요청하는 유저 ID
	private Integer managerId;

	@Schema(description = "발주완료/입고완료/발주취소")
	// 발주 상태\nordered(1)-발주완료\nstocked(2)-입고완료\ncanceled(3)-발주취소
	private String status;

	@Schema(description = "주문 생성 일시")
	private LocalDateTime createdAt;

	@Schema(description = "주문 정보 수정 일시")
	private LocalDateTime updatedAt;

	@Schema(description = "주문 삭제 여부")
	private Boolean isDeleted;

	@Schema(description = "주문 삭제 일시")
	private LocalDateTime deletedAt;

	@Schema(description = "실제 주문이 발생한 날짜")
	private LocalDate ordersAt;

    @Schema(description = "주문처리일시")
    private LocalDateTime checkedAt;

    @Schema(description = "주문처리자")
    private Long checkedBy;

	public Orders(String orderCode, Integer franchiseId, Integer userId) {
		this.orderCode = orderCode;
		this.franchiseId = franchiseId;
		this.managerId = userId;
		this.status = "0";
		this.ordersAt = LocalDate.now();
	}

	public static Orders createOrders(String orderCode, Integer franchiseId, Integer userId,
			CreateOrdersReq req) {
		return new Orders(orderCode, franchiseId, userId);
	}

	public void updateOrdersStatus(CreateOrdersPaymentReq req) {
		if (req.getPaymentStatus().equals("F")) {
			this.status = "1";
		}
		if (req.getPaymentStatus().equals("C")) {
			this.status = "3";
		}
	}
}
