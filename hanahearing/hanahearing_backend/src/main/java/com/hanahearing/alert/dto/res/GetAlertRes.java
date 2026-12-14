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
public class GetAlertRes {

	@Schema(description = "알람 데이터 리스트")
	private List<Alert> alertDataList;

	@Schema(description = "전체 사이즈")
	private Integer totalCount;

    @Schema(description = "읽지않은 메시지 수")
    private Integer unreadCount;
}
