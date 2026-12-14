export const formatPhoneNumber = (rawValue: string): string => {
  const digits = rawValue.replace(/\D/g, '');
  let formatted = '';

  if (digits.startsWith('02')) {
    if (digits.length <= 2) {
      formatted = digits;
    } else if (digits.length <= 5) {
      formatted = digits.replace(/^(\d{2})(\d{1,3})/, '$1-$2');
    } else if (digits.length <= 9) {
      formatted = digits.replace(/^(\d{2})(\d{3})(\d{1,4})/, '$1-$2-$3');
    } else {
      formatted = digits.replace(/^(\d{2})(\d{4})(\d{4}).*/, '$1-$2-$3');
    }
  } else {
    if (digits.length <= 3) {
      formatted = digits;
    } else if (digits.length <= 6) {
      formatted = digits.replace(/^(\d{3})(\d{1,3})/, '$1-$2');
    } else if (digits.length <= 10) {
      formatted = digits.replace(/^(\d{3})(\d{3})(\d{1,4})/, '$1-$2-$3');
    } else {
      formatted = digits.replace(/^(\d{3})(\d{4})(\d{4}).*/, '$1-$2-$3');
    }
  }

  return formatted;
};
