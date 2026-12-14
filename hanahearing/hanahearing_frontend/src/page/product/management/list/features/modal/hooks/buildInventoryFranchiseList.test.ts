import {
  buildInventoryFranchiseList,
  isDirectManagedFranchiseCode,
  isDirectStoreAccount,
  isInventorySelectableFranchise,
} from './buildInventoryFranchiseList';

describe('buildInventoryFranchiseList', () => {
  const all = [
    { franchiseId: 9999, centerName: '본부', franchiseCode: 'HQ' },
    { franchiseId: 1, centerName: '강남센터', franchiseCode: 'HH' },
    { franchiseId: 2, centerName: '가맹A', franchiseCode: 'G' },
    { franchiseId: 3, centerName: '직영B', franchiseCode: 'H' },
    { franchiseId: 0, centerName: '전체', franchiseCode: '' },
  ];

  it('본부 가상 가맹은 선택 대상에서 제외', () => {
    expect(isInventorySelectableFranchise(all[0])).toBe(false);
    expect(isInventorySelectableFranchise(all[4])).toBe(false);
    expect(isInventorySelectableFranchise(all[1])).toBe(true);
  });

  it('직영 코드 H/HH 판별', () => {
    expect(isDirectManagedFranchiseCode('H')).toBe(true);
    expect(isDirectManagedFranchiseCode('HH')).toBe(true);
    expect(isDirectManagedFranchiseCode('G')).toBe(false);
  });

  it('본부(role 1)는 전체(본부 제외)', () => {
    const list = buildInventoryFranchiseList({
      role: '1',
      allFranchises: all,
      myFranchises: [],
    });
    expect(list.map((f) => f.franchiseId)).toEqual([1, 2, 3]);
  });

  it('직영 계정은 전체 중 H/HH만', () => {
    const list = buildInventoryFranchiseList({
      role: '2',
      allFranchises: all,
      myFranchises: [
        { franchiseId: 1, centerName: '강남센터', franchiseCode: 'HH' },
      ],
      myFranchisesReady: true,
    });
    expect(list.map((f) => f.franchiseId)).toEqual([1, 3]);
    expect(isDirectStoreAccount([{ franchiseCode: 'HH' }])).toBe(true);
  });

  it('일반 가맹은 소속만', () => {
    const list = buildInventoryFranchiseList({
      role: '3',
      allFranchises: all,
      myFranchises: [
        { franchiseId: 2, centerName: '가맹A', franchiseCode: 'G' },
      ],
      myFranchisesReady: true,
    });
    expect(list.map((f) => f.franchiseId)).toEqual([2]);
  });

  it('소속 미로딩 시 가맹/직영은 빈 목록', () => {
    const list = buildInventoryFranchiseList({
      role: '2',
      allFranchises: all,
      myFranchises: undefined,
      myFranchisesReady: false,
    });
    expect(list).toEqual([]);
  });
});
