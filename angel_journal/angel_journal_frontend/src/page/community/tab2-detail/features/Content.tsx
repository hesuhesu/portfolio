import dayjs from 'dayjs';
import { useState } from 'react';
import { GetCommunityQnaOidForm } from '../../../../interface/community';
import { handleDownloadFile } from '../../../../common/utils/handleDownloadFile';
import EditorView from '../../../../common/components/editor/EditorView';
import { METHOD_LABELS } from '../../../../common/types';
import WriterInformationModal from '../../mod/WriterInformationModal';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../common/state';

const Content = ({
  getCommunityQnaOid,
}: {
  getCommunityQnaOid: GetCommunityQnaOidForm;
}) => {
  const normalizeAsterisk = (text?: string) =>
    text ? text.replace(/\*{2,}/g, '*') : text;

  const [writerInformationModal, setWriterInformationModal] = useState<
    number | null
  >(null);

  const jwt = useAtomValue(jwtInfo);

  return (
    <>
      {writerInformationModal && (
        <WriterInformationModal
          oid={writerInformationModal}
          isOpen={true}
          onClose={() => setWriterInformationModal(null)}
        />
      )}
      <section className='page_contents_wrap mb-22px'>
        <article className='board_title_wrap'>
          <h4>
            {getCommunityQnaOid?.title}
            {getCommunityQnaOid?.method && (
              <span className='badge badge-primary ml-10px f-666'>
                {METHOD_LABELS[getCommunityQnaOid.method] ||
                  getCommunityQnaOid.method}
              </span>
            )}
            {getCommunityQnaOid?.replyCount > 0 && (
              <span className='comment_count'>
                [{getCommunityQnaOid?.replyCount}]
              </span>
            )}
          </h4>
          <div className='board_title_sub mt-20px'>
            <div className='left'>
              <span
                className={
                  jwt?.role?.toUpperCase() === 'OWNER' ? 'pointer' : ''
                }
                style={
                  jwt?.role?.toUpperCase() === 'OWNER'
                    ? {
                        transition: 'text-decoration 0.2s ease',
                      }
                    : {}
                }
                onMouseEnter={(e) => {
                  if (jwt?.role?.toUpperCase() === 'OWNER')
                    e.currentTarget.style.textDecoration = 'underline';
                }}
                onMouseLeave={(e) => {
                  if (jwt?.role?.toUpperCase() === 'OWNER') {
                    e.currentTarget.style.textDecoration = 'none';
                  }
                }}
                onClick={() => {
                  if (
                    getCommunityQnaOid?.author?.memberOid &&
                    jwt?.role?.toUpperCase() === 'OWNER'
                  ) {
                    setWriterInformationModal(
                      getCommunityQnaOid.author.memberOid,
                    );
                  }
                }}
              >
                {normalizeAsterisk(getCommunityQnaOid?.name)}
              </span>
              <span>
                <b>
                  {getCommunityQnaOid?.registDt
                    ? dayjs(getCommunityQnaOid?.registDt).format('YYYY.MM.DD')
                    : '-'}
                </b>{' '}
                {getCommunityQnaOid?.registDt
                  ? dayjs(getCommunityQnaOid?.registDt).format('HH:mm')
                  : '-'}
              </span>
              <span>
                댓글<b>{getCommunityQnaOid?.replyCount || 0}</b>
              </span>
            </div>
            <div className='right'>
              {getCommunityQnaOid?.files?.length > 0 && (
                <ul className='file_list'>
                  {getCommunityQnaOid?.files?.map((file) => (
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
          {getCommunityQnaOid?.content ? (
            <EditorView content={getCommunityQnaOid.content} />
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
