package com.hanahearing.franchise.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class FranchiseContractInfo {

	private int franchiseId;

	private String centerName;

	private String name;

	private LocalDate birthDate;

	@Schema(description = "가맹계약서 작성상태 / 1.작성중, 2.아직불가, 3.작성완료")
	private String contractStatus;

	private String contractStatusName;

	private LocalDate contractDate;

	private String dDay;


}
