package com.hanahearing.taxinvoice.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class IdDatePaginationReq {

	@Schema(description = "가맹점 id (9999 또는 -1: 전체 조회, 그 외: 해당 가맹점)", example = "0")

	private int franchiseId;

	@Schema(description = "페이지네이션 페이지 당 데이터 갯수", example = "10")

	private int limit = 10;

	@Schema(description = "페이지네이션 현재 페이지 번호", example = "1")

	private int pageNo = 1;

	@Schema(description = "시작 날짜(yyyy-MM-dd)")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	@JsonFormat(pattern = "yyyy-MM-dd")
	private LocalDate startDt;

	@Schema(description = "종료 날짜(yyyy-MM-dd)")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	@JsonFormat(pattern = "yyyy-MM-dd")
	private LocalDate endDt;

	@Schema(hidden = true)
	@JsonIgnore
	private String startDt2;

	@Schema(hidden = true)
	@JsonIgnore
	private String endDt2;

	@Schema(description = "정렬 컬럼 키(FE camelCase). 도메인 화이트리스트만 허용")
	private String sortBy;

	@Schema(description = "정렬 방향", example = "asc", allowableValues = {"asc", "desc"})
	private String sortDir;

	/** MyBatis ${orderBy} 용 — Service에서 ListSortUtils로 세팅 */
	@Schema(hidden = true)
	@JsonIgnore
	private String orderBy;

	@Schema(hidden = true)
	public int getOffset() {
		return (pageNo - 1) * limit;
	}

}
