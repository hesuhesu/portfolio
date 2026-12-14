package com.hanahearing.customer.dto.merge;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class CustomerDuplicateInfoRes {

	private Long customerId;

	@Schema(description = "고객 이름")
	private String customerName;
	private String customerAlias;

	@Schema(description = "번호")
	private String phoneNumber;

	@Schema(description = "중복된 이름 또는 번호")
	private String groupKey;

	@Schema(description = "등록일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDateTime createdAt;

	@Schema(description = "생년월일")
	private String birth;

	@Schema(description = "담당자명")
	private String chargeName;
}
