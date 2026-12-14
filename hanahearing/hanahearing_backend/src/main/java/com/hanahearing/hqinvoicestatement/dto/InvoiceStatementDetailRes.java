package com.hanahearing.hqinvoicestatement.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import com.hanahearing.domain.HqInvoiceStatement;
import com.hanahearing.domain.HqInvoiceStatementItem;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class InvoiceStatementDetailRes {

	 private HqInvoiceStatement header;

	 private List<HqInvoiceStatementItem> items;

}
