package com.hanahearing.hqprocesshistory.dto;


import com.hanahearing.domain.HqProcessHistory;
import java.util.List;
import lombok.Data;

@Data
public class SearchHqProcessHistoryRes {


	List<HqProcessHistory> list;

	private int totalCount;

}
