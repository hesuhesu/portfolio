import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import { Controller, useForm } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import { usePrint } from '../../../../common/hooks/usePrint';
import { jwtInfo, schoolInfo } from '../../../../common/state';
import { useGetAdminHealthMethod } from '../../../../hooks/admin-health-method/useGetAdminHealthMethod';
import { usePutHealthManagementMethodOid } from '../../../../hooks/health-management-method/usePutHealthManagementMethodOid';
import { GetAdminHealthMethodForm } from '../../../../interface/admin-health-method';
import { GetDiaryLogHistorytreatmentHistory } from '../../../../interface/diary';
import { PutHealthManagementMethodOidApiForm } from '../../../../interface/health-management-method';
import { useGetFile } from '../../../../hooks/file/useGetFile';
import { useEffect } from 'react';
import { useModal } from '../../../../common/hooks/useModal';

// 건강관리쪽지 모달
const HealthManagementNoteModal = ({
  item,
  patientFlag,
}: {
  item: GetDiaryLogHistorytreatmentHistory;
  patientFlag?: string;
}) => {
  const jwt = useAtomValue(jwtInfo);
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();

  const { data: getAdminHealthMethod } = useGetAdminHealthMethod(
    school?.oid ?? null,
  );

  // 프린트 hook
  const { printRef, handlePrint } = usePrint();

  // 범용 영수증 스타일 인쇄 설정
  const handleReceiptPrint = () => {
    handlePrint(); // 기존 프린트 함수 사용 (CSS로 스타일 제어)
  };

  const { data: getFile } = useGetFile({
    fileDomain: 'MEMBER',
    fileType: 'SIGN',
    parentDomainOid: Number(jwt?.['1004IlgUserOid']),
  });
  const { mutate: putHealthManagementMethodOid } =
    usePutHealthManagementMethodOid();

  // 건강관리쪽지 내용 생성
  const form = useForm<PutHealthManagementMethodOidApiForm>({
    defaultValues: item.healthManagementMethod,
  });

  const methodCode = form.watch('methodCode');

  useEffect(() => {
    if (!methodCode) return;
    form.setValue('method', methodCode?.content || '');
  }, [methodCode]);

  // 수정
  const onSubmit = (data: PutHealthManagementMethodOidApiForm) => {
    putHealthManagementMethodOid(data, {
      onSuccess: (res) => {
        if (String(res?.data?.code) === '0000' && res?.status === 200) {
          handleModal({
            isOpen: true,
            title: '저장 완료',
            contents: '건강관리 쪽지가 저장되었습니다.',
            type: 'alert',
            depth: 2,
          });
        }
      },
    });
  };

  return (
    <>
      <form>
        {/* ========= 화면용 영역 ========= */}
        <div className='modal_body'>
          <div className='flex_end'>
            <div className='student_info_wrap flex_row_center mb-20px'>
              {patientFlag === 'W' ? (
                <>
                  <input
                    type='text'
                    className='my_input text-center'
                    style={{ width: '80px' }}
                    value={form.watch('className') === '교원' ? '교원' : '직원'}
                    readOnly
                  />
                  <input
                    type='text'
                    className='my_input text-center'
                    style={{ width: '120px', marginLeft: '10px' }}
                    {...form.register('name')}
                  />
                </>
              ) : (
                <>
                  <input
                    type='text'
                    className='my_input text-center'
                    {...form.register('grade')}
                  />
                  <span>학년</span>
                  <input
                    type='text'
                    className='my_input text-center'
                    {...form.register('className')}
                  />
                  <span>반</span>
                  <input
                    type='text'
                    className='my_input text-center'
                    {...form.register('name')}
                  />
                </>
              )}
            </div>
          </div>

          <div className='input_group'>
            <span>1. 주증상</span>
            <input
              type='text'
              className='my_input h-44px modal_input'
              {...form.register('symptom')}
            />
          </div>

          <div className='input_group'>
            <span>2. 처치 받은 내용</span>
            <input
              type='text'
              className='my_input h-44px modal_input'
              {...form.register('treatment')}
            />
          </div>

          <div className='input_group'>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontSize: '16px',
                  fontFamily: 'Pretendard',
                  fontWeight: '700',
                  color: '#222222',
                }}
              >
                3.{' '}
                {form.watch('methodCode')?.title
                  ? `${form.watch('methodCode')?.title}`
                  : '건강관리 방법'}
              </span>
              <SelectBox
                control={form.control}
                name={'methodCode'}
                className='w-150px h-28px mb-25px'
                list={(getAdminHealthMethod || []).map(
                  (code: GetAdminHealthMethodForm) => ({
                    label: code?.title || '알수없음',
                    value: code,
                  }),
                )}
              />
            </div>

            <div className='textarea_wrap'>
              <Controller
                name='method'
                control={form.control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    placeholder='건강상태를 입력해주세요.'
                    className='my_textarea modal_textarea'
                  />
                )}
              />
            </div>
          </div>

          <div className='input_group mb-40px'>
            <span className='mb-0px'>
              4. 증상이 호전되지 않거나 더 아플 경우 병원진료를 꼭 받기
              바랍니다.
            </span>
          </div>

          <span className='date-text'>
            {item?.ltime
              ? dayjs(item?.registDt).format('YYYY년 MM월 DD일')
              : '-'}
          </span>

          <div className='sign_wrap flex_end'>
            <h6>보건교사&nbsp;</h6>
            <div className='name'></div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '30px',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <h6>{item?.treater}</h6>
              <span style={{ position: 'relative', overflow: 'visible' }}>
                <span style={{ position: 'relative', zIndex: 1 }}>(인)</span>
                {getFile && getFile[0]?.file && (
                  <img
                    src={
                      getFile[0].file.startsWith('data:image')
                        ? getFile[0].file
                        : `data:image/png;base64,${getFile[0].file}`
                    }
                    alt='서명 이미지'
                    style={{
                      position: 'absolute',
                      right: '0%',
                      top: '50%',
                      transform: 'translate(0%, -50%)',
                      width: '50px',
                      maxWidth: '50px',
                      height: '35px',
                      objectFit: 'contain',
                      pointerEvents: 'none',
                      zIndex: 2,
                      filter: 'contrast(150%) brightness(0.8) saturate(120%)',
                      mixBlendMode: 'multiply',
                    }}
                  />
                )}
              </span>
            </div>
          </div>
        </div>

        {/* ========= 하단 버튼 ========= */}
        <div className='modal_footer flex_end g-8px'>
          {/* <TotalBtn btnText='다운로드' className='excel w-92px' onClick={handleDownloadPDF} /> */}
          <TotalBtn
            btnText='인쇄'
            className='line w-92px'
            onClick={handleReceiptPrint}
          />
          <TotalBtn
            btnText='저장'
            className='color1 w-92px'
            onClick={form.handleSubmit(onSubmit)}
          />
        </div>
      </form>
      {/* ========= PDF 전용 hidden 영역 ========= */}
      <div
        ref={printRef}
        className='modal_body print-area receipt-print'
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
          visibility: 'hidden',
        }}
      >
        {/* 화면과 동일하게 보이도록 제목 추가 */}
        <h2 className='print-mint-header'>건강관리 쪽지</h2>

        <div className='flex_end'>
          <div className='student_info_wrap flex_row_center mb-20px'>
            {patientFlag === 'W' ? (
              <>
                {form.watch('className') === '교원' ? '교원' : '직원'}
                &nbsp;
                {form.watch('name')}
              </>
            ) : (
              <>
                {form.watch('grade')}
                <span>학년</span>
                {form.watch('className')}
                <span>반</span>
                {form.watch('name')}
              </>
            )}
          </div>
        </div>

        <div className='input_group'>
          <span>1. 주증상</span>
          <div>{form.watch('symptom')}</div>
        </div>

        <div className='input_group'>
          <span>2. 처치 받은 내용</span>
          <div>{form.watch('treatment')}</div>
        </div>

        <div className='input_group'>
          <span className='input_title'>
            3.{' '}
            {form.watch('methodCode')?.title
              ? `${form.watch('methodCode')?.title}`
              : '건강관리 방법'}
          </span>
          <Controller
            name='method'
            control={form.control}
            render={({ field }) => (
              <div
                className='my_textarea_view'
                style={{ whiteSpace: 'pre-line' }}
              >
                {field.value}
              </div>
            )}
          />
        </div>
        <div className='input_group mb-20px'>
          <span>
            4. 증상이 호전되지 않거나 더 아플 경우 병원진료를 꼭 받기 바랍니다.
          </span>
        </div>

        <span className='date-text'>
          {item?.ltime ? dayjs(item?.registDt).format('YYYY년 MM월 DD일') : '-'}
        </span>

        <div className='sign_wrap flex_end'>
          <h6>보건교사&nbsp;</h6>
          <div className='name'></div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'visible', // 서명 이미지가 밖으로 나가도 보이게
            }}
          >
            <h6>{item?.treater}</h6>
            <span style={{ position: 'relative', overflow: 'visible' }}>
              <span style={{ position: 'relative', zIndex: 1 }}>(인)</span>
              {getFile && getFile[0]?.file && (
                <img
                  src={
                    getFile[0].file.startsWith('data:image')
                      ? getFile[0].file
                      : `data:image/png;base64,${getFile[0].file}`
                  }
                  alt='서명 이미지'
                  style={{
                    position: 'absolute',
                    left: '-5px',
                    top: '50%',
                    transform: 'translate(0%, -50%)',
                    width: '100px',
                    height: '35px',
                    objectFit: 'contain',
                    pointerEvents: 'none',
                    zIndex: 2,
                    filter: 'contrast(150%) brightness(0.8) saturate(120%)',
                    mixBlendMode: 'multiply',
                  }}
                />
              )}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default HealthManagementNoteModal;
