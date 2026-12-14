import base64 from 'base-64';

export function authCheck() {
  const token = localStorage.getItem('t-nectAccessToken');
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
      localStorage.removeItem('t-nectAccessToken');
      return 2;
    }

    // if (decoded.exp < Date.now() / 1000) {
    //   return decoded;
    // }
    return decoded;
  } catch (error) {
    console.error('[authCheck error]', error);
    localStorage.removeItem('t-nectAccessToken');
    return;
  }
}
