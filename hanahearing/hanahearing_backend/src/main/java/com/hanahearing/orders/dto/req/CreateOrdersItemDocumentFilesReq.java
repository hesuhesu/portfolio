package com.hanahearing.orders.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@Data
public class CreateOrdersItemDocumentFilesReq {
    // NOTE : react.js에서 타입변환 실패 현상으로 인하여 변수명을 _를 추가해서 사용
    // 키 형식: "documentId_Lt" 또는 "documentId_Rt" (예: "107_Lt", "107_Rt")
    @Schema(description = "주문서 ID_방향 : 파일 맵", example = "")
    private Map<String, MultipartFile> ordersItemDocumentFileMap_;
}
