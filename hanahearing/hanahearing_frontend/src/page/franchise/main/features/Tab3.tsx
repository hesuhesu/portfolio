import { useState } from 'react';
import { GetFranchiseContractForm } from '../../interface/main';

type BirthdayItem = {
  dday: string;
  contractDate: string;
  birthDate: string;
  centerName: string;
  name: string;
  contractStatus: string;
};

type SortKey = keyof BirthdayItem;

const Tab3 = ({
  getFranchiseContract,
}: {
  getFranchiseContract: GetFranchiseContractForm;
}) => {
  const [filters, setFilters] = useState<BirthdayItem>({
    dday: '',
    contractDate: '',
    birthDate: '',
    centerName: '',
    name: '',
    contractStatus: '',
  });

  const [sortConfig, setSortConfig] = useState<{
    key: SortKey;
    direction: 'asc' | 'desc' | null;
  } | null>(null);

  const handleFilterChange = (key: SortKey, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSort = (key: SortKey) => {
    if (sortConfig?.key === key) {
      // 순서: null → asc → desc → null
      if (sortConfig.direction === null) {
        setSortConfig({ key, direction: 'asc' });
      } else if (sortConfig.direction === 'asc') {
        setSortConfig({ key, direction: 'desc' });
      } else {
        setSortConfig(null);
      }
    } else {
      setSortConfig({ key, direction: 'asc' });
    }
  };

  const filteredList = getFranchiseContract?.list.filter((item) => {
    return (
      (item.dday || '').includes(filters.dday) &&
      (item.contractDate || '').includes(filters.contractDate) &&
      (item.birthDate || '').includes(filters.birthDate) &&
      (item.centerName || '').includes(filters.centerName) &&
      (item.name || '').includes(filters.name) &&
      (item.contractStatus || '').includes(filters.contractStatus)
    );
  });

  const sortedList = [...(filteredList || [])];
  if (sortConfig && sortConfig.direction) {
    sortedList.sort((a, b) => {
      let aValue = a[sortConfig.key] || '';
      let bValue = b[sortConfig.key] || '';

      if (sortConfig.key === 'dday') {
        // D-DAY 값에서 방향과 숫자 추출
        const extractDday = (val: string) => {
          const match = val.match(/D([+-])(\d+)/);
          if (!match) return { sign: 1, number: 0 }; // D0 처리
          const sign = match[1] === '+' ? 1 : -1;
          const number = parseInt(match[2], 10);
          return { sign, number };
        };

        const aDday = extractDday(aValue);
        const bDday = extractDday(bValue);

        // 음수 우선 정렬 → 그 안에서 숫자 비교
        if (aDday.sign !== bDday.sign) {
          return sortConfig.direction === 'asc'
            ? aDday.sign - bDday.sign
            : bDday.sign - aDday.sign;
        } else {
          // 같은 부호라면 숫자 비교
          if (aDday.sign === -1) {
            // 둘 다 음수일 때: 큰 음수가 작은 숫자로 취급 (예: D-10 < D-1)
            return sortConfig.direction === 'asc'
              ? bDday.number - aDday.number
              : aDday.number - bDday.number;
          } else {
            // 둘 다 양수일 때: 작은 숫자가 먼저
            return sortConfig.direction === 'asc'
              ? aDday.number - bDday.number
              : bDday.number - aDday.number;
          }
        }
      } else {
        // dday 외 — BE와 동일: 한글 → 영문 → 숫자
        const dir = sortConfig.direction === 'asc' ? 1 : -1;
        const aStr = String(aValue ?? '').trim();
        const bStr = String(bValue ?? '').trim();
        const aEmpty = aStr === '';
        const bEmpty = bStr === '';
        if (aEmpty && bEmpty) return 0;
        if (aEmpty) return 1;
        if (bEmpty) return -1;
        const scriptGroup = (s: string) => {
          const c = s.charAt(0);
          if (/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(c)) return 1;
          if (/[A-Za-zＡ-Ｚａ-ｚ]/.test(c)) return 2;
          if (/[0-9０-９]/.test(c)) return 3;
          return 4;
        };
        const g = scriptGroup(aStr) - scriptGroup(bStr);
        if (g !== 0) return g * dir;
        return (
          aStr.localeCompare(bStr, 'ko', {
            numeric: true,
            sensitivity: 'base',
          }) * dir
        );
      }
    });
  }
  const getSortIndicator = (key: SortKey) => {
    if (sortConfig?.key !== key || !sortConfig.direction) return '';
    return sortConfig.direction === 'asc' ? '' : '';
  };

  const getSortClass = (key: SortKey) => {
    if (sortConfig?.key !== key || !sortConfig.direction)
      return 'sorting_default';
    return sortConfig.direction === 'asc' ? 'sorting_up' : 'sorting_down';
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">계약서 목록</h3>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '200px' }} />
              <col style={{ width: '300px' }} />
              <col style={{ width: '300px' }} />
              <col style={{ width: '160px' }} />
            </colgroup>
            <thead>
              <tr>
                <th rowSpan={2}>No.</th>
                {/* No. 열은 정렬 기능을 제외합니다. */}
                <th
                  onClick={() => handleSort('dday')}
                  className={`sorting ${getSortClass('dday')}`}
                >
                  D-DAY
                  {getSortIndicator('dday')}
                </th>
                <th
                  onClick={() => handleSort('contractDate')}
                  className={`sorting ${getSortClass('contractDate')}`}
                >
                  계약서 작성 일자
                  {getSortIndicator('contractDate')}
                </th>
                <th
                  onClick={() => handleSort('birthDate')}
                  className={`sorting ${getSortClass('birthDate')}`}
                >
                  계약서 갱신 일자
                  {getSortIndicator('birthDate')}
                </th>
                <th
                  onClick={() => handleSort('centerName')}
                  className={`sorting ${getSortClass('centerName')}`}
                >
                  가맹점
                  {getSortIndicator('centerName')}
                </th>
                <th
                  onClick={() => handleSort('name')}
                  className={`sorting ${getSortClass('name')}`}
                >
                  대표자
                  {getSortIndicator('name')}
                </th>
                <th
                  onClick={() => handleSort('contractStatus')}
                  className={`sorting ${getSortClass('contractStatus')}`}
                >
                  계약서 작성 상태
                  {getSortIndicator('contractStatus')}
                </th>
              </tr>
              <tr>
                {/* <th></th> */}
                <th className="px-5px">
                  <input
                    type="text"
                    value={filters.dday}
                    onChange={(e) => handleFilterChange('dday', e.target.value)}
                    placeholder="필터"
                    className="form-control"
                  />
                </th>
                <th className="px-5px">
                  <input
                    type="text"
                    value={filters.contractDate}
                    onChange={(e) =>
                      handleFilterChange('contractDate', e.target.value)
                    }
                    placeholder="필터"
                    className="form-control"
                  />
                </th>
                <th className="px-5px">
                  <input
                    type="text"
                    value={filters.birthDate}
                    onChange={(e) =>
                      handleFilterChange('birthDate', e.target.value)
                    }
                    placeholder="필터"
                    className="form-control"
                  />
                </th>
                <th className="px-5px">
                  <input
                    type="text"
                    value={filters.centerName}
                    onChange={(e) =>
                      handleFilterChange('centerName', e.target.value)
                    }
                    placeholder="필터"
                    className="form-control"
                  />
                </th>
                <th className="px-5px">
                  <input
                    type="text"
                    value={filters.name}
                    onChange={(e) => handleFilterChange('name', e.target.value)}
                    placeholder="필터"
                    className="form-control"
                  />
                </th>
                <th className="px-5px">
                  <select
                    value={filters.contractStatus}
                    onChange={(e) =>
                      handleFilterChange('contractStatus', e.target.value)
                    }
                    className="form-control form-select"
                  >
                    <option value="">전체</option>
                    <option value="1">작성중</option>
                    <option value="2">아직불가</option>
                    <option value="3">작성완료</option>
                  </select>
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedList.map((item, index) => (
                <tr
                  // key={item.centerName || index}
                  className={item.dday?.includes('+') ? 'grey' : ''}
                >
                  <td className="text-center">{index + 1}</td>
                  <td
                    className={
                      item.dday?.includes('+')
                        ? 'text-center text-danger'
                        : 'text-center'
                    }
                  >
                    {item.dday ? item.dday : '-'}
                  </td>
                  <td className="text-center">
                    {item.contractStatus === '3' && item.contractDate !== null
                      ? item.contractDate
                      : '-'}
                  </td>
                  <td className="text-center">
                    {item.birthDate !== null ? item.birthDate : '-'}
                  </td>
                  <td className="text-center">{item.centerName}</td>
                  <td className="text-center">{item.name}</td>
                  <td className="text-center">
                    {item.contractStatus === '1' && (
                      <span className="pill_status color-1">작성중</span>
                    )}
                    {item.contractStatus === '2' && (
                      <span className="pill_status color-3">아직불가</span>
                    )}
                    {item.contractStatus === '3' && (
                      <span className="pill_status color-4">작성완료</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tab3;
