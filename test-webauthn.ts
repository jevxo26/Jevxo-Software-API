import { verifyAuthenticationResponse } from '@simplewebauthn/server';
type AuthOpts = Parameters<typeof verifyAuthenticationResponse>[0];
let opts: AuthOpts = {} as AuthOpts;
console.log(opts);
