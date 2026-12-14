package com.hanahearing.product.dto.response;


import com.hanahearing.product.dto.ProductSaleHistoryItemData;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SaleHistoryResponse {

	List<ProductSaleHistoryItemData> list;

	private int totalCount;

}
