type PaginationItem = number | 'gap';

export function getPaginationItems(
  current: number,
  total: number,
): PaginationItem[] {
  const pages: PaginationItem[] = [];

  const siblings = 1;
  const boundary = 2;

  for (let i = 1; i <= total; i++) {
    const isStart = i <= boundary;
    const isEnd = i > total - boundary;
    const isNearCurrent = Math.abs(i - current) <= siblings;

    if (isStart || isEnd || isNearCurrent) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== 'gap') {
      pages.push('gap');
    }
  }

  return pages;
}
