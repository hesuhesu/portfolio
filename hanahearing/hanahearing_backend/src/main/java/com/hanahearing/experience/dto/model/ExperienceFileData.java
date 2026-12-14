package com.hanahearing.experience.dto.model;

import com.hanahearing.domain.CommonFiles;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@EqualsAndHashCode(callSuper = true)
@Schema(description = "체험 파일 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExperienceFileData extends CommonFiles {

	@Schema(description = "체험 파일 ID")
	private Long experienceFileId;

	@Schema(description = "체험 ID")
	private Long experienceId;

	@Schema(description = "생성일자")
	private LocalDate createdAt;

	@Schema(description = "파일 종류, ACCEPTANCE / IDCOPY")
	private String fileType;
}
