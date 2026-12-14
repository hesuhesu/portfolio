import StepCard from './StepCard';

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
  steps: Step[]; // 2~4개
}

const StepGroup = ({ steps }: Props) => {
  return (
    <div className="step_group">
      {steps.map((step, idx) => (
        <StepCard key={step.id} step={step} isLast={idx === steps.length - 1} />
      ))}
    </div>
  );
};

export default StepGroup;
