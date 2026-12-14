import { PutSurveySurveyIdApiForm } from '../../interface';
import { Control } from 'react-hook-form';
import EditorUc from '../../../../../common/component/editor/EditorUc';

type DescriptionFormValues = {
  description: string;
};

type HeaderProps = {
  postSurvey: PutSurveySurveyIdApiForm;
  setPostSurvey: React.Dispatch<React.SetStateAction<PutSurveySurveyIdApiForm>>;
  descriptionControl: Control<DescriptionFormValues>;
  watchDescription: string;
};

const Header = ({
  postSurvey,
  setPostSurvey,
  descriptionControl,
  watchDescription,
}: HeaderProps) => {
  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <input
            type="text"
            className="card_heading2 mb-20px form-control-plaintext"
            style={{ padding: '0' }}
            placeholder="설문지 제목"
            defaultValue={postSurvey.title ?? ''}
            onChange={(e) => {
              setPostSurvey((prev) => ({
                ...prev,
                title: e.target.value,
              }));
            }}
          />
          <div className="divider"></div>
          <EditorUc
            control={descriptionControl}
            name={'description'}
            content={watchDescription}
            height={150}
            enableImage={true}
          />
        </div>
      </div>
    </>
  );
};

export default Header;
