/**
 * @file 데일리 리포트 업로드 안내
 * @description 업로드 버튼이 즉시 저장(전송)까지 수행 — 미리보기·별도 전송 단계 없음
 * @see FileUpload.tsx
 */

const FileUploadResult = () => {
  /* ——— 기존 3단계(미리보기 → 전송) UI·로직 — 보관
  import TotalBtn from '...';
  import { usePostDailyUpload } from '...';
  import { usePostDailyUploadPreview } from '...';

  const FileUploadResult = ({
    file,
    setFile,
    mode,
    setMode,
    previewSession,
  }: {
    file: File | null;
    setFile: (file: File | null) => void;
    mode: 1 | 2 | 3;
    setMode: (mode: 1 | 2 | 3) => void;
    previewSession: number;
  }) => {
    const { mutate: postDailyUpload } = usePostDailyUpload();
    const { data: postDailyUploadPreview } = usePostDailyUploadPreview(
      { file },
      previewSession,
    );

    const handleCancel = () => {
      setMode(1);
      setFile(null);
    };

    const handleSubmit = () => {
      postDailyUpload({ file }, { onSuccess: () => setMode(3) });
    };

    // mode === 1: 안내
    // mode === 2 | 3: 업로드 결과 요약 + mode===2 일 때 취소/전송
  };
  ——— */

  return (
    <section className='contents_sec h-stretch'>
      <div className='contents_header'>
        <p className='c_header_title'>데일리 리포트 업로드 안내</p>
      </div>
      <div className='contents_sec_main'>
        <div className='flex_row g-20px'>
          <div className='left flex-1'>
            <p className='f-14px t-000 mb-20px'>
              데일리 리포트 엑셀 파일을 업로드하면 바로 저장되며, 자동으로
              선적서류와의 대조 검증을 시작합니다.
            </p>
            <ul className='step_list'>
              <li>
                <div className='step_num'>1</div>
                <div className='flex_col g-6px'>
                  <span className='f-500 f-15px'>엑셀 파일 선택</span>
                  <p className='f-500 f-12px t-777'>
                    좌측 영역에 Daily Report 엑셀 파일(.xlsx, .xls)을
                    드래그하거나 파일 선택 버튼을 클릭합니다.
                  </p>
                </div>
              </li>
              <li>
                <div className='step_num'>2</div>
                <div className='flex_col g-6px'>
                  <span className='f-500 f-15px'>업로드(즉시 저장·검증)</span>
                  <p className='f-500 f-12px t-777'>
                    업로드 버튼을 누르면 파싱·DB 저장이 바로 진행되고,
                    선적서류와 대조 검증이 시작됩니다.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <div className='grey_bg h-stretch maxw-337px'>
            <b className='f-700 f-14px t-555 mb-10px'>참고사항</b>
            <ul>
              <li className='f-14px t-777 lh-140'>
                • 업로드 가능형식: .xlsx, .xls
              </li>
              <li className='f-14px t-777 lh-140'>
                • Daily Report 양식에 맞는 파일만 업로드 가능
              </li>
              <li className='f-14px t-777 lh-140'>
                • 업로드 후 하단 이력에서 결과를 확인할 수 있습니다.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FileUploadResult;
