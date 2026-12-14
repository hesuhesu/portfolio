package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class CustomerConsult {

	private Long customerConsultId;
	private Long customerId;

	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate examDate;

	private String customerAge;
	private String customerGender;
	private String mainComplaint;
	private String occupationEnvironment;
	private String previousExperience;
	private String specialNotes;
	private String hearingFindings;

	private Integer resultCount;
	private String deleteFlag;
	private LocalDateTime regAt;
	private LocalDateTime modAt;


	List<CustomerConsultRecommendation> detailList;

	@Schema(description = "제목", hidden = true)
	private String title;



}
