import { useMemo } from 'react';

function buildParams<T extends Record<string, any>>(
  defaults: T,
  overrides?: Partial<T>,
): T {
  return {
    ...defaults,
    ...Object.fromEntries(
      Object.entries(overrides ?? {}).filter(
        ([, value]) => value !== undefined && value !== null,
      ),
    ),
  };
}

// const params = useQueryParams(defaultHealthCheckParams, {
//   schoolOid: selectedSchool?.oid,
//   date: dayjs().format('YYYY-MM-DD'),
// });

export function useFilterParams<T extends Record<string, any>>(
  defaultParams: T,
  dynamicParams?: Partial<T>,
) {
  return useMemo(
    () => buildParams(defaultParams, dynamicParams),
    [defaultParams, dynamicParams],
  );
}
