package com.hanahearing.customer.dto.consult;


import lombok.Data;

@Data
public class ConsultRecommendationRes {
	private String brandModel;
	private String aiExplanation;
	private String recommendationText;
	private Double certainty;
	private Double distance;


}
