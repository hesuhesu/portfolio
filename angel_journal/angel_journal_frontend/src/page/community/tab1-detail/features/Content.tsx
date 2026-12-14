import dayjs from 'dayjs';
import EditorView from '../../../../common/components/editor/EditorView';
import { handleDownloadFile } from '../../../../common/utils/handleDownloadFile';
import { GetCommunityNoticeOidForm } from '../../../../interface/community';

const Content = ({
  getCommunityNoticeOid,
}: {
  getCommunityNoticeOid: GetCommunityNoticeOidForm;
}) => {
  return (
    <>
      <section className='page_contents_wrap mb-22px'>
        <article className='board_title_wrap'>
          <h4>
            {getCommunityNoticeOid?.title}
            {getCommunityNoticeOid?.replyCount > 0 && (
              <span className='comment_count'>
                [{getCommunityNoticeOid?.replyCount}]
              </span>
            )}
          </h4>
          <div className='board_title_sub mt-20px'>
            <div className='left'>
              <span>관리자</span>
              <span>
                <b>
                  {getCommunityNoticeOid?.registDt
                    ? dayjs(getCommunityNoticeOid?.registDt).format(
                        'YYYY.MM.DD',
                      )
                    : '-'}
                </b>{' '}
                {getCommunityNoticeOid?.registDt
                  ? dayjs(getCommunityNoticeOid?.registDt).format('HH:mm')
                  : '-'}
              </span>
              <span>
                댓글<b>{getCommunityNoticeOid?.replyCount}</b>
              </span>
            </div>
            <div className='right'>
              {getCommunityNoticeOid?.files?.length > 0 && (
                <ul className='file_list'>
                  {getCommunityNoticeOid?.files?.map((file) => (
                    <li
                      key={file.oid}
                      onClick={() =>
                        handleDownloadFile(
                          file.file,
                          file.originName?.trim() || file.fname,
                        )
                      }
                    >
                      {file.originName}
                    </li>
                  ))}
                </ul>
              )}
              <span>첨부파일</span>
            </div>
          </div>
        </article>
        <article className='board_body'>
          {/* <p>
            2인배치 학교의 증가로 사용량이 급증하고 있어 이용이 원활하지
            않습니다.
            <br />
            전년 사용량의 약 120%를 수용할 수 있도록 사전 대비하였으나
            <br />
            사용량이 급증하여 시스템을 재설정중입니다.
            <br />
            <br />
            시스템이 정상화 되도록 조속히 조치하겠습니다.
            <br />
            이용에 불편을 드려 죄송합니다.
            <br />
            <br />
            천사일지 관리팀 드림
          </p> */}
          {getCommunityNoticeOid?.content ? (
            <EditorView content={getCommunityNoticeOid.content} />
          ) : (
            <div className='editor_loading'>
              내용을 불러오는 중입니다. 잠시만 기다려주세요.
            </div>
          )}
        </article>
      </section>
    </>
  );
};

export default Content;
