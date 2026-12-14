package com.hanahearing.franchise.dto;


import java.util.List;
import lombok.Data;

@Data
public class FranchiseContractRes {

	List<FranchiseContractInfo> list;

	private int totalCount;

}
