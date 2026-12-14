import { useRef, useState } from 'react';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useForm, useFormContext } from 'react-hook-form';
import {
  defaultPostStudentExcelApiForm,
  GetStudentApiForm,
  PostStudentExcelApiForm,
} from '../../../../interface/student';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostStudentExcel } from '../../../../hooks/student/usePostStudentExcel';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { getYearOptions } from '../../../../common/utils/getYearOptions';
import ExcelListModal from './ExcelListModal';

const TocareSpecialRegisterModal = ({
  mode,
  isOpen,
  onClose,
}: {
  mode: 'tocare' | 'special';
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { handleModal } = useModal();

  const [singleFile, setSingleFile] = useState<File | null>(null);

  const singleFileRef = useRef<HTMLInputElement | null>(null);

  const { getValues } = useFormContext<GetStudentApiForm>();
  const { control, getValues: getFormValues } =
    useForm<PostStudentExcelApiForm>({
      defaultValues: {
        ...defaultPostStudentExcelApiForm,
        schoolOid: getValues().schoolOid,
        schoolSub: getValues().schoolSub,
      },
    });

  const { mutate: postStudentExcel } = usePostStudentExcel();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getFileTemplateApi',
    depth: 2,
    name: mode === 'tocare' ? '요보호 학생등록 양식' : '특수반 학생등록 양식',
  });

  const handleDownloadExcelForm = () => {
    if (mode === 'tocare') {
      excelDownload('STUDENT_CARE');
    } else {
      excelDownload('STUDENT_SPECIAL');
    }
  };

  const handleUploadExcel = () => {
    if (!getFormValues('year')) {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '학년도 선택 오류',
        contents: '학년도를 선택해주세요.',
      });
      return;
    }

    if (!singleFile) {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '파일 선택 오류',
        contents: '파일을 선택해주세요.',
      });
      return;
    }

    const values = getFormValues();
    postStudentExcel(
      {
        ...values,
        type: mode === 'tocare' ? 'CARE' : 'SPECIAL',
        file: singleFile,
        fileList: null,
        gradeList: [],
      },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000') {
            handleModal({
              isOpen: true,
              type: '',
              title: '업로드 데이터 목록',
              width: '1400px',
              contents: (
                <ExcelListModal
                  data={res?.data?.result}
                  type='UPDATE'
                  mode={mode === 'tocare' ? 'CARE' : 'SPECIAL'}
                  onClose={onClose}
                />
              ),
            });
          }
        },
      },
    );
  };

  return (
    <>
      <ReusableModal isOpen={isOpen} onClose={onClose} width='544px'>
        <ModalHeader
          title={mode === 'tocare' ? '요보호자 등록' : '특수반 등록'}
          onClose={onClose}
        />

        <div className='modal_body'>
          <div className='modal_card_contents_wrap3 mb-20px'>
            {/* <span className='card_title'>일괄등록 다운로드</span> */}
            <p>
              1. 학년도를 먼저 선택해주세요.
              <br />
              2.'{mode === 'tocare' ? '요보호 등록' : '특수반 등록'} 양식
              다운로드'를 내려 받아 형식에 맞게 작성 후 등록 해주세요.
            </p>
          </div>

          <div className='input_group'>
            <span>학년도 선택</span>
            <div className='flex_row_center g-10px'>
              <SelectBox
                control={control}
                name='year'
                className='w-180px h-44px'
                list={getYearOptions(6)}
              />
              <TotalBtn
                btnText={`${mode === 'tocare' ? '요보호 등록' : '특수반 등록'} 양식 다운로드`}
                className='excel w-210px download'
                onClick={handleDownloadExcelForm}
              />
            </div>
          </div>
          <div className='input_group mb-30px'>
            <span>{mode === 'tocare' ? '요보호자' : '특수반'} 등록</span>
            <div className='flex_row_center g-8px'>
              <input
                type='text'
                className='my_input h-44px pointer'
                value={singleFile?.name || ''}
                placeholder='파일을 선택해주세요'
                onClick={() => singleFileRef.current?.click()}
                readOnly
              />
              <TotalBtn
                btnText='파일찾기'
                className='color2 w-92px h-44px'
                onClick={() => singleFileRef.current?.click()}
              />
              <input
                type='file'
                style={{ display: 'none' }}
                ref={singleFileRef}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return; // ⬅ 취소 시 기존 값 유지
                  setSingleFile(file);
                }}
              />
            </div>
          </div>

          <div className='flex_center'>
            <TotalBtn
              btnText='확인'
              className='color1 w-92px h-46px'
              onClick={handleUploadExcel}
            />
          </div>
        </div>
      </ReusableModal>
    </>
  );
};

export default TocareSpecialRegisterModal;
