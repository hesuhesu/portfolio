export const getCookie = (name: string): string | null => {
  const cookieString = document.cookie;
  console.log(cookieString);
  const cookies = cookieString.split('; ');
  for (let cookie of cookies) {
    const [key, value] = cookie.split('=');
    if (key === name) return decodeURIComponent(value);
  }
  return null;
};
