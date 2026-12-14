package com.hanahearing.board.service;

import static com.hanahearing.exception.handler.BoardExceptionHandler.validateAuthorizationDeleteInquiry;
import static com.hanahearing.exception.handler.BoardExceptionHandler.validateAuthorizationForInquiryComment;
import static com.hanahearing.exception.handler.BoardExceptionHandler.validateAuthorizationUpdateInquiry;
import static com.hanahearing.exception.handler.UserExceptionHandler.validateUserStatus;

import com.hanahearing.board.dto.model.BoardData;
import com.hanahearing.board.dto.model.CommentData;
import com.hanahearing.board.dto.req.CreateAndUpdateInquiryCommentReq;
import com.hanahearing.board.dto.req.CreateBoardReq;
import com.hanahearing.board.dto.req.FindInquiryReq;
import com.hanahearing.board.dto.req.UpdateBoardReq;
import com.hanahearing.board.dto.res.FindBoardRes;
import com.hanahearing.board.dto.res.GetInquiryDetailRes;
import com.hanahearing.board.mapper.BoardMapper;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.CommonFiles;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.Inquiry;
import com.hanahearing.domain.InquiryComment;
import com.hanahearing.domain.InquiryFile;
import com.hanahearing.domain.User;
import com.hanahearing.hqprocesshistory.service.HqProcessHistoryService;
import com.hanahearing.user.mapper.UserMapper;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@AllArgsConstructor
public class InquiryService {

	private final BoardMapper boardMapper;
	private final UserMapper userMapper;
	private final HqProcessHistoryService hqProcessHistoryService;

	private final String BOARD_UTIL_KEY = "inquiry";
	private final BoardUtil boardUtil;

	private static final Map<String, String> INQUIRY_LIST_SORT = Map.of(
			"title", ListSortUtils.text("i.title"),
			"authorName", ListSortUtils.text("u.name"),
			"createdAt", "i.created_at");

	// NOTE : franchiseId 조건 사용(9999)
	// 1대1 문의 목록 조회
	@Transactional(readOnly = true)
	public FindBoardRes findInquiry(FindInquiryReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				INQUIRY_LIST_SORT,
				"i.created_at DESC, i.inquiry_id DESC"));
		List<BoardData> boardDataList = boardMapper.findInquiryList(req);
		int totalCount = boardMapper.findInquiryListCount(req);

		// 전체 페이지 수 계산
		int totalPages = (totalCount + req.getLimit() - 1) / req.getLimit();

		return FindBoardRes.fromData(boardDataList, totalCount, totalPages, req.getPageNo(), req.getLimit());
	}

	// 1대1 문의 상세 조회
	@Transactional
	public GetInquiryDetailRes getInquiry(Integer inquiryId) {
		BoardData boardData = boardMapper.getInquiryDetail(inquiryId);
		List<CommonFiles> commonFilesList = boardMapper.findInquiryFileList(inquiryId);
		List<CommentData> commentDataList = boardMapper.findInquiryCommentList(inquiryId);
		boardMapper.updateInquiryViewCount(inquiryId);

		return GetInquiryDetailRes.fromData(boardData, commonFilesList, commentDataList);
	}

	// 1:1문의 작성
	@Transactional
	public Integer createInquiry(User user, Integer franchiseId, CreateBoardReq req) {
		Inquiry inquiry = new Inquiry(user.getUserId(), franchiseId, req.getTitle(), req.getContent());
		boardMapper.createInquiry(inquiry);

		boardUtil.createFiles(BOARD_UTIL_KEY, inquiry.getInquiryId(), franchiseId, req.getFileList());

		// TODO : 알림 생성?

		return inquiry.getInquiryId();
	}

	// 문의 업데이트
	@Transactional
	public Integer updateInquiry(User user, Integer franchiseId, Integer inquiryId,
			UpdateBoardReq req) {
		Inquiry inquiry = boardMapper.getInquiry(inquiryId);

		validateAuthorizationUpdateInquiry(inquiry.getAuthorId(), user);

		Inquiry newInquiry = req.toEntity(inquiry);
		boardMapper.updateInquiry(newInquiry);

		boardUtil.deleteFiles(BOARD_UTIL_KEY, req.getDeleteFileKeyList());

		boardUtil.createFiles(BOARD_UTIL_KEY, inquiryId, franchiseId, req.getFileList());

		return inquiryId;
	}

	// 문의 삭제
	@Transactional
	public void deleteInquiry(User user, Integer inquiryId) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		validateUserStatus(reqUser);
		Inquiry inquiry = boardMapper.getInquiry(inquiryId);
		validateAuthorizationDeleteInquiry(inquiry.getAuthorId(), reqUser);

		List<InquiryFile> deleteInquiryFileList = boardMapper.findInquiryFile(inquiryId);

		List<String> fileKeyList = deleteInquiryFileList.stream().map(InquiryFile::getFileKey)
				.toList();
		boardUtil.deleteFiles(BOARD_UTIL_KEY, fileKeyList);

		boardMapper.deleteInquiryCommentByInquiryId(inquiryId);

		boardMapper.deleteInquiry(inquiryId);
	}

	// 문의 댓글 작성
	@Transactional
	public Integer createInquiryComment(User user, CreateAndUpdateInquiryCommentReq req) {
		Integer franchiseId = req.getFranchiseId();
		Integer inquiryId = req.getInquiryId();
		Inquiry inquiry = boardMapper.getInquiry(inquiryId);

		List<Franchise> franchiseList = userMapper.findFranchiseByUser(user);
		List<Integer> franchiseIdList = franchiseList.stream()
				.map(Franchise::getFranchiseId)
				.toList();

		// NOTE : 권한 검사
		validateAuthorizationForInquiryComment(franchiseIdList, franchiseId, inquiry, user);

		InquiryComment inquiryComment = req.toEntity(inquiryId, user.getUserId());
		boardMapper.createInquiryComment(inquiryComment);

			// 본부 처리 내역
		hqProcessHistoryService.toHqProcessHistory(inquiry.getFranchiseId(), "4", user.getUserId(),
				Long.valueOf(inquiryId));

		return inquiryComment.getInquiryCommentId();
	}

	// 문의 댓글 업데이트
	@Transactional
	public Integer updateInquiryComment(User user, Integer inquiryCommentId,
			CreateAndUpdateInquiryCommentReq req) {
		InquiryComment inquiryComment = boardMapper.getInquiryComment(inquiryCommentId);

		validateAuthorizationUpdateInquiry(inquiryComment.getAuthorId(), user);

		InquiryComment newInquiryComment = req.toEntity(inquiryComment);
		boardMapper.updateInquiryComment(newInquiryComment);

		// 본부 처리 내역
		hqProcessHistoryService.toHqProcessHistory(req.getFranchiseId(), "4", user.getUserId(),
				Long.valueOf(req.getInquiryId()));

		return inquiryCommentId;
	}

	// 1대1 문의 댓글 삭제
	@Transactional
	public void deleteInquiryComment(User user, Integer inquiryCommentId) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		validateUserStatus(reqUser);
		InquiryComment inquiryComment = boardMapper.getInquiryComment(inquiryCommentId);
		validateAuthorizationDeleteInquiry(inquiryComment.getAuthorId(), reqUser);

		boardMapper.deleteInquiryComment(inquiryCommentId);
	}

}
