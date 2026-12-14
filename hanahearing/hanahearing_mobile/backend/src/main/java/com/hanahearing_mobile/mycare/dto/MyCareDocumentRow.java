package com.hanahearing_mobile.mycare.dto;

import java.time.LocalDateTime;
import lombok.Data;

/** 문서함 UNION 조회 row — Mapper → Assembler */
@Data
public class MyCareDocumentRow {

	private String documentId;
	private String sourceType;
	private String fileOrgName;
	private String fileUrl;
	private String fileKey;
	private LocalDateTime registeredAt;
	private Long saleId;
}
