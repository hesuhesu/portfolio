package com.hanahearing.domain;

import com.hanahearing.board.dto.model.BoardFile;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class InquiryFile implements BoardFile {

	@Schema(description = "문의 첨부파일 ID")
	private Long inquiryFileId;

	@Schema(description = "문의 ID")
	private Integer inquiryId;

	@Schema(description = "파일 키")
	private String fileKey;

	@Schema(description = "파일 URL")
	private String fileUrl;

	@Schema(description = "원본 파일명")
	private String fileOrgname;

	@Schema(description = "생성 일자")
	private LocalDate createdAt;

	public InquiryFile(Integer inquiryId, String fileKey, String fileUrl, String fileOrgname) {
		this.inquiryId = inquiryId;
		this.fileKey = fileKey;
		this.fileUrl = fileUrl;
		this.fileOrgname = fileOrgname;
	}
}
