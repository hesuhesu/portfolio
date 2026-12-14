package com.hanahearing_mobile.myhearing.dto.response;

import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 청취기록(EMA) 월간 리포트 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MonthlyReportResponse {

	private String yearMonth;
	private BestAchievement bestAchievement;
	private AdaptationSummary adaptationSummary;
	private SpeechUnderstandingResponse speechUnderstanding;
	private List<GroupedMetric> environmentSatisfaction;
	private List<GroupedMetric> activityUnderstanding;
	private List<TimeSlotWear> timeSlotWear;
	private List<RankedCount> discomfortTop;
	private List<Badge> badges;
	private List<String> insights;

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class BestAchievement {
		private String label;
		private String valueText;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class AdaptationSummary {
		private Integer wearingRatePercent;
		private Double satisfactionAvg;
		private Double understandingAvg;
		private Double effortAvg;
		private Integer totalRecords;
		private Integer wearingRecords;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class GroupedMetric {
		private String label;
		private Double score;
		private Integer count;
		private Integer barPercent;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class TimeSlotWear {
		private Integer dailySequence;
		private String label;
		private Integer wearingCount;
		private Integer barPercent;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class RankedCount {
		private String label;
		private Integer count;
		private Integer barPercent;
	}

	@Data
	@Builder
	@NoArgsConstructor
	@AllArgsConstructor
	public static class Badge {
		private String code;
		private String title;
		private String description;
		private boolean achieved;
	}
}
