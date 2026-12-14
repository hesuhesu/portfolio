/** 위험도 등급 표시 — 퍼블·위험도 등급 설정(DEGREE_META) 기준 */
export const WORK_PROGRESS_DEGREE_META = [
  {
    degree: 'D0',
    badgeClass: 'green',
    cardClass: 'lightgreen',
    title: '특이사항 없음',
    cardSubtitle: '특이사항 없음',
  },
  {
    degree: 'D1',
    badgeClass: 'blue',
    cardClass: 'lightblue',
    title: 'User 검토',
    cardSubtitle: 'User 검토 필요',
  },
  {
    degree: 'D2',
    badgeClass: 'orange',
    cardClass: 'orange',
    title: '팀장 승인',
    cardSubtitle: '팀장 승인 필요',
  },
  {
    degree: 'D3',
    badgeClass: 'red',
    cardClass: 'red',
    title: '관리자 승인',
    cardSubtitle: '관리자 승인 필요',
  },
] as const;

export const getWorkProgressDegreeDisplay = (degree?: string) => {
  const meta = WORK_PROGRESS_DEGREE_META.find((item) => item.degree === degree);

  if (!meta) {
    return {
      badgeClass: 'grey',
      cardClass: 'grey',
      badgeLabel: degree ?? '-',
      cardSubtitle: '-',
    };
  }

  return {
    badgeClass: meta.badgeClass,
    cardClass: meta.cardClass,
    badgeLabel: `${meta.degree} ${meta.title}`,
    cardSubtitle: meta.cardSubtitle,
  };
};
