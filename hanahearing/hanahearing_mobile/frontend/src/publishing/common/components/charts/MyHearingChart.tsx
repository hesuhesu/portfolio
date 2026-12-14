import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

interface ChartPoint {
  label: string;
  value: number;
}

// 더미 데이터
const DUMMY_DATA: ChartPoint[] = [
  { label: '1월', value: 62 },
  { label: '2월', value: 64 },
  { label: '3월', value: 55 },
  { label: '4월', value: 48 },
  { label: '5월', value: 44 },
  { label: '6월', value: 42 },
];

const MyHearingChart = () => {
  return (
    <div
      className="my_hearing_chart"
      style={{
        backgroundColor: '#E4FFF6',
        borderRadius: 16,
        padding: '0 40px',
        width: '100%',
      }}
    >
      <ResponsiveContainer width="100%" height={100}>
        <LineChart
          data={DUMMY_DATA}
          margin={{ top: 8, right: 8, bottom: 8, left: 8 }}
        >
          {/* 축은 숨기되, 점이 위아래로 잘리지 않게 여백용으로만 사용 */}
          <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
          <Line
            type="linear"
            dataKey="value"
            stroke="#00BB7E"
            strokeWidth={1}
            dot={{ r: 3, fill: '#00BB7E', strokeWidth: 0 }}
            activeDot={false}
            isAnimationActive
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MyHearingChart;
