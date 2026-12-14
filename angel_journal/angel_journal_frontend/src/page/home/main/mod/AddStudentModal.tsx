import { useEffect, useState } from 'react';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import ReusableModal, {
  ModalHeader,
} from '../../../../common/components/modal/ReusableModal';
import { useModal } from '../../../../common/hooks/useModal';
import { usePostStudent } from '../../../../hooks/student/usePostStudent';
import { useForm } from 'react-hook-form';
import {
  defaultPostStudentApiForm,
  PostStudentApiForm,
} from '../../../../interface/student';
import {
  defaultPostWorkerApiForm,
  PostWorkerApiForm,
} from '../../../../interface/worker';
import { useAtomValue } from 'jotai';
import { schoolInfo } from '../../../../common/state';
import { usePostExternalPerson } from '../../../../hooks/external-person/usePostExternalPerson';
import {
  defaultPostExternalPersonApiForm,
  PostExternalPersonApiForm,
} from '../../../../interface/external-person';
import { usePostWorkerOnly } from '../../../../hooks/worker/usePostWorkerOnly';

const AddStudentModal = ({
  isModalOpen,
  setIsModalOpen,
}: {
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
}) => {
  const school = useAtomValue(schoolInfo);

  const { handleModal } = useModal();
  //MainModalPublish4에서 파생 -> 디자인 수정으로 인한 라디오 버튼 탭처럼 case로 구분, 상태 관리 구조 수정 편하게 하셔도 됩니다

  const [selectedOption, setSelectedOption] = useState('option1'); // 기본값: 학생 (학생, 교직원, 외부학생, 기타외부인)
  const [staffType, setStaffType] = useState('option7'); // 교원/직원

  const [gender, setGender] = useState<'male' | 'female' | ''>('male'); // ✅ 통합 성별 상태

  const getModalTitle = () => {
    switch (selectedOption) {
      case 'option1':
        return '학생 추가';
      case 'option2':
        return '교직원 추가';
      case 'option3':
        return '외부학생 추가';
      case 'option4':
        return '기타외부인 추가';
      default:
        return '학생 추가';
    }
  };

  const getConfirmContents = () => {
    switch (selectedOption) {
      case 'option1':
        return '학생을 추가하시겠습니까?';
      case 'option2':
        return '교직원을 추가하시겠습니까?';
      case 'option3':
        return '외부학생을 추가하시겠습니까?';
      case 'option4':
        return '기타외부인을 추가하시겠습니까?';
      default:
        return '학생을 추가하시겠습니까?';
    }
  };

  const studentForm = useForm<PostStudentApiForm>({
    defaultValues: defaultPostStudentApiForm,
  });
  const workerForm = useForm<PostWorkerApiForm>({
    defaultValues: defaultPostWorkerApiForm,
  });
  const externalForm = useForm<PostExternalPersonApiForm>({
    defaultValues: defaultPostExternalPersonApiForm,
  });

  const { mutateAsync: postStudentAsync } = usePostStudent();
  const { mutateAsync: postWorkerAsync } = usePostWorkerOnly();
  const { mutateAsync: postExternalPersonAsync } = usePostExternalPerson();

  useEffect(() => {
    studentForm.reset(defaultPostStudentApiForm);
    workerForm.reset(defaultPostWorkerApiForm);
    externalForm.reset(defaultPostExternalPersonApiForm);
  }, [selectedOption, staffType]);

  const handleCloseModal = () => setIsModalOpen(false);

  const handleAddStudent = () => {
    handleModal({
      isOpen: true,
      title: getModalTitle(),
      contents: getConfirmContents(),
      type: 'select',
      depth: 1,
      callback: async () => {
        try {
          let res;
          if (selectedOption === 'option1') {
            res = await postStudentAsync({
              type: 'INSERT',
              list: [
                {
                  ...studentForm.getValues(),
                  schoolOid: school?.oid ?? null,
                  schoolSub: localStorage.getItem('schoolSub') || '',
                  gender: gender === 'male' ? 'M' : 'F',
                },
              ],
            });
          } else if (selectedOption === 'option2') {
            res = await postWorkerAsync({
              ...workerForm.getValues(),
              schoolOid: school?.oid ?? null,
              gender: gender === 'male' ? 'M' : 'F',
              category: staffType === 'option7' ? 'T' : 'E',
            });
          } else {
            res = await postExternalPersonAsync({
              ...externalForm.getValues(),
              schoolOid: school?.oid ?? null,
              schoolSub: localStorage.getItem('schoolSub') || '',
              gender: gender === 'male' ? 'M' : 'F',
              type: selectedOption === 'option3' ? 'ES' : 'EP',
            });
          }
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
            setIsModalOpen(false);
          }
        } catch {
          // 각 훅 onError에서 안내
        }
      },
    });
  };

  // flex_row 부분만 조건부 렌더링
  const renderFlexRowContent = () => {
    switch (selectedOption) {
      case 'option1': // 학생
        return (
          <div className='flex_row'>
            <input
              type='text'
              className='my_input w-70px h-44px mr-8px'
              placeholder='학년'
              {...studentForm.register('grade')}
              autoFocus
            />
            <input
              type='text'
              className='my_input w-100px h-44px mr-8px'
              placeholder='반'
              {...studentForm.register('className')}
            />
            <input
              type='text'
              className='my_input w-57px h-44px mr-8px'
              placeholder='번호'
              {...studentForm.register('stdNo')}
            />
            <input
              type='text'
              className='my_input w-100px h-44px'
              placeholder='이름'
              {...studentForm.register('name')}
            />
            <div className='radio_wrap me-15px'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='male'
                  name='gender'
                  value='male'
                  checked={gender === 'male'}
                  onChange={(e) =>
                    setGender(e.target.value as 'male' | 'female')
                  }
                />
                <label htmlFor='male'>남성</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='female'
                  name='gender'
                  value='female'
                  checked={gender === 'female'}
                  onChange={(e) =>
                    setGender(e.target.value as 'male' | 'female')
                  }
                />
                <label htmlFor='female'>여성</label>
              </div>
            </div>
          </div>
        );
      case 'option2': // 교직원
        return (
          <div className='flex_col'>
            <div className='input_group'>
              <span className='mb-15px'>교원/직원</span>
              <div className='radio_wrap'>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='op7'
                    name='options3'
                    value='option7'
                    checked={staffType === 'option7'}
                    onChange={(e) => setStaffType(e.target.value)}
                  />
                  <label htmlFor='op7'>교원</label>
                </div>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='op8'
                    name='options3'
                    value='option8'
                    checked={staffType === 'option8'}
                    onChange={(e) => setStaffType(e.target.value)}
                  />
                  <label htmlFor='op8'>직원</label>
                </div>
              </div>
            </div>

            {staffType === 'option7' ? (
              // 교원 선택 시
              <div className='flex_row'>
                <input
                  type='text'
                  className='my_input w-70px h-44px mr-8px'
                  placeholder='학년'
                />
                <input
                  type='text'
                  className='my_input w-100px h-44px mr-8px'
                  placeholder='반'
                />
                <input
                  type='text'
                  className='my_input w-100px h-44px'
                  placeholder='이름'
                  {...workerForm.register('name')}
                />

                <div className='radio_wrap me-15px'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='male'
                      name='gender'
                      value='male'
                      checked={gender === 'male'}
                      onChange={(e) =>
                        setGender(e.target.value as 'male' | 'female')
                      }
                    />
                    <label htmlFor='male'>남성</label>
                  </div>

                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='female'
                      name='gender'
                      value='female'
                      checked={gender === 'female'}
                      onChange={(e) =>
                        setGender(e.target.value as 'male' | 'female')
                      }
                    />
                    <label htmlFor='female'>여성</label>
                  </div>
                </div>
              </div>
            ) : (
              // 직원 선택 시
              <div className='flex_row'>
                <input
                  type='text'
                  className='my_input w-180px h-44px'
                  placeholder='이름'
                  {...workerForm.register('name')}
                />
                <div className='radio_wrap me-15px'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='male'
                      name='gender'
                      value='male'
                      checked={gender === 'male'}
                      onChange={(e) =>
                        setGender(e.target.value as 'male' | 'female')
                      }
                    />
                    <label htmlFor='male'>남성</label>
                  </div>

                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='female'
                      name='gender'
                      value='female'
                      checked={gender === 'female'}
                      onChange={(e) =>
                        setGender(e.target.value as 'male' | 'female')
                      }
                    />
                    <label htmlFor='female'>여성</label>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      case 'option3': // 외부학생
        return (
          <div className='flex_row'>
            <input
              type='text'
              className='my_input w-100px h-44px mr-8px'
              placeholder='학년'
              {...externalForm.register('grade')}
            />
            <input
              type='text'
              className='my_input w-100px h-44px'
              placeholder='이름'
              {...externalForm.register('name')}
            />
            <div className='radio_wrap me-15px'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='male'
                  name='gender'
                  value='male'
                  checked={gender === 'male'}
                  onChange={(e) =>
                    setGender(e.target.value as 'male' | 'female')
                  }
                />
                <label htmlFor='male'>남성</label>
              </div>

              <div className='radio_group'>
                <input
                  type='radio'
                  id='female'
                  name='gender'
                  value='female'
                  checked={gender === 'female'}
                  onChange={(e) =>
                    setGender(e.target.value as 'male' | 'female')
                  }
                />
                <label htmlFor='female'>여성</label>
              </div>
            </div>
          </div>
        );
      case 'option4': // 기타외부인
        return (
          <div className='flex_row'>
            <input
              type='text'
              className='my_input w-180px h-44px'
              placeholder='이름'
              {...externalForm.register('name')}
            />
            <div className='radio_wrap me-15px'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='male'
                  name='gender'
                  value='male'
                  checked={gender === 'male'}
                  onChange={(e) =>
                    setGender(e.target.value as 'male' | 'female')
                  }
                />
                <label htmlFor='male'>남성</label>
              </div>

              <div className='radio_group'>
                <input
                  type='radio'
                  id='female'
                  name='gender'
                  value='female'
                  checked={gender === 'female'}
                  onChange={(e) =>
                    setGender(e.target.value as 'male' | 'female')
                  }
                />
                <label htmlFor='female'>여성</label>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // modal_card_contents_wrap 밖의 컨텐츠 조건부 렌더링
  const renderAdditionalContent = () => {
    switch (selectedOption) {
      case 'option1': // 학생
        return (
          <>
            <div className='input_group flex_row_center'>
              <span className='mb-0px t-nowrap mr-33px'>학생개인번호</span>
              <input
                type='text'
                className='my_input h-44px'
                placeholder='생략 가능합니다.'
                {...studentForm.register('stdidfyNo')}
              />
            </div>
            <div className='input_group flex_row_center'>
              <span className='mb-0px mr-20px'>요보호 / 특수반</span>
              <div className='checkbox_wrap mt-0px'>
                <div className='checkbox_group '>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id='op17'
                    {...studentForm.register('tocareYn')}
                  />
                  <label htmlFor='op17' className='login_label'>
                    요보호
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id='op18'
                    {...studentForm.register('specialYn')}
                  />
                  <label htmlFor='op18' className='login_label'>
                    특수반
                  </label>
                </div>
              </div>
            </div>
            <div className='input_group'>
              <span>건강상태</span>
              <div className='textarea_wrap'>
                <textarea
                  placeholder='건강상태를 입력해주세요.'
                  className='my_textarea'
                  {...studentForm.register('healthMemo')}
                />
              </div>
            </div>
            <div className='input_group'>
              <span>주의사항</span>
              <div className='textarea_wrap'>
                <textarea
                  placeholder='주의사항을 입력해주세요.'
                  className='my_textarea'
                  {...studentForm.register('caution')}
                />
              </div>
            </div>
          </>
        );
      case 'option2': // 교직원
        return (
          <>
            <div className='input_group'>
              <span>부서 및 소속</span>
              <input
                type='text'
                className='my_input h-44px'
                placeholder='예) 2학년 부장, 과학, 국어'
                {...workerForm.register('category')}
              />
            </div>
            <div className='input_group'>
              {/* <span className='mb-0px'>요보호 학생</span> */}
              <div className='checkbox_wrap'>
                <div className='checkbox_group '>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id='op19'
                    {...workerForm.register('tocareYn')}
                  />
                  <label htmlFor='op19' className='login_label'>
                    요보호
                  </label>
                </div>
              </div>
            </div>
            <div className='input_group'>
              <span>건강상태</span>
              <div className='textarea_wrap'>
                <textarea
                  placeholder='건강상태를 입력해주세요.'
                  className='my_textarea'
                  {...workerForm.register('healthMemo')}
                />
              </div>
            </div>
            <div className='input_group'>
              <span>주의사항</span>
              <div className='textarea_wrap'>
                <textarea
                  placeholder='주의사항을 입력해주세요.'
                  className='my_textarea'
                  {...workerForm.register('caution')}
                />
              </div>
            </div>
          </>
        );
      case 'option3': // 외부학생
        return (
          <>
            <div className='input_group flex_row_center'>
              <span className='mb-0px mr-20px'>요보호 / 특수반</span>
              <div className='checkbox_wrap mt-0px'>
                <div className='checkbox_group'>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id='op20'
                    checked={externalForm.watch('tocareYn') === 'Y'}
                    onChange={(e) =>
                      externalForm.setValue(
                        'tocareYn',
                        e.target.checked ? 'Y' : 'N',
                      )
                    }
                  />
                  <label htmlFor='op20' className='login_label'>
                    요보호
                  </label>
                </div>

                <div className='checkbox_group'>
                  <input
                    type='checkbox'
                    className='my_checkbox'
                    id='op21'
                    checked={externalForm.watch('specialYn') === 'Y'}
                    onChange={(e) =>
                      externalForm.setValue(
                        'specialYn',
                        e.target.checked ? 'Y' : 'N',
                      )
                    }
                  />
                  <label htmlFor='op21' className='login_label'>
                    특수반
                  </label>
                </div>
              </div>
            </div>
            <div className='input_group'>
              <span>건강상태</span>
              <div className='textarea_wrap'>
                <textarea
                  placeholder='건강상태를 입력해주세요.'
                  className='my_textarea'
                  {...externalForm.register('healthMemo')}
                />
              </div>
            </div>
            <div className='input_group'>
              <span>주의사항</span>
              <div className='textarea_wrap'>
                <textarea
                  placeholder='주의사항을 입력해주세요.'
                  className='my_textarea'
                  {...externalForm.register('caution')}
                />
              </div>
            </div>
          </>
        );
      case 'option4': // 기타외부인
        return (
          <div className='input_group'>
            <span>비고</span>
            <input
              type='text'
              className='my_input h-44px'
              placeholder='예) 6-2-1 어머니(참관수업)'
              {...externalForm.register('note')}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <ReusableModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='561px'
        topPos
      >
        <ModalHeader title={getModalTitle()} onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='modal_card_contents_wrap mb-15px'>
            <div className='radio_wrap mb-18px'>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op1'
                  name='options'
                  value='option1'
                  checked={selectedOption === 'option1'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op1'>학생</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op2'
                  name='options'
                  value='option2'
                  checked={selectedOption === 'option2'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op2'>교직원</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op3'
                  name='options'
                  value='option3'
                  checked={selectedOption === 'option3'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op3'>외부학생</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op4'
                  name='options'
                  value='option4'
                  checked={selectedOption === 'option4'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op4'>기타외부인</label>
              </div>
            </div>
            {renderFlexRowContent()}
          </div>
          {renderAdditionalContent()}
        </div>

        <div className='modal_footer flex_end'>
          <TotalBtn
            btnText='완료'
            className='color1 w-92px'
            onClick={handleAddStudent}
          />
        </div>
      </ReusableModal>
    </>
  );
};

export default AddStudentModal;
