package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class CustomerConsultRecommendation {

	private Long recommendationId;
	private Long customerConsultId;
	private Integer sortOrder;

	private String brandModel;
	private String aiExplanation;
	private String recommendationText;
	private Double certainty;
	private Double distance;

	private String deleteFlag;
	private LocalDateTime regAt;
	private LocalDateTime modAt;

	@Schema(hidden = true)
	private Integer productId;

}
