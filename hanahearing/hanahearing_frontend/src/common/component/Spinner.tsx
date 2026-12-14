import { CSSProperties } from 'react';
import { BeatLoader } from 'react-spinners';

const override: CSSProperties = {
  display: 'block',
  margin: '0 auto',
  borderColor: 'red',
};

export default function Spinner() {
  return (
    <div className="spinner-background">
      <BeatLoader
        loading={true}
        color="#1c2e5e"
        size={12}
        className="spinner"
      />
    </div>
  );
}
