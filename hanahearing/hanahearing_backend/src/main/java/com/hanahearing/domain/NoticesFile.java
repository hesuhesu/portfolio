package com.hanahearing.domain;

import com.hanahearing.board.dto.model.BoardFile;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
public class NoticesFile implements BoardFile {

	@Schema(description = "공지사항 첨부파일 ID")
	private Long noticesFileId;

	@Schema(description = "공지사항 ID")
	private Integer noticesId;

	@Schema(description = "파일 키")
	private String fileKey;

	@Schema(description = "파일 URL")
	private String fileUrl;

	@Schema(description = "원본 파일명")
	private String fileOrgname;

	@Schema(description = "생성 일자")
	private LocalDate createdAt;

	public NoticesFile(Integer noticesId, String fileKey, String fileUrl, String fileOrgname) {
		this.noticesId = noticesId;
		this.fileKey = fileKey;
		this.fileUrl = fileUrl;
		this.fileOrgname = fileOrgname;
	}
}
