package com.hanahearing.board.service;

import static com.hanahearing.exception.handler.UserExceptionHandler.validateUserOfHQRole;
import static com.hanahearing.exception.handler.UserExceptionHandler.validateUserStatus;

import com.hanahearing.alert.mapper.AlertMapper;
import com.hanahearing.alert.service.AlertService;
import com.hanahearing.board.dto.model.BoardData;
import com.hanahearing.board.dto.model.ConfirmerData;
import com.hanahearing.board.dto.model.FranchiseConfirmationData;
import com.hanahearing.board.dto.model.NoticesCommentData;
import com.hanahearing.board.dto.req.*;
import com.hanahearing.board.dto.res.FindBoardRes;
import com.hanahearing.board.dto.res.GetAuthForCreateNoticeRes;
import com.hanahearing.board.dto.res.GetBoardDetailRes;
import com.hanahearing.board.dto.res.GetNoticesCommentRes;
import com.hanahearing.board.enums.NoticeTargetBrand;
import com.hanahearing.board.mapper.BoardMapper;
import com.hanahearing.board.policy.NoticeAccessPolicy;
import com.hanahearing.board.policy.NoticeTargetBrandPolicy;
import com.hanahearing.common.utils.FranchiseCodeUtils;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.domain.*;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.user.mapper.UserMapper;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@AllArgsConstructor
@Slf4j
public class NoticesService {
    /*
    NOTE : 자료실과 공지사항은 본점만 create update delete가능
    NOTE : 가맹점은 조회만 가능
    NOTE : 목록 조회는 공지사항 자료실과 같은 디자인 및 로직으로 진행
    NOTE : NEW 기능이 있는데, 알림으로 대체 가능한 지에 대해서 이야기 진행 중
    */

	private final BoardMapper boardMapper;
	private final UserMapper userMapper;

	private final AlertService alertService;
	private final FranchiseMapper franchiseMapper;
	private final AlertMapper alertMapper;

	private final NoticeAccessPolicy noticeAccessPolicy;
	private final NoticeTargetBrandPolicy noticeTargetBrandPolicy;

	private final String BOARD_UTIL_KEY = "notices";
	private final BoardUtil boardUtil;

	// 확인/미확인 가맹점 수 — BoardMapper.xml findNoticesList SELECT 서브쿼리와 동일 표현식
	private static final String NOTICE_CONFIRMED_COUNT_EXPR =
			"(SELECT COUNT(DISTINCT uf.franchise_id) FROM alert a"
					+ " JOIN \"user\" u2 ON a.user_id = u2.user_id"
					+ " JOIN user_franchise uf ON u2.user_id = uf.user_id"
					+ " JOIN franchise f2 ON f2.franchise_id = uf.franchise_id"
					+ " WHERE a.ref_type = 'N' AND a.ref_id = n.notices_id AND a.is_read = true"
					+ " AND ((n.exclude_staff = true AND u2.role = '2') OR (COALESCE(n.exclude_staff, false) = false AND u2.role IN ('2', '3')))"
					+ " AND COALESCE(u2.is_board_excluded, false) = false AND uf.franchise_id != 9999"
					+ " AND f2.is_deleted = false"
					+ " AND (COALESCE(n.target_brand, 'ALL') = 'ALL' OR f2.franchise_brand = n.target_brand))";
	private static final String NOTICE_UNCONFIRMED_COUNT_EXPR =
			"((SELECT COALESCE(COUNT(DISTINCT f.franchise_id), 0) FROM franchise f"
					+ " WHERE f.is_deleted = false AND f.franchise_id != 9999"
					+ " AND (COALESCE(n.target_brand, 'ALL') = 'ALL' OR f.franchise_brand = n.target_brand))"
					+ " - " + NOTICE_CONFIRMED_COUNT_EXPR + ")";

	private static final Map<String, String> NOTICE_LIST_SORT = Map.of(
			"title", ListSortUtils.text("n.title"),
			"category", ListSortUtils.text("n.category"),
			"targetBrand", ListSortUtils.text("n.target_brand"),
			"confirmedCount", NOTICE_CONFIRMED_COUNT_EXPR,
			"unconfirmedCount", NOTICE_UNCONFIRMED_COUNT_EXPR,
			"authorName", ListSortUtils.text("u.name"),
			"createdAt", "n.created_at");

	// 공지사항 목록 조회
	@Transactional(readOnly = true)
	public FindBoardRes findNotices(FindBoardReq req, User user) {
		// 공지사항 차단 정책: notices 페이지(목록/상세/미읽음) 조회를 차단합니다.
		if (noticeAccessPolicy.isBlocked(user)) {
			return FindBoardRes.builder()
					.boardDataList(java.util.Collections.emptyList())
					.totalCount(0)
					.totalPages(0)
					.pageNo(req.getPageNo())
					.limit(req.getLimit())
					.build();
		}

		// 요청 사용자의 role 정보를 req에 설정
		if (user != null) {
			User reqUser = userMapper.getUserInfo(user.getUserId());
			req.setUserRole(reqUser.getRole());
			// 가맹 사용자 목록 가시성: target_brand 필터용
			if (!"1".equals(reqUser.getRole())) {
				req.setViewerUserId(reqUser.getUserId());
			}
		}

		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				NOTICE_LIST_SORT,
				"n.created_at DESC, n.notices_id DESC"));

		List<BoardData> boardDataList = boardMapper.findNoticesList(req);
		int totalCount = boardMapper.findNoticesListCount(req);

		// 전체 페이지 수 계산
		int totalPages = (totalCount + req.getLimit() - 1) / req.getLimit();

		return FindBoardRes.fromData(boardDataList, totalCount, totalPages, req.getPageNo(), req.getLimit());
	}

	// 공지사항 상세 조회
	@Transactional
	public GetBoardDetailRes getNoticesDetail(User user, Integer noticesId) {
		// 차단 대상은 상세 조회 결과를 비웁니다.
		if (noticeAccessPolicy.isBlocked(user)) {
			return GetBoardDetailRes.fromData(null, java.util.Collections.emptyList());
		}

		BoardData boardData = boardMapper.getNoticesDetail(noticesId);
		if(boardData == null) {
			log.warn("getNoticesDetail 에러 [boardData null임] - user : {}, noticesId : {}", user.getUserId(), noticesId);
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY, " 이미 삭제되었거나 존재하지 않는 게시글입니다.");
		}
		List<CommonFiles> commonFilesList = boardMapper.findNoticesFileList(noticesId);
		boardMapper.updateNoticesViewCount(noticesId);

		User reqUser = (user != null) ? userMapper.getUserInfo(user.getUserId()) : null;
		if(boardData.getExcludeStaff() == true && user.getRole().equals("3")) {
			log.warn("getNoticesDetail 에러 [가맹점 직원 제외 포함되어있음] - user : {}, noticesId : {}", user.getUserId(), noticesId);
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION, " 가맹점 직원 제외된 게시글 입니다.");
		}

		// 가맹 사용자: 대상 가맹구분과 소속 브랜드가 맞지 않으면 상세 불가
		if (reqUser != null && !"1".equals(reqUser.getRole())
				&& !noticeTargetBrandPolicy.canView(reqUser.getUserId(), boardData.getTargetBrand())) {
			log.warn("getNoticesDetail 에러 [대상 가맹구분 불일치] - user : {}, noticesId : {}, targetBrand : {}",
					user.getUserId(), noticesId, boardData.getTargetBrand());
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION, " 해당 공지사항의 대상 가맹구분이 아닙니다.");
		}

		String targetBrandCode = NoticeTargetBrand.toCode(boardData.getTargetBrand());

		// 본부(role=1)만 확인/미확인 가맹점 목록 조회
		if (reqUser != null && "1".equals(reqUser.getRole())) {
			// 1. 대상 브랜드에 해당하는 활성 가맹점 조회
			List<FranchiseConfirmationData> allFranchises =
					franchiseMapper.findAllActiveFranchises(targetBrandCode);

			// 2. 확인 가맹점 조회 (alert 테이블 기준, 대상 브랜드 필터)
			List<FranchiseConfirmationData> confirmedList =
					alertMapper.findConfirmedFranchiseListByNoticesId(noticesId, targetBrandCode);

			// 3. 확인자 목록 조회 후 가맹점별로 그룹핑
			List<ConfirmerData> allConfirmers =
					alertMapper.findAllConfirmersByNoticesId(noticesId, targetBrandCode);
			Map<Integer, List<ConfirmerData>> confirmersByFranchise =
					allConfirmers.stream()
							.collect(Collectors.groupingBy(
									ConfirmerData::getFranchiseId));

			// 4. 확인 가맹점에 확인자 목록 추가
			confirmedList.forEach(franchise -> {
				franchise.setConfirmers(
						confirmersByFranchise.getOrDefault(franchise.getFranchiseId(), java.util.Collections.emptyList())
				);
			});

			// 5. 미확인 가맹점 계산 (대상 가맹점 - 확인 가맹점)
			Set<Integer> confirmedFranchiseIds = confirmedList.stream()
					.map(FranchiseConfirmationData::getFranchiseId)
					.collect(Collectors.toSet());

			List<FranchiseConfirmationData> unconfirmedList = allFranchises.stream()
					.filter(franchise -> !confirmedFranchiseIds.contains(franchise.getFranchiseId()))
					.collect(Collectors.toList());

			return GetBoardDetailRes.fromData(boardData, commonFilesList, confirmedList, unconfirmedList);
		}

		// 가맹점 사용자(role=2,3)인 경우 공지사항 읽음 처리
		if (reqUser != null && !"1".equals(reqUser.getRole())) {
			alertMapper.updateAlertReadByNoticesAndUser(noticesId, reqUser.getUserId());
		}

		return GetBoardDetailRes.fromData(boardData, commonFilesList);
	}

	// 공지사항 작성
	@Transactional
	public Integer createNotices(User user, CreateBoardReq req) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		Integer userId = reqUser.getUserId();
		if(user.getRole().equals("1")) {
			validateUserStatus(reqUser);
			validateUserOfHQRole(reqUser);
		}
		else {
			if(req.getFranchiseId() == null) {
				log.warn("createNotices 에러 [가맹점 ID가 null로 들어옴] - user : {}, req : {}", user.getUserId(), req);
				throw new CommonException(ExceptionCode.INVALID_REQUEST);
			}
			if (!UserFranchiseAccess.canAccessFranchise(user, req.getFranchiseId())) {
				log.warn("createNotices 에러 [해당 가맹점을 담당하고 있지 않습니다.] - user : {}, franchiseIds : {}, req : {}", user.getUserId(), user.getFranchiseIds(), req);
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
			Franchise createFranchise = franchiseMapper.getFranchiseDetail(req.getFranchiseId());
			if (!FranchiseCodeUtils.isDirectOwnedCenter(
					createFranchise != null ? createFranchise.getFranchiseCode() : null)) {
				log.warn("createNotices 에러 [해당 가맹점은 직영점이 아닙니다.] - user : {}, req : {}", user.getUserId(), req);
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
		}

		// excludeStaff 값 설정 (기본값 false)
		Boolean excludeStaff = req.getExcludeStaff() != null ? req.getExcludeStaff() : false;
		// 본부: 요청값(기본 ALL), 직영: HANA/CARE 요청 허용, 일반 가맹: franchise_brand 고정
		NoticeTargetBrand targetBrand = noticeTargetBrandPolicy.resolveForCreate(
				user, req.getFranchiseId(), req.getTargetBrand());

		Notices notices = new Notices(reqUser.getUserId(), req.getTitle(), req.getContent(),
				excludeStaff, req.getCategory(), targetBrand);
		boardMapper.createNotices(notices);

		boardUtil.createFiles(BOARD_UTIL_KEY, notices.getNoticesId(), userId, req.getFileList());

		// 가맹점 사용자에게 공지사항 알림 생성 (excludeStaff·targetBrand에 따라 대상 변경)
		String targetBrandCode = NoticeTargetBrand.toCode(targetBrand);
		List<Integer> userList;
		if (excludeStaff) {
			// role=3 제외 - role=2만 대상
			if(!user.getRole().equals("1")) {
				log.warn("createNotices에러 [본부용만 제외 옵션 선택이 가능합니다.] - user : {}, req : {}" , user.getUserId(), req);
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
			userList = alertService.getAlertTargetExcludeStaff("N", targetBrandCode);
		} else {
			// 대상 브랜드 가맹점 사용자 (role=2, 3)
			userList = alertService.getAlertTarget("N", targetBrandCode);
		}
		alertService.createAlert(notices.getNoticesId(), "N", req.getTitle(), userList);

		return notices.getNoticesId();
	}

	// 공지사항 업데이트
	@Transactional
	public Integer updateNotices(User user, Integer noticesId, UpdateBoardReq req) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		Integer userId = reqUser.getUserId();
		if(user.getRole().equals("1")) {
			validateUserStatus(reqUser);
			validateUserOfHQRole(reqUser);
		}




		Notices notices = boardMapper.getNotices(noticesId);

		if(!user.getRole().equals("1")) {
			if(!notices.getAuthorId().equals(user.getUserId())) {
				log.warn("updateNotices 오류 [본부 계정이 아닌 사람은 자기 자신이 쓴 공지만 수정 가능] - user : {}, noticesId : {}, req : {}", user.getUserId(), noticesId, req);
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
		}

		// excludeStaff 값이 null이면 기존 값 유지
		if (req.getExcludeStaff() == null) {
			req.setExcludeStaff(notices.getExcludeStaff());
		}

		if(req.getExcludeStaff() == true) {
			if(!user.getRole().equals("1")) {
				log.warn("updateNotices에러 [본부용만 제외 옵션 선택이 가능합니다.] - user : {}, req : {}, noticesId : {}" , user.getUserId(), req, noticesId);
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
		}

		// targetBrand: 본부만 자유 변경. 가맹 수정은 작성자 소속 브랜드로 고정(구 ALL 보정)
		if ("1".equals(user.getRole())) {
			if (req.getTargetBrand() == null) {
				req.setTargetBrand(notices.getTargetBrand() != null ? notices.getTargetBrand() : NoticeTargetBrand.ALL);
			}
		} else {
			req.setTargetBrand(noticeTargetBrandPolicy.resolveForFranchiseUpdate(user, req.getTargetBrand()));
		}

		Notices newNotices = req.toEntity(notices);
		boardMapper.updateNotices(newNotices);

		boardUtil.deleteFiles(BOARD_UTIL_KEY, req.getDeleteFileKeyList());

		boardUtil.createFiles(BOARD_UTIL_KEY, noticesId, userId, req.getFileList());

		return noticesId;
	}

	// 공지사항 삭제
	@Transactional
	public void deleteNotices(User user, Integer noticesId) {
		User reqUser = userMapper.getUserInfo(user.getUserId());
		if(user.getRole().equals("1")) {
			validateUserStatus(reqUser);
			validateUserOfHQRole(reqUser);
		}


		if(!user.getRole().equals("1")) {
			Notices notices = boardMapper.getNotices(noticesId);
			if(!notices.getAuthorId().equals(user.getUserId())) {
				log.warn("deleteNotices 오류 [본부 계정이 아닌 사람은 자기 자신이 쓴 공지만 삭제 가능] - user : {}, noticesId : {}", user.getUserId(), noticesId);
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
		}

		List<NoticesFile> deletedNoticesFileList = boardMapper.findNoticesFile(noticesId);
		List<String> fileKeyList = deletedNoticesFileList.stream().map(NoticesFile::getFileKey)
				.toList();

		boardUtil.deleteFiles(BOARD_UTIL_KEY, fileKeyList);

		boardMapper.deleteNotices(noticesId);
	}

	// 읽지 않은 공지사항 조회
	@Transactional(readOnly = true)
	public List<BoardData> getUnreadNotices(User user) {
		// 차단 대상은 unread 목록을 비웁니다.
		if (noticeAccessPolicy.isBlocked(user)) {
			return java.util.Collections.emptyList();
		}

		List<Integer> unreadNoticeIds = alertMapper.getUnreadNoticeIdsByUserId(user.getUserId());

		if (unreadNoticeIds.isEmpty()) {
			return java.util.Collections.emptyList();
		}

		return boardMapper.findNoticesByIds(unreadNoticeIds);
	}

	// 공지사항 읽음 처리
	@Transactional
	public void markNoticeAsRead(User user, Integer noticesId) {
		// 차단 대상은 읽음 상태 변경(부수효과)을 하지 않습니다.
		if (noticeAccessPolicy.isBlocked(user)) {
			return;
		}

		alertMapper.updateAlertReadByNoticesAndUser(noticesId, user.getUserId());
	}

	@Transactional(readOnly = true)
	public GetAuthForCreateNoticeRes getAuthForCreateNotice(User user, @Valid GetAuthForCreateNoticeReq req) {
		if (!UserFranchiseAccess.canAccessFranchise(user, req.getFranchiseId())) {
			log.warn("getAuthForCreateNotice 에러 [해당 가맹점에 접근할 권한이 없음] - user : {}, userFranchiseIds : {}, req : {}", user.getUserId(), user.getFranchiseIds(), req);
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}
		Franchise franchise = franchiseMapper.getFranchiseDetail(req.getFranchiseId());
		return GetAuthForCreateNoticeRes.builder()
				.isAuth(FranchiseCodeUtils.isDirectOwnedCenter(
						franchise != null ? franchise.getFranchiseCode() : null))
				.build();
	}

	@Transactional
	public NoticesCommentData createNoticesComment(User user, CreateNoticesCommentReq req) {
		req.setAuthorId(user.getUserId());
		if(!user.getRole().equals("1") && req.getFranchiseId().equals(9999)) {
			log.warn("createNoticesComment 에러 [본부용만 전체 대상으로 댓글을 작성할 수 있음] - userId : {}, franchiseIds : {}, req : {}", user.getUserId(), user.getFranchiseIds(), req);
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}
		if (!UserFranchiseAccess.canAccessFranchise(user, req.getFranchiseId())) {
			log.warn("createNoticesComment 에러 [댓글을 쓸 권한이 없음, 해당 가맹점에 접근할 권한이 없음] - userId : {}, franchiseIds : {}, req : {}", user.getUserId(), user.getFranchiseIds(), req);
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}
		boardMapper.insertNoticesComment(req);
		return boardMapper.getNoticesComment(req.getNoticesCommentId());
	}

	@Transactional(readOnly = true)
	public List<GetNoticesCommentRes> getNoticesCommentList(User user, GetNoticesCommentListReq req) {
		if (!UserFranchiseAccess.canAccessFranchise(user, req.getFranchiseId())) {
			log.warn("getNoticesCommentList 에러 [댓글을 볼 권한이 없음, 해당 가맹점에 접근할 권한이 없음] - userId : {}, franchiseIds : {}, req : {}", user.getUserId(), user.getFranchiseIds(), req);
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}
		return boardMapper.getNoticesCommentList(req);
	}

	@Transactional
	public NoticesCommentData updateNoticesComment(User user, UpdateNoticesCommentReq req) {
		NoticesCommentData noticesCommentData = boardMapper.getNoticesComment(req.getNoticesCommentId());
		Integer authorId = noticesCommentData.getAuthorId();
		Boolean isDeleted = noticesCommentData.getIsDeleted();
		if(isDeleted) {
			log.warn("updateNoticesComment 에러 [댓글을 수정할 권한이 없음, 삭제된 댓글임] - userId : {}, authorId : {}, req : {}, noticesComment : {}", user.getUserId(), authorId, req, noticesCommentData);
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		if(!authorId.equals(user.getUserId())) {
			log.warn("updateNoticesComment 에러 [댓글을 수정할 권한이 없음, 해당 댓글을 쓴 작성자가 아님] - userId : {}, authorId : {}, req : {}, noticesComment: {}", user.getUserId(), authorId, req, noticesCommentData);
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}
		boardMapper.updateNoticesComment(req);
		return boardMapper.getNoticesComment(req.getNoticesCommentId());
	}

	@Transactional
	public void deleteNoticesComment(User user, DeleteNoticesCommentReq req) {
		NoticesCommentData noticesCommentData = boardMapper.getNoticesComment(req.getNoticesCommentId());
		Integer authorId = noticesCommentData.getAuthorId();

		if(!authorId.equals(user.getUserId())) {
			log.warn("deleteNoticesComment 에러 [댓글을 삭제할 권한이 없음, 해당 댓글을 쓴 작성자가 아님] - userId : {}, authorId : {}, req : {}, noticesComment: {}", user.getUserId(), authorId, req, noticesCommentData);
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
		}

		boardMapper.deleteNoticesComment(req);
	}
}
