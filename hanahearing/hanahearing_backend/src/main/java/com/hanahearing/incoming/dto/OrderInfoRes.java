package com.hanahearing.incoming.dto;


import com.hanahearing.domain.Inventory;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class OrderInfoRes {


	@Schema(description = "주문 품목 list")
	List<OrderItemRes> orderItemList;

	@Schema(description = "입고 품목 list")
	List<Inventory> pendingItemList;

}
