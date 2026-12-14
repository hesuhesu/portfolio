package com.hanahearing.sale.dto.request;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 결제일시 수정 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateSalePaymentPayDateReq {

	@Schema(description = "결제 히스토리 ID")
	@NotNull(message = "결제 ID가 없습니다.")
	@Positive
	private Long salesPurchaseHistoryId;

	@Schema(description = "결제 일시")
	@JsonDeserialize(using = LocalDateTimeNullDeserializer.class)
	private LocalDateTime modifiedPayDate;

	public static class LocalDateTimeNullDeserializer
			extends JsonDeserializer<LocalDateTime> {

		private static final DateTimeFormatter FORMATTER =
				DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

		@Override
		public LocalDateTime deserialize(
				JsonParser p,
				DeserializationContext ctxt
		) throws IOException {

			String value = p.getText();

			if (value == null || value.trim().isEmpty()) {
				return null;
			}

			try {
				return LocalDateTime.parse(value, FORMATTER);
			} catch (Exception e) {
				return null;
			}
		}
	}
}
