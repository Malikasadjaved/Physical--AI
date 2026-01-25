export interface AuthorizationCode {

  code: string;

  client_id: string;

  redirect_uri: string;

  scope: string;

  user_id: string;

  code_challenge?: string;

  code_challenge_method?: string;

  expires_at: number;

  used: boolean;

}



const authCodes = new Map<string, AuthorizationCode>();



function base64URLEncode(buffer: ArrayBuffer): string {

  const bytes = new Uint8Array(buffer);

  let binary = '';

  for (let i = 0; i < bytes.length; i++) {

    binary += String.fromCharCode(bytes[i]);

  }

  return btoa(binary)

    .replace(/\+/g, '-')

    .replace(/\//g, '_')

    .replace(/=/g, '');

}



export function createAuthorizationCode(data: {

  client_id: string;

  redirect_uri: string;

  scope: string;

  user_id: string;

  code_challenge?: string;

  code_challenge_method?: string;

}): string {

  const array = new Uint8Array(32);

  crypto.getRandomValues(array);

  const code = base64URLEncode(array.buffer);



  const expiresAt = Date.now() + 10 * 60 * 1000;



  authCodes.set(code, {

    code,

    ...data,

    expires_at: expiresAt,

    used: false,

  });



  setTimeout(() => {

    authCodes.delete(code);

  }, 11 * 60 * 1000);



  return code;

}



export async function validateAuthorizationCode(

  code: string,

  clientId: string,

  redirectUri: string,

  codeVerifier?: string

): Promise<AuthorizationCode | null> {

  const authCode = authCodes.get(code);



  if (!authCode) return null;

  if (authCode.used) return null;

  if (authCode.expires_at < Date.now()) return null;

  if (authCode.client_id !== clientId) return null;

  if (authCode.redirect_uri !== redirectUri) return null;



  if (authCode.code_challenge && codeVerifier) {

    const encoder = new TextEncoder();

    const data = encoder.encode(codeVerifier);

    const hashBuffer = await crypto.subtle.digest('SHA-256', data);

    const hash = base64URLEncode(hashBuffer);



    if (hash !== authCode.code_challenge) return null;

  }



  authCode.used = true;

  return authCode;

}