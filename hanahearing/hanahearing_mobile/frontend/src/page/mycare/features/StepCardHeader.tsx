type StepStatus = 'pending' | 'active' | 'done';

interface Step {
  id: number;
  stepLabel: string; // "STEP 1"
  date: string;
  status: StepStatus;
  title: string;
  subtitle: string;
  detail?: string;
  icon: React.ReactNode;
}

interface Props {
  step: Step;
}

const STATUS_LABEL: Record<StepStatus, string> = {
  pending: '미진행',
  active: '진행 중',
  done: '완료',
};

const StepCardHeader = ({ step }: Props) => {
  return (
    <div className="step_header_content">
      <div className="step_header_top">
        <span className={`step_label step--${step.status}`}>
          {step.stepLabel}
        </span>
        {step.date ? <span className="step_date">{step.date}</span> : null}
      </div>
      <div className="step_title_row">
        <span className={`step_badge step--${step.status}`}>
          {STATUS_LABEL[step.status]}
        </span>
        <h4
          className={`step_title${step.status === 'active' ? ' step_title--active' : ''}`}
        >
          {step.title}
        </h4>
      </div>
      <p className="step_subtitle">{step.subtitle}</p>
    </div>
  );
};

export default StepCardHeader;
