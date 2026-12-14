import { GetSurveySurveyIdForm } from '../../interface';
import EditorView from '../../../../../common/component/editor/EditorView';

const Header = ({
  getSurveySurveyId,
}: {
  getSurveySurveyId: GetSurveySurveyIdForm;
}) => {
  return (
    <>
      <div className="card mycard ">
        <div className="card-body">
          <h3 className="card_heading2 mb-20px">{getSurveySurveyId?.title}</h3>
          <div className="divider"></div>
          <EditorView
            content={getSurveySurveyId?.description ?? ''}
            minHeight={120}
            maxHeight={300}
          />
        </div>
      </div>
    </>
  );
};

export default Header;
