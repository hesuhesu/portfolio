package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class UserFile {

	@Schema(description = "고객 첨부파일 ID")
	private Long userFileId;

	@Schema(description = "고객 ID")
	private Long userId;

	@Schema(description = "파일 키")
	private String fileKey;

	@Schema(description = "파일 URL")
	private String fileUrl;

	@Schema(description = "원본 파일명")
	private String fileOrgname;


	@Schema(description = "파일 유형 (1.서명)")
	private String fileType;

	@Schema(description = "생성 일자")
	private LocalDate createdAt;

	public UserFile(Long userId, String fileKey, String fileUrl, String fileOrgname, String fileType) {
		this.userId = userId;
		this.fileKey = fileKey;
		this.fileUrl = fileUrl;
		this.fileOrgname = fileOrgname;
		this.fileType = fileType;
	}

}
