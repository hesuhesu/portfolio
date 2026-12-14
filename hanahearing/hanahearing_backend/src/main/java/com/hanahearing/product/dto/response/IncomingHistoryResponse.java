package com.hanahearing.product.dto.response;


import com.hanahearing.incoming.dto.IncomingHistoryData;
import java.util.List;
import lombok.Data;

@Data
public class IncomingHistoryResponse {

	List<IncomingHistoryData> list;

	private int totalCount;

}
