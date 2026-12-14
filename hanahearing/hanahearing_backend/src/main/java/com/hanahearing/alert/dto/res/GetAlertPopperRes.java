package com.hanahearing.alert.dto.res;

import com.hanahearing.domain.Alert;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class GetAlertPopperRes {

	@Schema(description = "알람 데이터 리스트")
	private List<Alert> alertDataList;
}
