package com.hanahearing.tradestatement.dto;


import java.util.List;
import lombok.Data;

@Data
public class SearchTradeStatementRes {

	List<TradeStatementListData> list ;

	private int totalCount;

}
