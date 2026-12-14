package com.hanahearing.board.dto.req;

import lombok.Data;

@Data
public class FindInquiryReq extends FindBoardReq {

	private Integer franchiseId;

	private Integer userId;

	public static void addFranchiseId(Integer franchiseId, FindInquiryReq req) {
		req.setFranchiseId(franchiseId);
	}
}
