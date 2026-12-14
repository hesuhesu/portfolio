import React from 'react';

// 결제 할부 개월 옵션 렌더링
export default function InstallmentMonthOptions() {
  const list = [];
  for (let i = 0; i < 25; i++) {
    list.push(i.toString().padStart(2, '0'));
  }

  return (
    <>
      {list.map((month) => (
        <option key={month} value={month}>
          {month === '00' ? '일시불' : month}
        </option>
      ))}
    </>
  );
}
