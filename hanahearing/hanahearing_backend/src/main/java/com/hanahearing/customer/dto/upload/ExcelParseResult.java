package com.hanahearing.customer.dto.upload;


import com.hanahearing.customer.dto.CustomerRegisterRequest;
import java.util.ArrayList;
import java.util.List;
import lombok.Data;

@Data
public class ExcelParseResult {

	private List<CustomerRegisterRequest> customers = new ArrayList<>();
	private List<ExcelWarning> warnings = new ArrayList<>();
	private List<ExcelRowError> errors = new ArrayList<>();

	private List<FailureRow> failures = new ArrayList<>();

}
