package com.hanahearing.board.service;

import static com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;

import com.hanahearing.board.dto.model.BoardFile;
import com.hanahearing.board.mapper.BoardMapper;
import com.hanahearing.domain.InquiryFile;
import com.hanahearing.domain.NoticesFile;
import com.hanahearing.domain.ResourcesFile;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class BoardUtil {

	private final BoardMapper boardMapper;

	public void createFiles(String boardType, Integer parentId, Integer directoryId,
			List<MultipartFile> paramFileList) {
		if (paramFileList != null && !paramFileList.isEmpty()) {
			boolean isNotices = boardType.equals("notices");
			boolean isResources = boardType.equals("resources");
			boolean isInquiry = boardType.equals("inquiry");

			if (!isNotices && !isResources && !isInquiry) {
				throw new CommonException(ExceptionCode.SAVE_FILE_FAILED);
			}

			// 파일 물리적으로 저장 후 DB 저장
			if (isNotices) {
				List<NoticesFile> fileList = new ArrayList<>();
				for (MultipartFile file : paramFileList) {
					String key = UUID.randomUUID().toString();

					saveFile(key, file, getFileUrl(boardType, directoryId));
					fileList.add(new NoticesFile(parentId, key, getFileUrl(boardType, directoryId),
							file.getOriginalFilename()));
				}

				boardMapper.createNoticesFile(fileList);
			} else if (isResources) {
				List<ResourcesFile> fileList = new ArrayList<>();
				for (MultipartFile file : paramFileList) {
					String key = UUID.randomUUID().toString();

					saveFile(key, file, getFileUrl(boardType, directoryId));
					fileList.add(new ResourcesFile(parentId, key, getFileUrl(boardType, directoryId),
							file.getOriginalFilename()));
				}

				boardMapper.createResourcesFile(fileList);
			} else {
				List<InquiryFile> fileList = new ArrayList<>();
				for (MultipartFile file : paramFileList) {
					String key = UUID.randomUUID().toString();

					saveFile(key, file, getFileUrl(boardType, directoryId));
					fileList.add(new InquiryFile(parentId, key, getFileUrl(boardType, directoryId),
							file.getOriginalFilename()));
				}

				boardMapper.createInquiryFile(fileList);
			}
		}
	}

	public void deleteFiles(String boardType, List<String> paramFileKeyList) {
		if (paramFileKeyList != null && !paramFileKeyList.isEmpty()) {
			boolean isNotices = boardType.equals("notices");
			boolean isResources = boardType.equals("resources");
			boolean isInquiry = boardType.equals("inquiry");

			if (!isNotices && !isResources && !isInquiry) {
				throw new CommonException(ExceptionCode.DELETE_FILE_FAILED);
			}

			List<? extends BoardFile> fileList;
			if (isNotices) {
				fileList = boardMapper.getNoticesFileByKeyList(paramFileKeyList);
			} else if (isResources) {
				fileList = boardMapper.getResourcesFileByKeyList(paramFileKeyList);
			} else {
				fileList = boardMapper.getInquiryFileByKeyList(paramFileKeyList);
			}

			// 파일 물리적으로 삭제
			for (BoardFile boardFile : fileList) {
				deleteFile(boardFile.getFileKey(), boardFile.getFileOrgname(), boardFile.getFileUrl());
			}

			// DB 삭제
			if (isNotices) {
				boardMapper.deleteNoticesFilesByKey((List<NoticesFile>) fileList);
			} else if (isResources) {
				boardMapper.deleteResourcesFilesByKey((List<ResourcesFile>) fileList);
			} else {
				boardMapper.deleteInquiryFilesByKey((List<InquiryFile>) fileList);
			}
		}
	}
}
