import {
  GetBoardNoticeNoticesIdForm,
  FranchiseConfirmationData,
} from '../../interface';
import {
  formattedYMD,
  formattedYMDHMS,
} from '../../../../../common/utils/formatDay';
import { NoticeAttachmentFiles } from '../../../../../common/component/notice/NoticeAttachmentFiles';
import EditorView from '../../../../../common/component/editor/EditorView';
import React from 'react';
import { jwtInfo } from '../../../../../common/state';
import { useAtomValue } from 'jotai';
import { useModal } from '../../../../../common/hooks/useModal';
import FranchiseConfirmersModal from '../../../../../common/component/modal/FranchiseConfirmersModal';
import { adaptConfirmerData } from '../../../../../common/utils/modalAdapters';
import { labelForNoticeCategory } from '../../constants/noticeCategoryOptions';
import { labelForNoticeTargetBrand } from '../../constants/noticeTargetBrandOptions';

const Table = ({
  getBoardNoticeNoticesId,
}: {
  getBoardNoticeNoticesId: GetBoardNoticeNoticesIdForm;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();

  const boardData = getBoardNoticeNoticesId?.boardData;

  const handleFranchiseClick = (item: FranchiseConfirmationData) => {
    const adaptedConfirmers = (item.confirmers ?? []).map(adaptConfirmerData);

    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <FranchiseConfirmersModal
          participants={adaptedConfirmers}
          config={{
            centerName: item.centerName,
            columnLabel: '확인 일시',
            emptyMessage: '확인자가 없습니다',
            formatDate: true,
          }}
        />
      ),
      modalSize: 'md',
      title: `${item.centerName} 확인자 목록`,
      className: 'my_modal',
    });
  };
  return (
    <>
      <div className="table_scroll mt-20px">
        <table className="table table-bordered my_table">
          <colgroup>
            <col style={{ width: '200px' }} />
            <col style={{ width: '37.5%' }} />
            <col style={{ width: '200px' }} />
            <col />
          </colgroup>
          <tbody>
            <tr>
              <th>
                제목<span className="required">*</span>
              </th>
              <td colSpan={3}>{getBoardNoticeNoticesId?.boardData?.title}</td>
            </tr>
            {jwt?.role === '1' && (
              <tr>
                <th>가맹점 직원 제외</th>
                <td colSpan={3}>
                  {getBoardNoticeNoticesId?.boardData?.excludeStaff
                    ? '제외'
                    : '포함'}
                </td>
              </tr>
            )}
            {jwt?.role === '1' && (
              <tr>
                <th>대상 가맹구분</th>
                <td colSpan={3}>
                  {labelForNoticeTargetBrand(
                    getBoardNoticeNoticesId?.boardData?.targetBrand,
                  )}
                </td>
              </tr>
            )}
            <tr>
              <th>작성자</th>
              <td>{getBoardNoticeNoticesId?.boardData?.authorName}</td>
              <th>작성일자</th>
              <td>{formattedYMD(boardData?.createdAt ?? '')}</td>
            </tr>
            <tr>
              <th>구분</th>
              <td colSpan={3}>
                {labelForNoticeCategory(
                  getBoardNoticeNoticesId?.boardData?.category,
                )}
              </td>
            </tr>
            <tr className="h-340px">
              <th>
                내용<span className="required">*</span>
              </th>
              <td colSpan={3}>
                <EditorView
                  content={getBoardNoticeNoticesId?.boardData?.content ?? ''}
                />
              </td>
            </tr>
            <tr>
              <th>첨부파일</th>
              <td colSpan={3}>
                <div
                  className="d-flex gap-15px"
                  style={{
                    flexWrap: 'wrap',
                  }}
                >
                  <NoticeAttachmentFiles
                    files={getBoardNoticeNoticesId?.commonFilesList ?? []}
                  />
                </div>
              </td>
            </tr>
            {jwt?.role === '1' && (
              <tr>
                <th>확인 가맹점</th>
                <td colSpan={3} className="pd-10px">
                  <div
                    className="d-flex gap_8_6px"
                    style={{
                      flexWrap: 'wrap',
                    }}
                  >
                    {getBoardNoticeNoticesId?.confirmedFranchiseList &&
                    getBoardNoticeNoticesId.confirmedFranchiseList.length >
                      0 ? (
                      getBoardNoticeNoticesId.confirmedFranchiseList.map(
                        (item, idx) => (
                          <div
                            className="d-flex align-items-center center_article"
                            key={item.franchiseId}
                          >
                            <span
                              className="center_name"
                              onClick={() => handleFranchiseClick(item)}
                            >
                              {item.centerName}
                            </span>
                            <span className="f-14">
                              ({item.confirmedByUserName},{' '}
                              <span className="center_date">
                                {formattedYMDHMS(item.confirmedAt ?? '')}
                              </span>
                              )
                            </span>

                            {item.isOwnerConfirmed === false && (
                              <span className="text-danger">점주미확인</span>
                            )}
                          </div>
                        ),
                      )
                    ) : (
                      <span className="text-muted">
                        확인한 가맹점이 없습니다.
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            )}
            {jwt?.role === '1' && (
              <tr>
                <th>미확인 가맹점</th>
                <td colSpan={3} className="pd-10px">
                  <div
                    className="d-flex gap_8_10px"
                    style={{
                      flexWrap: 'wrap',
                    }}
                  >
                    {getBoardNoticeNoticesId?.unconfirmedFranchiseList &&
                    getBoardNoticeNoticesId.unconfirmedFranchiseList.length >
                      0 ? (
                      getBoardNoticeNoticesId.unconfirmedFranchiseList.map(
                        (item, idx) => (
                          <span className="center_name2" key={item.franchiseId}>
                            {item.centerName}
                          </span>
                        ),
                      )
                    ) : (
                      <span className="text-muted">
                        모든 가맹점이 확인했습니다.
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Table;
