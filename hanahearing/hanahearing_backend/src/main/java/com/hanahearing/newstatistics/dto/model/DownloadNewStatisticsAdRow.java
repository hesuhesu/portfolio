package com.hanahearing.newstatistics.dto.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DownloadNewStatisticsAdRow {

	private String franchiseName;
	private String baseAt;
	private String channelName;
	private String platformName;
	private Long price;
}
