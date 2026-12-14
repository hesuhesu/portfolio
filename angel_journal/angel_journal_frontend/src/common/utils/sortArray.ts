type Order = 'asc' | 'desc';

export function sortArray<T>(data: T[], key: keyof T, order: Order): T[] {
  return [...data].sort((a, b) => {
    const x = a[key];
    const y = b[key];

    // 날짜형식 비교
    if (
      typeof x === 'string' &&
      typeof y === 'string' &&
      !isNaN(Date.parse(x))
    ) {
      const dx = new Date(x).getTime();
      const dy = new Date(y).getTime();
      return order === 'asc' ? dx - dy : dy - dx;
    }

    // 기본 문자열 비교
    return order === 'asc'
      ? String(x).localeCompare(String(y))
      : String(y).localeCompare(String(x));
  });
}
