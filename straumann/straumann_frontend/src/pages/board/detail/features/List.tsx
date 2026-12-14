import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import { jwtInfo } from '../../../../common/state';
import { getFileServerBaseUrl } from '../../../../common/utils/getFileServerBaseUrl';
import { canAdminMutate } from '../../../../common/utils/role';
import { useDeleteBoard } from '../../../../hooks/게시판/useDeleteBoard';
import {
  GetBoardIdForm,
  GetBoardIdFormFile,
} from '../../../../interfaces/게시판';

const url = getFileServerBaseUrl();

const List = ({ getBoardId }: { getBoardId: GetBoardIdForm }) => {
  const jwt = useAtomValue(jwtInfo);
  const { mutate: deleteBoard } = useDeleteBoard();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const handleBack = () => goToNavigation('board', {}, true);

  const handleDelete = () => {
    handleModal({
      isOpen: true,
      contents: '해당 게시글을 삭제하시겠습니까?',
      depth: 1,
      type: 'select',
      callback: () => deleteBoard({ id: Number(getBoardId.id) }),
    });
  };

  const handleDownload = async (file: GetBoardIdFormFile) => {
    setPreview(null);
    try {
      const fileUrl = `${url}/Board/${file.boardId}/${file.url}`;
      // file.originalName.replace(/\.[^/.]+$/, '')

      const response = await fetch(fileUrl);
      const blob = await response.blob();

      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = file.originalName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('파일 다운로드 실패', error);
    }
  };

  const [preview, setPreview] = useState<{
    url: string;
    x: number;
    y: number;
  } | null>(null);

  const handleModify = () =>
    goToNavigation(`board/modify/${getBoardId.id}`, {}, false);

  const isImageFile = (fileName: string) => {
    return /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(fileName);
  };
  const getFileUrl = (file: GetBoardIdFormFile) => {
    return `${url}/Board/${file.boardId}/${file.url}`;
  };

  const handleMouseEnter = (e: React.MouseEvent, file: GetBoardIdFormFile) => {
    if (!isImageFile(file.originalName)) return;

    const rect = (e.target as HTMLElement).getBoundingClientRect();

    setPreview({
      url: getFileUrl(file),
      x: rect.right + 10,
      y: rect.top,
    });
  };

  const handleMouseLeave = () => {
    setPreview(null);
  };

  return (
    <>
      {preview && (
        <div
          style={{
            position: 'fixed',
            top: preview.y,
            left: preview.x,
            zIndex: 9999,
            background: '#fff',
            border: '1px solid #ddd',
            padding: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            borderRadius: '6px',
          }}
        >
          <img
            src={preview.url}
            alt='preview'
            style={{
              maxWidth: '300px',
              maxHeight: '300px',
              objectFit: 'contain',
            }}
          />
        </div>
      )}
      <section className='main_contents'>
        <h5 className='sub_title'>기본정보</h5>
        <table className='my_table col_table mb-20px'>
          <colgroup>
            <col style={{ width: '180px' }} />
            <col />
            <col style={{ width: '180px' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>제목</th>
              <td className='t-left'>
                {getBoardId?.title ? getBoardId?.title : '-'}
              </td>
              <th>조회수</th>
              <td className='t-left'>
                {getBoardId?.viewCount ? getBoardId?.viewCount : '-'}
              </td>
            </tr>
            <tr>
              <th>작성자</th>
              <td className='t-left'>통합관리자</td>
              <th>작성일자</th>
              <td className='t-left'>
                {getBoardId?.createdAt
                  ? dayjs(getBoardId?.createdAt).format('YYYY.MM.DD')
                  : '-'}
              </td>
            </tr>
            <tr>
              <th>첨부파일</th>
              <td colSpan={3} className='t-left'>
                <div className='board_file_wrap'>
                  {getBoardId?.file?.map((file) => {
                    return (
                      <a
                        className='board_file mr-12px pointer'
                        onClick={() => handleDownload(file)}
                        onMouseEnter={(e) => handleMouseEnter(e, file)}
                        onMouseLeave={handleMouseLeave}
                        onMouseMove={(e) => {
                          setPreview((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  x: e.clientX + 15,
                                  y: e.clientY + 15,
                                }
                              : null,
                          );
                        }}
                      >
                        <span>{file.originalName}</span>
                      </a>
                    );
                  })}
                </div>
              </td>
            </tr>
            <tr>
              <th>내용</th>
              <td colSpan={3} className='t-left ptb-16px'>
                {getBoardId?.content ? getBoardId?.content : '-'}
              </td>
            </tr>
            {/* 
            <tr>
              <th>내용</th>
                <br />
                먼저 본인의 잇몸 상태와 뼈의 양이 임플란트 식립에 적합한지
                정확한 진단을 받는 것이 중요합니다.
                <br />
                이를 위해 X-ray나 CT 촬영 등을 통해 구강 구조를 정밀하게
                확인하게 됩니다.
                <br />
                <br />
                또한 당뇨, 고혈압, 골다공증 등 전신 질환이 있는 경우 시술 가능
                여부를 의료진과 충분히 상담해야 합니다.
                <br />
                시술 전에는 흡연과 음주를 줄이는 것이 좋으며, 이는 회복 속도와
                임플란트의 성공률에도 영향을 줄 수 있습니다.
                <br />
                복용 중인 약이 있다면 반드시 의료진에게 미리 알리는 것이
                중요합니다. 특히 항응고제와 같은 약물은 시술 과정에 영향을 줄 수
                있기 때문입니다.
                <br />
                임플란트는 시술 후 관리가 매우 중요한 치료이므로, 정기적인 치과
                방문이 필요하다는 점도 미리 인지해야 합니다.
                <br />
                <br />
                단순히 식립만으로 끝나는 것이 아니라, 잇몸 회복 기간과 보철물
                장착까지 일정 시간이 소요될 수 있습니다.
                <br />
                개인의 구강 상태에 따라 치료 기간은 달라질 수 있으며, 이 부분에
                대한 충분한 설명을 듣고 진행하는 것이 좋습니다.
                <br />
                또한 비용, 치료 기간, 유지 관리 방법 등을 사전에 확인하여
                본인에게 맞는 치료 계획을 세우는 것이 중요합니다.
                <br />
                경험이 풍부한 의료진과 충분한 상담을 통해 궁금한 점을 해소한 뒤
                시술을 결정하는 것이 만족도를 높이는 데 도움이 됩니다.
                <br />
                마지막으로 시술 전 구강 위생을 철저히 관리하는 습관을 들이면
                수술 후 회복에도 긍정적인 영향을 줄 수 있습니다.
              </td>
            </tr> */}
          </tbody>
        </table>
        <div className='flex_row_between_center'>
          <TotalBtn btnText='목록' className='color2' onClick={handleBack} />
          {canAdminMutate(jwt?.role) && (
            <div className='flex_row_center g-8px'>
              <TotalBtn
                btnText='삭제'
                className='grey1'
                onClick={handleDelete}
              />
              <TotalBtn
                btnText='수정 '
                className='grey3'
                onClick={handleModify}
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default List;
