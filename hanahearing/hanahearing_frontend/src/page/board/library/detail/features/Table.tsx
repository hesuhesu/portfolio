import { GetBoardResourceResourcesIdForm } from '../../interface';
import { formattedYMDHMS } from '../../../../../common/utils/formatDay';
import useDownloadFile from '../../../../../common/hooks/useDownloadFile';
import { downloadFileAsBlob } from '../../../announcement/utils/downloadFileAsBlob';
import EditorView from '../../../../../common/component/editor/EditorView';

const Table = ({
  getBoardResourceResourcesId,
}: {
  getBoardResourceResourcesId: GetBoardResourceResourcesIdForm;
}) => {
  const { downloadFile } = useDownloadFile();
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
              <td>{getBoardResourceResourcesId?.boardData?.title}</td>
              <th>조회수</th>
              <td>{getBoardResourceResourcesId?.boardData?.viewCount}</td>
            </tr>
            <tr>
              <th>
                작성자<span className="required">*</span>
              </th>
              <td>{getBoardResourceResourcesId?.boardData?.authorName}</td>
              <th>작성일시</th>
              <td>
                {formattedYMDHMS(
                  getBoardResourceResourcesId?.boardData?.createdAt,
                )}
              </td>
            </tr>
            <tr className="h-340px">
              <th>
                내용<span className="required">*</span>
              </th>
              <td colSpan={3}>
                <EditorView
                  content={
                    getBoardResourceResourcesId?.boardData?.content ?? ''
                  }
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
                  {getBoardResourceResourcesId?.commonFilesList?.map(
                    (item, idx) => (
                      // <a className="nav-link" key={item.fileKey}>
                      //   {item.fileOrgName}
                      // </a>
                      <a
                        className="link-underline"
                        // onClick={() =>
                        //   downloadFile(
                        //     'announcement',
                        //     item.fileKey,
                        //     item.fileOrgName,
                        //   )
                        // }
                        onClick={() =>
                          downloadFileAsBlob(
                            `${process.env.REACT_APP_FILE_SERVER_URL}/resources/${item.fileKey}`,
                            item.fileOrgName,
                          )
                        }
                      >
                        {item.fileOrgName}
                      </a>
                    ),
                  )}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Table;
