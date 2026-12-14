package com.hanahearing.incoming.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import com.hanahearing.domain.Inventory;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class UpdateIncomingReq {

	@Schema(description = "입고 id")
	private int incomingId;


	@Schema(description = "담당자 id")
	private int userId;

	private String remark;

	@Schema(description = "입고 일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate incomingDate;

	@Schema(description = "입고 품목 리스트")
	private List<Inventory> inventoryList;


}
