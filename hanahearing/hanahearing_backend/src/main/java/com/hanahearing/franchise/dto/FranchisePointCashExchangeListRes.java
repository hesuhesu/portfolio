package com.hanahearing.franchise.dto;

import java.util.List;
import lombok.Data;

@Data
public class FranchisePointCashExchangeListRes {

	private List<FranchisePointCashExchangeInfo> list;

	private int totalCount;

}
