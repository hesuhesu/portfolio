package com.hanahearing.sale.dto.model;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "판매 수정 Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateSaleBasicData {

	@Schema(description = "판매 ID")
	@NotNull(message = "판매 ID가 없습니다.")
	@Min(value = 1, message = "판매 ID가 없습니다.")
	private Long saleId;

	// 프론트가 "yyyy-MM-dd HH:mm:ss" (공백 구분자) 로 전송 → ISO-8601 기본값과 호환되도록 명시
	@Schema(description = "판매일")
	@NotNull(message = "판매일을 입력해주세요.")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime saleDate;

	@Schema(description = "인도예정일")
	private LocalDate deliveryDate;

	@Schema(description = "코멘트")
	private String comment;
}
