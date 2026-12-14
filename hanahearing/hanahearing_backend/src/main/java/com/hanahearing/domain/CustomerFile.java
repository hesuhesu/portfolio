package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class CustomerFile {

	@Schema(description = "고객 첨부파일 ID")
	private Long customerFileId;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "파일 키")
	private String fileKey;

	@Schema(description = "파일 URL")
	private String fileUrl;

	@Schema(description = "원본 파일명")
	private String fileOrgname;


	@Schema(description = "파일 유형 (1.프로필 사진, 2. 오디오그램, 3.이경사진 L, 4.이경사진 R, 5.파일)")
	private String fileType;

	@Schema(description = "생성 일자")
	private LocalDate createdAt;

	public CustomerFile(Long customerId, String fileKey,
			String fileUrl, String fileOrgname, String fileType) {
		this.customerId = customerId;
		this.fileKey = fileKey;
		this.fileUrl = fileUrl;
		this.fileOrgname = fileOrgname;
		this.fileType = fileType;
	}

}
