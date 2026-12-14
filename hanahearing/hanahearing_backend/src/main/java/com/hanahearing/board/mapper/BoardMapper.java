package com.hanahearing.board.mapper;

import com.hanahearing.board.dto.model.BoardData;
import com.hanahearing.board.dto.model.CommentData;
import com.hanahearing.board.dto.model.NoticesCommentData;
import com.hanahearing.board.dto.req.*;
import com.hanahearing.board.dto.res.GetNoticesCommentRes;
import com.hanahearing.domain.CommonFiles;
import com.hanahearing.domain.Inquiry;
import com.hanahearing.domain.InquiryComment;
import com.hanahearing.domain.InquiryFile;
import com.hanahearing.domain.Notices;
import com.hanahearing.domain.NoticesFile;
import com.hanahearing.domain.Resources;
import com.hanahearing.domain.ResourcesFile;
import java.util.List;

import jakarta.validation.Valid;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface BoardMapper {

	/*
	공지사항 CRUD
	*/
	// 공지사항 생성
	void createNotices(Notices notices);

	// 공지사항 파일 리스트 생성
	void createNoticesFile(List<NoticesFile> fileList);

	// 공지사항 간단 조회
	Notices getNotices(Integer noticesId);

	// 공지사항 업데이트
	void updateNotices(Notices notices);

	// 공지사항 간단 파일 목록 조회
	List<NoticesFile> findNoticesFile(Integer noticesId);

	// 공지사항 파일 리스트 파일키를 이용한 조회
	List<NoticesFile> getNoticesFileByKeyList(List<String> fileKeyList);

	// 공지사항 파일 리스트 삭제
	void deleteNoticesFilesByKey(List<NoticesFile> fileList);

	// 공지사항 목록 조회
	List<BoardData> findNoticesList(FindBoardReq req);

	// 공지사항 목록 조회 시 전체 개수 조회
	int findNoticesListCount(FindBoardReq req);

	// 공지사항 상세 조회
	BoardData getNoticesDetail(Integer noticesId);

	// 공지사항 파일 목록 조회
	List<CommonFiles> findNoticesFileList(Integer noticesId);

	// 공지사항 조회수 업데이트
	void updateNoticesViewCount(Integer noticesId);

	// 공지사항 삭제
	void deleteNotices(Integer noticesId);

	// 공지사항 ID 목록으로 상세 조회
	List<BoardData> findNoticesByIds(@Param("noticeIds") List<Integer> noticeIds);

    /*
    공지사항 CRUD
    */

	/*
	자료실 CRUD
	*/
	//자료실 생성
	void createResources(Resources resources);

	// 자료실 파일 리스트 생성
	void createResourcesFile(List<ResourcesFile> fileList);

	// 자료실 간단 조회
	Resources getResources(Integer resourcesId);

	// 자료실 수정
	void updateResources(Resources resources);

	// 자료실 간단 파일 목록 조회
	List<ResourcesFile> findResourcesFile(Integer resourcesId);

	// 자료실 파일 리스트 파일키를 이용한 조회
	List<ResourcesFile> getResourcesFileByKeyList(List<String> fileKeyList);

	// 자료실 파일 리스트 삭제
	void deleteResourcesFilesByKey(List<ResourcesFile> fileList);

	// 자료실 목록 조회
	List<BoardData> findResourcesList(FindBoardReq req);

	// 자료실 목록 조회 시  전체 개수 조회
	int findResourcesListCount(FindBoardReq req);

	// 자료실 상세 조회
	BoardData getResourcesDetail(Integer resourcesId);

	// 자료실 파일 목록 조회
	List<CommonFiles> findResourcesFileList(Integer resourcesId);

	// 자료실 조회수 업데이트
	void updateResourcesViewCount(Integer resourcesId);

	// 자료실 삭제
	void deleteResources(Integer resourcesId);
    /*
    자료실 CRUD
    */


	/*
	1:1 문의 CRUD
	*/
	// 1대1문의 생성
	void createInquiry(Inquiry inquiry);

	// 1대1문의 파일 생성
	void createInquiryFile(List<InquiryFile> fileList);

	// 1대1문의 댓글 생성
	void createInquiryComment(InquiryComment inquiryComment);

	// 1대1 문의 단순조회
	Inquiry getInquiry(Integer inquiryId);

	// 1대1 문의 수정
	void updateInquiry(Inquiry inquiry);

	// 파일 키로 1대1문의 파일 조회
	List<InquiryFile> getInquiryFileByKeyList(List<String> fileKeyList);

	// 1대1문의 파일 객체로 삭제
	void deleteInquiryFilesByKey(List<InquiryFile> fileList);

	// 1대1문의 댓글 단순 조회
	InquiryComment getInquiryComment(Integer inquiryCommentId);

	// 1대1문의 댓글 수정
	void updateInquiryComment(InquiryComment inquiryComment);

	// 1대1문의 파일 조회
	List<InquiryFile> findInquiryFile(Integer inquiryId);

	// 1대1문의 삭제
	void deleteInquiry(Integer inquiryId);

	// 1대1문의 아이디로 1대1문의 댓글 삭제
	void deleteInquiryCommentByInquiryId(Integer inquiryId);

	// 1대1문의 댓글 삭제
	void deleteInquiryComment(Integer inquiryCommentId);

	// 1대1문의 목록 조회
	List<BoardData> findInquiryList(FindInquiryReq req);

	// 1대1문의 목록 조회 시 totalCount 조회
	int findInquiryListCount(FindInquiryReq req);

	// 1대1문의 상세 조회
	BoardData getInquiryDetail(Integer inquiryId);

	// 1대1문의 파일목록 조회
	List<CommonFiles> findInquiryFileList(Integer inquiryId);

	// 1대1문의 댓글 목록 조회
	List<CommentData> findInquiryCommentList(Integer inquiryId);

	// 1대1문의 조회수 업데이트
	void updateInquiryViewCount(Integer inquiryId);

	void insertNoticesComment(@Param("req") CreateNoticesCommentReq req);

	NoticesCommentData getNoticesComment(@Param("noticesCommentId") Integer noticesCommentId);

	List<GetNoticesCommentRes> getNoticesCommentList(@Param("req") GetNoticesCommentListReq req);

	void updateNoticesComment(@Param("req") UpdateNoticesCommentReq req);

	void deleteNoticesComment(@Param("req") DeleteNoticesCommentReq req);

    /*
    1:1 문의 CRUD
    */
}
