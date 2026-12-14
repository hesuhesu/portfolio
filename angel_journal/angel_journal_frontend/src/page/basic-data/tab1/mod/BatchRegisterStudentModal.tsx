import { useAtomValue } from 'jotai';
import { useRef, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { useForm, useFormContext } from 'react-hook-form';
import SelectBox from '../../../../common/components/basic/SelectBox';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useExcelDownload } from '../../../../common/hooks/useExcelDownload';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolInfo } from '../../../../common/state';
import { getYearOptions } from '../../../../common/utils/getYearOptions';
import { useGetSchoolSchoolOidGrade } from '../../../../hooks/school/useGetSchoolSchoolOidGrade';
import { usePostStudentExcel } from '../../../../hooks/student/usePostStudentExcel';
import {
  defaultPostStudentExcelApiForm,
  GetStudentApiForm,
  PostStudentExcelApiForm,
} from '../../../../interface/student';
import { schoolTypeMap } from '../../../../common/types';
import ExcelDownloadModal from '../../../home/main/mod/ExcelDownloadModal';
import ExcelListModal from './ExcelListModal';
import { isFebruaryNow } from '../../../../utils/dateUtils';

const BatchRegisterModal = ({
  schoolSub,
  isOpen,
  onClose,
}: {
  schoolSub: string;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const school = useAtomValue(schoolInfo);
  const { handleModal } = useModal();

  const { getValues } = useFormContext<GetStudentApiForm>();
  const { control, getValues: getFormValues } =
    useForm<PostStudentExcelApiForm>({
      defaultValues: {
        ...defaultPostStudentExcelApiForm,
        schoolOid: getValues().schoolOid,
        schoolSub: getValues().schoolSub,
      },
    });

  const [tab, setTab] = useState<string>('tab1');

  const gradeList = (() => {
    switch (schoolSub) {
      case 'K':
        return ['만3세', '만4세', '만5세'];
      case 'E':
        return ['1', '2', '3', '4', '5', '6'];
      case 'M':
      case 'H':
        return ['1', '2', '3'];
      default:
        return [];
    }
  })();

  // 학교별 학년 정보
  const { data: getSchoolSchoolOidGrade } = useGetSchoolSchoolOidGrade({
    schoolOid: getValues().schoolOid,
    schoolSub: getValues().schoolSub,
    schoolType: String(school?.type),
    year: getValues().year,
  });
  const { mutate: postStudentExcel } = usePostStudentExcel();
  const { mutate: excelDownload } = useExcelDownload({
    apiName: 'getFileTemplateApi',
    depth: 2,
    name: '학생 및 요보호자 학생등록양식',
  });

  const [fileList, setFileList] = useState<(File | null)[]>(
    Array(gradeList.length).fill(null),
  );
  const [singleFile, setSingleFile] = useState<File | null>(null);

  // 숨겨진 file input 참조
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const singleFileRef = useRef<HTMLInputElement | null>(null);

  const handleDownloadExcelForm = () => {
    // 🔄 학년별, 전체 업로드 모두 동일한 양식 사용
    excelDownload('STUDENT');
  };

  const handleFileSelect = (index: number, file: File) => {
    const newFiles = [...fileList];
    newFiles[index] = file;
    setFileList(newFiles);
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

    if (
      (!singleFile && tab === 'tab2') ||
      (fileList.every((f) => f === null) && tab === 'tab1')
    ) {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: '파일 선택 오류',
        contents: '파일을 선택해주세요.',
      });
      return;
    }

    const values = getFormValues();

    if (tab === 'tab1') {
      const validFiles = fileList
        .map((file, index) => ({
          file,
          grade: gradeList[index],
        }))
        .filter((item) => item.file !== null);

      postStudentExcel(
        {
          ...values,
          type: 'BASE_GRADE',
          file: null,
          fileList: validFiles.map((v) => v.file!) as File[],
          gradeList: validFiles.map((v) => v.grade),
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
                    onClose={onClose}
                  />
                ),
              });
            }
          },
        },
      );
    } else {
      postStudentExcel(
        {
          ...values,
          type: 'BASE_ALL',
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
                title: '업로드 엑셀 미리보기',
                width: '1400px',
                contents: (
                  <ExcelListModal
                    data={res?.data?.result}
                    type='UPDATE'
                    onClose={onClose}
                  />
                ),
              });
            }
          },
        },
      );
    }
  };

  return (
    <ReusableModal isOpen={isOpen} onClose={onClose} width='740px'>
      <ModalHeader
        // title={
        //   school?.type === 'A'
        //     ? `일괄 등록(${schoolTypeMap[schoolSub]})`
        //     : '일괄 등록'
        // }
        title='일괄 등록'
        onClose={onClose}
      />
      <div className='modal_body'>
        <div className='student_guide_container'>
          <div className='guide_title'>
            <span className='card_title'>학생등록 가이드</span>
          </div>
          <div className='guide_content'>
            <div className='guide_step'>
              <span className='step_number'>1</span>
              <span className='step_text'>먼저 학년도를 선택해주세요.</span>
            </div>

            <div className='guide_step'>
              <span className='step_number'>2</span>
              <span className='step_text'>
                <span className='highlight'>NICE 양식</span> 또는{' '}
                <span className='highlight'>천사일지 양식</span>을 다운로드하여
                사용하세요.
              </span>
            </div>

            <div className='guide_step'>
              <span className='step_number'>3</span>
              <span className='step_text'>
                엑셀에 학생 정보를 입력한 후 업로드하면 미리보기와 함께 등록할
                수 있습니다.
              </span>
            </div>
          </div>
          {/* <p>
            1. 학년도를 먼저 선택해주세요.
            <br />
            2.'일괄등록 양식 다운로드'를 내려 받아 형식에 맞게 작성 후 등록
            해주세요.
          </p> */}
        </div>

        <div className='modal_body'>
          <Tabs
            activeKey={tab}
            onSelect={(e) => setTab(e ?? '')}
            className='my_mini_tabs mb-20px max-254 b_16px'
          >
            {/* 학년별 업로드 */}
            <Tab eventKey='tab1' title='학년별 업로드'>
              <div className='input_group mb-20px'>
                <span>학년도 선택</span>
                <div className='flex_row_center g-10px'>
                  <SelectBox
                    control={control}
                    name='year'
                    className='w-180px h-44px'
                    list={getYearOptions(6)}
                  />
                  <TotalBtn
                    btnText='학년별 양식 다운로드'
                    className='excel w-190px download'
                    onClick={handleDownloadExcelForm}
                  />
                </div>
              </div>

              <div className='grade_input_grid_wrap mb-25px'>
                {gradeList.map((grade, index) => (
                  <div className='input_group' key={grade}>
                    <div className='flex_row_center g-8px'>
                      <span className='bold ft-16px'>
                        {schoolSub === 'K' ? grade : `${grade}학년`}
                      </span>
                      <input
                        type='text'
                        className='my_input w-190px h-44px pointer'
                        value={fileList[index]?.name || ''}
                        placeholder='파일을 선택해주세요'
                        onClick={() => fileInputRefs.current[index]?.click()}
                        readOnly
                      />
                      <TotalBtn
                        btnText='파일찾기'
                        className='color2 w-92px h-44px'
                        onClick={() => fileInputRefs.current[index]?.click()}
                      />
                      <input
                        type='file'
                        style={{ display: 'none' }}
                        ref={(el) => (fileInputRefs.current[index] = el)}
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return; // ⬅ 취소 시 기존 값 유지

                          handleFileSelect(index, file);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Tab>

            {/* 전체 업로드 */}
            <Tab eventKey='tab2' title='전체 업로드'>
              <div className='input_group mb-20px'>
                <span>학년도 선택</span>
                <div className='flex_row_center g-10px'>
                  <SelectBox
                    control={control}
                    name='year'
                    className='w-180px h-44px'
                    list={getYearOptions(6)}
                  />
                  <TotalBtn
                    btnText='전체 양식 다운로드'
                    className='excel w-190px download'
                    onClick={handleDownloadExcelForm}
                  />
                </div>
              </div>

              <div className='input_group mb-30px'>
                <span>전체 학년 등록</span>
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
                    onChange={(e) =>
                      e.target.files && setSingleFile(e.target.files[0])
                    }
                  />
                </div>
              </div>
            </Tab>
          </Tabs>

          <div className='flex_center'>
            <TotalBtn
              btnText='확인'
              className='color1 w-92px h-46px'
              onClick={handleUploadExcel}
            />
          </div>
        </div>
      </div>
    </ReusableModal>
  );
};

export default BatchRegisterModal;
