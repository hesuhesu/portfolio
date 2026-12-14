package com.hanahearing.customer.dto.consult;


import java.util.List;
import lombok.Data;

@Data
public class AiRecommendationRes {

	private String query;
	private List<AiRecommendationItem> results;

}
