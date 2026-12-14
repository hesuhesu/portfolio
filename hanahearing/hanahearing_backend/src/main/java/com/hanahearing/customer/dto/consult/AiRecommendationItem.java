package com.hanahearing.customer.dto.consult;


import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class AiRecommendationItem {

	@JsonProperty("product")
	private String product;


	@JsonProperty("brand_model")
	private String brandModel;

	private String explanation;

	@JsonProperty("ai_explanation")
	private String aiExplanation;

	@JsonProperty("recommendation_text")
	private String recommendationText;

	private Double distance;
	private Double certainty;

}
