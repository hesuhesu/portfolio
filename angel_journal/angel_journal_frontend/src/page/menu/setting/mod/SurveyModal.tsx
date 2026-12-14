import { Tab, Tabs } from 'react-bootstrap';
import TotalBtn from '../../../../common/components/basic/TotalBtn';
import SelectBox from '../../../../common/components/basic/SelectBox';
import {
  defaultPostSurveyApiForm,
  PostSurveyApiForm,
} from '../../../../interface/survey';
import { Controller, useFieldArray, useForm, useWatch } from 'react-hook-form';
import QuillEditorUc from '../../../../common/components/quill-editor/QuillEditorUc';
import { usePostSurvey } from '../../../../hooks/survey/usePostSurvey';
import { useEffect } from 'react';
import { useModal } from '../../../../common/hooks/useModal';
import { schoolInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
import { useGetSurvey } from '../../../../hooks/survey/useGetSurvey';
import { usePatchSurveyOidLink } from '../../../../hooks/survey/usePatchSurveyOidLink';
import EditorUc from '../../../../common/components/editor/EditorUc';

const SurveyModal = ({
  data,
  queryString,
}: {
  data?: any;
  queryString?: string;
}) => {
  const school = useAtomValue(schoolInfo);
  const { handleModal, resetModal } = useModal();

  const { data: getSurvey } = useGetSurvey(queryString ?? '');

  const form = useForm<PostSurveyApiForm>({
    defaultValues: defaultPostSurveyApiForm,
  });

  const {
    fields: questionFields,
    append,
    remove,
  } = useFieldArray({
    control: form.control,
    name: 'questionList',
  });

  const { mutate: postSurvey } = usePostSurvey();
  const { mutate: patchSurveyOidLink } = usePatchSurveyOidLink();

  useEffect(() => {
    if (data) {
      form.reset({
        oid: data.oid,
        schoolOid: data.schoolOid,
        schoolSub: data.schoolSub,
        title: data.title,
        content: data.content,
        link: data.link,
        questionList: data.questionList.map((q: any) => ({
          ...q,
          type: String(q.type), // ✅ 숫자를 문자열로 변환
        })),
      });
    }
  }, [data]);

  useEffect(() => {
    if (getSurvey) {
      form.reset({
        oid: getSurvey.oid,
        schoolOid: getSurvey.schoolOid,
        schoolSub: getSurvey.schoolSub,
        title: getSurvey.title,
        content: getSurvey.maincontent,
        link: getSurvey.link,
        questionList: getSurvey.questionList.map((q: any) => ({
          ...q,
          type: String(q.type), // ✅ 숫자를 문자열로 변환
        })),
      });
    }
  }, [getSurvey]);

  const generateUniqueLink = () => {
    return `link-${Date.now().toString(36)}-${Math.floor(Math.random() * 10000)}`;
  };

  // ✅ 질문 추가
  const handleAddQuestion = () => {
    append({
      content: '',
      requireYn: 'N',
      type: '0', // 기본 객관식
      order: questionFields.length + 1,
      optionList: [],
    });
  };

  // ✅ 질문 삭제 + order 재정렬
  const handleRemoveQuestion = (qIndex: number) => {
    remove(qIndex);
    setTimeout(() => {
      const current = form.getValues('questionList');
      current.forEach((q, i) => (q.order = i + 1));
      form.reset({ ...form.getValues(), questionList: current }); // 🔥 reset을 써야 id 재정렬됨
    }, 0);
  };

  const handleAddModify = () => {
    handleModal({
      isOpen: true,
      title: '확인',
      contents: `링크를 만드시겠습니까?`,
      type: 'select',
      depth: 2,
      callback: () => {
        const uuid = generateUniqueLink();
        form.setValue('link', uuid);
      },
    });
  };

  const onSubmit = (data: PostSurveyApiForm) => {
    if (data?.title?.trim() === '') {
      handleModal({
        isOpen: true,
        title: '알림',
        contents: '설문 제목을 입력해주세요.',
        type: 'alert',
      });
      return;
    }
    handleModal({
      isOpen: true,
      title: '확인',
      contents: '저장하시겠습니까?',
      type: 'select',
      depth: 2,
      callback: () => {
        postSurvey(
          {
            ...data,
            schoolOid: Number(school?.oid),
            schoolSub: String(school?.mySchoolSubList[0]),
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                if (data?.link) {
                  patchSurveyOidLink({
                    oid: res.data.result.surveyOid,
                    link: data.link,
                    schoolOid: Number(school?.oid),
                  });
                }
                handleModal({
                  isOpen: true,
                  title: '확인',
                  contents: '저장 완료되었습니다.',
                  type: 'alert',
                });
              }
              resetModal(1);
            },
          },
        );
      },
    });
  };

  return (
    <div className='modal_body gray_modal'>
      <Tabs defaultActiveKey='tab1' className='my_mini_tabs mb-20px max-228'>
        <Tab eventKey='tab1' title='질문'>
          <p className='mini_title mb-10px'>제목</p>
          <Controller
            name='title'
            control={form.control}
            render={({ field }) => (
              <input
                {...field}
                type='text'
                className='my_input'
                placeholder='설문제목을 작성해주세요.'
              />
            )}
          />
          <div className='survey_gap_30' /> {/* 여백 추가 */}
          <p className='mini_title mb-10px'>내용</p>
          <div className='mb-20px'>
            <EditorUc
              control={form.control}
              name='content'
              maxImageWidth={600}
            />
          </div>
          <p className='mini_title mb-10px'>질문</p>
          {questionFields.map((question, qIndex) => {
            const type = form.watch(`questionList.${qIndex}.type`);
            return (
              <div key={question.id} className='text_editor_wrap mb-20px'>
                <div className='flex_end set_q_header'>
                  <SelectBox
                    name={`questionList.${qIndex}.type`}
                    control={form.control}
                    className='w-150px mb-15px mt-10px ml-5px z-index-1000'
                    list={[
                      { value: '0', label: '객관식' },
                      { value: '1', label: '주관식' },
                    ]}
                  />
                  <button
                    type='button'
                    className='delete_icon mlr-10px mt-10px z-index-1000'
                    onClick={() => handleRemoveQuestion(qIndex)}
                  />
                </div>
                <div className='text_editor_wrap editor_sec mb-20px'>
                  <QuillEditorUc
                    control={form.control}
                    name={`questionList.${qIndex}.content`}
                    placeholder='질문을 작성해주세요.'
                  />
                </div>
                {Number(type) === 0 && (
                  <OptionList control={form.control} qIndex={qIndex} />
                )}
              </div>
            );
          })}
          {/* 질문 추가 버튼 */}
          <TotalBtn
            btnText='+ 질문 추가'
            className='line w-120px h-40px f-15px'
            onClick={handleAddQuestion}
          />
          <div className='flex_end g-8px'>
            {/* <TotalBtn
              btnText={`링크 만들기`}
              className='line w-115px h-46px'
              onClick={handleAddModify}
            /> */}
            <TotalBtn
              btnText='저장'
              className='color1 w-92px h-46px'
              onClick={form.handleSubmit(onSubmit)}
            />
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default SurveyModal;

const OptionList = ({ control, qIndex }: { control: any; qIndex: number }) => {
  const { fields, append, remove, update } = useFieldArray({
    control,
    name: `questionList.${qIndex}.optionList`,
  });

  const options = useWatch({
    control,
    name: `questionList.${qIndex}.optionList`,
  });

  // ✅ 보기(optionList) 순서 자동 재정렬
  useEffect(() => {
    if (options && options.length > 0) {
      options.forEach((opt: any, idx: number) => {
        if (opt.order !== idx + 1) {
          update(idx, { ...opt, order: idx + 1 });
        }
      });
    }
  }, [options, update]);

  return (
    <div className='option_list mt-20px'>
      <p className='mini_title mb-10px'>객관식 보기응답</p>
      {fields.map((option, oIndex) => (
        <div key={option.id} className='flex_between mb-10px'>
          <input
            {...control.register(
              `questionList.${qIndex}.optionList.${oIndex}.content`,
            )}
            className='border px-5px h-30px rounded pl-10px'
          />
          {/* <button
            type='button'
            onClick={() => remove(oIndex)}
            className='line w-60px h-32px'
          >
            삭제
          </button> */}
          <button
            type='button'
            className='delete_icon ml-10px'
            onClick={() => remove(oIndex)}
          />
        </div>
      ))}
      <TotalBtn
        btnText='+ 추가'
        className='line w-65px h-34px f-15px'
        onClick={() => append({ content: '', order: fields.length + 1 })}
      />
    </div>
  );
};
