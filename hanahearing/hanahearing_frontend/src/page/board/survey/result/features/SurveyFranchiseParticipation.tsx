import {
  SurveyFranchiseParticipationData,
  GetSurveySurveyIdAggregationForm,
} from '../../interface';
import { useModal } from '../../../../../common/hooks/useModal';
import FranchiseConfirmersModal from '../../../../../common/component/modal/FranchiseConfirmersModal';
import { adaptSurveyParticipantData } from '../../../../../common/utils/modalAdapters';

type Props = {
  surveyData: GetSurveySurveyIdAggregationForm;
};

const SurveyFranchiseParticipation = ({ surveyData }: Props) => {
  const { handleModal } = useModal();

  const handleFranchiseClick = (
    franchise: SurveyFranchiseParticipationData,
  ) => {
    const adaptedParticipants = (franchise.participants ?? []).map(
      adaptSurveyParticipantData,
    );

    handleModal({
      isOpen: true,
      type: '',
      contents: (
        <FranchiseConfirmersModal
          participants={adaptedParticipants}
          config={{
            centerName: franchise.centerName,
            columnLabel: '참여 시각',
            emptyMessage: '참여자가 없습니다',
            formatDate: false,
          }}
        />
      ),
      modalSize: 'md',
      title: `${franchise.centerName} 참여자 목록`,
      className: 'my_modal',
    });
  };

  const participated = surveyData.participatedFranchises || [];
  const unparticipated = surveyData.unparticipatedFranchises || [];

  // If no data, don't render
  if (!participated.length && !unparticipated.length) {
    return null;
  }

  return (
    <div className="card mycard mt-20px">
      <div className="card-body">
        <h3 className="card_heading mb-20px d-flex align-items-center">
          가맹점 조회 현황
          <span className="ms-2 badge badge_custom">
            조회 {surveyData.participatedFranchiseCount}/
            {surveyData.totalFranchiseCount}
          </span>
        </h3>

        <div className="table_scroll">
          <table className="table table-bordered my_table table_detail">
            <colgroup>
              <col style={{ width: '200px' }} />
            </colgroup>
            <tbody>
              {participated.length > 0 && (
                <tr>
                  <th>확인 가맹점</th>
                  <td className="pd-10px">
                    <div className="d-flex flex-wrap gap_8_6px">
                      {participated.map((franchise) => (
                        <div
                          className="d-flex align-items-center center_article"
                          key={franchise.franchiseId}
                        >
                          <span
                            className="center_name"
                            onClick={() => handleFranchiseClick(franchise)}
                          >
                            {franchise.centerName}
                          </span>
                          <span className="f-14">
                            ({franchise.firstParticipantName},{' '}
                            <span className="center_date">
                              {franchise.firstParticipatedAt}
                            </span>
                            )
                          </span>
                          {!franchise.isOwnerParticipated && (
                            <span className="text-danger">점주미확인</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              )}
              {unparticipated.length > 0 && (
                <tr>
                  <th>미확인 가맹점</th>
                  <td className="pd-10px">
                    <div className="d-flex flex-wrap gap_8_10px">
                      {unparticipated.map((franchise) => (
                        <span
                          key={franchise.franchiseId}
                          className="center_name2"
                        >
                          {franchise.centerName}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SurveyFranchiseParticipation;
