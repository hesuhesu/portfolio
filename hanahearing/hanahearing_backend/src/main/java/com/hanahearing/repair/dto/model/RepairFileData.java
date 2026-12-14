package com.hanahearing.repair.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "수리 파일 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RepairFileData {

	@Schema(description = "수리 파일 ID")
	private Long repairFileId;

	@Schema(description = "수리 ID")
	private Integer repairId;

	@Schema(description = "UUID")
	private String fileKey;

	@Schema(description = "파일 경로(/도메인명/YYYYMMDD/)")
	private String fileUrl;

	@Schema(description = "원본파일명")
	private String fileOrgname;

	@Schema(description = "생성일자")
	private LocalDate createdAt;

	@Schema(description = "파일 종류, DELIVERY_SIGNATURE")
	private String fileType;
}
