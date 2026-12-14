import base64 from 'base-64';

export function authCheck(url: string = 'default') {
  const token =
    url === 'default'
      ? localStorage.getItem('angel_accessToken')
      : localStorage.getItem('kio_angel_accessToken');
  if (!token) {
    return 1;
  }

  try {
    const payload = token.split('.')[1];
    const decodedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(
      decodeURIComponent(escape(base64.decode(decodedPayload))),
    );

    if (!decoded || !decoded.exp) {
      if (url === 'default') localStorage.removeItem('angel_accessToken');
      else if (url === 'kio') localStorage.removeItem('kio_angel_accessToken');
      return 2;
    }

    // if (decoded.exp < Date.now() / 1000) {
    //   return decoded;
    // }
    return decoded;
  } catch (error) {
    console.error('[authCheck error]', error);
    if (url === 'default') localStorage.removeItem('angel_accessToken');
    else if (url === 'kio') localStorage.removeItem('kio_angel_accessToken');
    return;
  }
}
