package com.hanahearing.board.dto.model;

import java.time.LocalDate;

public interface BoardFile {

	String getFileKey();

	String getFileUrl();

	String getFileOrgname();

	LocalDate getCreatedAt();
}
