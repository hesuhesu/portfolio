package com.hanahearing.franchise.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class DeleteReq {



	private int id;

	@Schema(description = "삭제 여부 / true 삭제, false 정상")
	private Boolean isDeleted;

}
