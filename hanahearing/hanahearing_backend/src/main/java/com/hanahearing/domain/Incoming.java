package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class Incoming {
	@Schema(description = "입고 고유 ID")
	private int incomingId;

	@Schema(description = "입고 일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate incomingDate;

	@Schema(description = "발주 id")
	private int ordersId;

	@Schema(description = "담당자 id")
	private int userId;

	@Schema(description = "입고번호")
	private String incomingCode;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "생성 일시", hidden = true)
	private LocalDateTime createdAt;


	@Schema(description = "주문번호", hidden = true)
	private String orderCode;


	@Schema(description = "담당자", hidden = true)
	private String charge;


	@Schema(description = "주문 일자", hidden = true)
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate orderDate;

	@Schema(description = "삭제 여부")
	private boolean isDeleted;

	@Schema(description = "가맹점 id")
	private Integer franchiseId;

	@Schema(description = "센터명")
	private String centerName;

	@Schema(description = "입고 품목 리스트")
	private List<Inventory> inventoryList;

}
