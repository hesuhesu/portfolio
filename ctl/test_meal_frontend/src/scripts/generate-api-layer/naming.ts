// utils/naming.ts

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function segmentToPascal(segment: string) {
  return segment
    .replace(/[{}]/g, '')
    .split('-')
    .map((part) =>
      part
        .replace(/[-_.:]/g, ' ')
        .split(' ')
        .filter(Boolean)
        .map(capitalize)
        .join(''),
    )
    .join('');
}

export function buildApiFunctionName(method: string, fullUrl: string) {
  const path = fullUrl.replace('/api/', '');
  const name = path.split('/').filter(Boolean).map(segmentToPascal).join('');
  return method.toLowerCase() + name;
}

export function buildInterfaceName(method: string, fullUrl: string) {
  const path = fullUrl.replace('/api/', '');
  const name = path.split('/').filter(Boolean).map(segmentToPascal).join('');
  return capitalize(method.toLowerCase()) + name;
}
