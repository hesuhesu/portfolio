package com.hanahearing.incentive.dto;


import java.util.List;
import lombok.Data;

@Data
public class IncentiveRes {

	List<IncentiveListData> list;

	private int totalCount;

}
