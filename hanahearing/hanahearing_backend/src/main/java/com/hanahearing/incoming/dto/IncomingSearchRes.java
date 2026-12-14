package com.hanahearing.incoming.dto;


import java.util.List;
import lombok.Data;

@Data
public class IncomingSearchRes {

	List<IncomingListRes> list;

	int totalCount;



}
