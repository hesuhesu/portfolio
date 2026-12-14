package com.hanahearing.domain;

import com.hanahearing.board.dto.model.BoardFile;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class ResourcesFile implements BoardFile {

	@Schema(description = "자료 첨부파일 ID")
	private Long resourcesFileId;

	@Schema(description = "자료 ID")
	private Integer resourcesId;

	@Schema(description = "파일 키")
	private String fileKey;

	@Schema(description = "파일 URL")
	private String fileUrl;

	@Schema(description = "원본 파일명")
	private String fileOrgname;

	@Schema(description = "생성 일자")
	private LocalDate createdAt;

	public ResourcesFile(Integer resourcesId, String fileKey, String fileUrl, String fileOrgname) {
		this.resourcesId = resourcesId;
		this.fileKey = fileKey;
		this.fileUrl = fileUrl;
		this.fileOrgname = fileOrgname;
	}
}
