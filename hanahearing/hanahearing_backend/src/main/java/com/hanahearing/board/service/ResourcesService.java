package com.hanahearing.board.service;

import static com.hanahearing.exception.handler.UserExceptionHandler.validateUserOfHQRole;
import static com.hanahearing.exception.handler.UserExceptionHandler.validateUserStatus;

import com.hanahearing.board.dto.model.BoardData;
import com.hanahearing.board.dto.req.CreateBoardReq;
import com.hanahearing.board.dto.req.FindBoardReq;
import com.hanahearing.board.dto.req.UpdateBoardReq;
import com.hanahearing.board.dto.res.FindBoardRes;
import com.hanahearing.board.dto.res.GetBoardDetailRes;
import com.hanahearing.board.mapper.BoardMapper;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.CommonFiles;
import com.hanahearing.domain.Resources;
import com.hanahearing.domain.ResourcesFile;
import com.hanahearing.domain.User;
import com.hanahearing.user.mapper.UserMapper;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@AllArgsConstructor
public class ResourcesService {

	private final BoardMapper boardMapper;
	private final UserMapper userMapper;

	private final String BOARD_UTIL_KEY = "resources";
	private final BoardUtil boardUtil;

	private static final Map<String, String> RESOURCES_LIST_SORT = Map.of(
			"title", ListSortUtils.text("r.title"),
			"authorName", ListSortUtils.text("u.name"),
			"createdAt", "r.created_at",
			"viewCount", "r.view_count");

	// 자료실 목록 조회
	@Transactional(readOnly = true)
	public FindBoardRes findResourceList(FindBoardReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				RESOURCES_LIST_SORT,
				"r.created_at DESC, r.resources_id DESC"));
		List<BoardData> boardDataList = boardMapper.findResourcesList(req);
		int totalCount = boardMapper.findResourcesListCount(req);

		// 전체 페이지 수 계산
		int totalPages = (totalCount + req.getLimit() - 1) / req.getLimit();

		return FindBoardRes.fromData(boardDataList, totalCount, totalPages, req.getPageNo(), req.getLimit());
	}

	// 자료실 상세 조회
	@Transactional
	public GetBoardDetailRes getResourceDetail(Integer resourcesId) {
		BoardData boardData = boardMapper.getResourcesDetail(resourcesId);
		List<CommonFiles> commonFilesList = boardMapper.findResourcesFileList(resourcesId);
		boardMapper.updateResourcesViewCount(resourcesId);

		return GetBoardDetailRes.fromData(boardData, commonFilesList);
	}

	// 자료실 생성
	@Transactional
	public Integer createResource(@AuthenticationPrincipal User user, CreateBoardReq req) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		Integer userId = reqUser.getUserId();
		validateUserStatus(reqUser);
		validateUserOfHQRole(reqUser);

		Resources resources = new Resources(user.getUserId(), req.getTitle(), req.getContent());
		boardMapper.createResources(resources);

		boardUtil.createFiles(BOARD_UTIL_KEY, resources.getResourcesId(), userId, req.getFileList());

		return resources.getResourcesId();
	}

	// 자료실 업데이트
	@Transactional
	public Integer updateResource(@AuthenticationPrincipal User user, Integer resourcesId,
			UpdateBoardReq req) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		Integer userId = reqUser.getUserId();
		validateUserStatus(reqUser);
		validateUserOfHQRole(reqUser);

		Resources resources = boardMapper.getResources(resourcesId);

		Resources newResources = req.toEntity(resources);
		boardMapper.updateResources(newResources);

		boardUtil.deleteFiles(BOARD_UTIL_KEY, req.getDeleteFileKeyList());

		boardUtil.createFiles(BOARD_UTIL_KEY, resourcesId, userId, req.getFileList());

		return resourcesId;
	}

	// 자료실 삭제
	@Transactional
	public void deleteResource(@AuthenticationPrincipal User user, Integer resourcesId) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		validateUserStatus(reqUser);
		validateUserOfHQRole(reqUser);

		List<ResourcesFile> deletedResourcesFileList = boardMapper.findResourcesFile(resourcesId);
		List<String> fileKeyList = deletedResourcesFileList.stream().map(ResourcesFile::getFileKey)
				.toList();

		boardUtil.deleteFiles(BOARD_UTIL_KEY, fileKeyList);

		boardMapper.deleteResources(resourcesId);
	}
}
