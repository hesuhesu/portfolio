package com.hanahearing_mobile.point.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 기프트(쿠폰) 카탈로그 첨부 이미지 — `mo_gift_file` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GiftFile {

	private Long giftFileId;
	private Long giftId;
	// UUID
	private String fileKey;
	// 파일경로 /도매인명/YYYYMMDD/
	private String fileUrl;
	private String fileOrgname;
	private LocalDateTime createdAt;

	/** 클라이언트에 노출할 URL이 있는지 */
	public boolean hasFileUrl() {
		return fileUrl != null && !fileUrl.isBlank();
	}
}
