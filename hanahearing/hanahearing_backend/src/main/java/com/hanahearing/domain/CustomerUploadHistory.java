package com.hanahearing.domain;


import java.time.LocalDateTime;
import lombok.Data;

@Data
public class CustomerUploadHistory {

	private Long historyId;
	private String fileKey;
	private String originalName;
	private String savedName;
	private String contentType;
	private String filePath;    // "/customer/upload"
	private String fileUrl;     // "/files/customer/upload/{savedName}"
	private String status;      // REJECTED / OK / PARTIAL
	private Integer errorCount;
	private Integer warningCount;
	private String msg;         // ✅ FE 표시용 단일 메시지
	private Integer charge;
	private LocalDateTime createdAt;

}
