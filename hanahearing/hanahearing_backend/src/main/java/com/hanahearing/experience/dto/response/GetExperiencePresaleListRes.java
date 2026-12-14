package com.hanahearing.experience.dto.response;

import com.hanahearing.experience.dto.model.ExperiencePresaleItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "체험 선결제상품 목록 응답")
public class GetExperiencePresaleListRes {

	private List<ExperiencePresaleItemData> data;
	private Integer total;
	private Integer page;
	private Integer size;
}
