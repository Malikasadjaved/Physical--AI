(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/5841a_arctic_dist_ff134c55._.js",
"[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OAuth2Tokens",
    ()=>OAuth2Tokens,
    "createS256CodeChallenge",
    ()=>createS256CodeChallenge,
    "generateCodeVerifier",
    ()=>generateCodeVerifier,
    "generateState",
    ()=>generateState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/base64.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha256$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha256.js [middleware-edge] (ecmascript)");
;
;
class OAuth2Tokens {
    data;
    constructor(data){
        this.data = data;
    }
    tokenType() {
        if ("token_type" in this.data && typeof this.data.token_type === "string") {
            return this.data.token_type;
        }
        throw new Error("Missing or invalid 'token_type' field");
    }
    accessToken() {
        if ("access_token" in this.data && typeof this.data.access_token === "string") {
            return this.data.access_token;
        }
        throw new Error("Missing or invalid 'access_token' field");
    }
    accessTokenExpiresInSeconds() {
        if ("expires_in" in this.data && typeof this.data.expires_in === "number") {
            return this.data.expires_in;
        }
        throw new Error("Missing or invalid 'expires_in' field");
    }
    accessTokenExpiresAt() {
        return new Date(Date.now() + this.accessTokenExpiresInSeconds() * 1000);
    }
    hasRefreshToken() {
        return "refresh_token" in this.data && typeof this.data.refresh_token === "string";
    }
    refreshToken() {
        if ("refresh_token" in this.data && typeof this.data.refresh_token === "string") {
            return this.data.refresh_token;
        }
        throw new Error("Missing or invalid 'refresh_token' field");
    }
    hasScopes() {
        return "scope" in this.data && typeof this.data.scope === "string";
    }
    scopes() {
        if ("scope" in this.data && typeof this.data.scope === "string") {
            return this.data.scope.split(" ");
        }
        throw new Error("Missing or invalid 'scope' field");
    }
    idToken() {
        if ("id_token" in this.data && typeof this.data.id_token === "string") {
            return this.data.id_token;
        }
        throw new Error("Missing or invalid field 'id_token'");
    }
}
function createS256CodeChallenge(codeVerifier) {
    const codeChallengeBytes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha256$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sha256"])(new TextEncoder().encode(codeVerifier));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(codeChallengeBytes);
}
function generateCodeVerifier() {
    const randomValues = new Uint8Array(32);
    crypto.getRandomValues(randomValues);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(randomValues);
}
function generateState() {
    const randomValues = new Uint8Array(32);
    crypto.getRandomValues(randomValues);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(randomValues);
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArcticFetchError",
    ()=>ArcticFetchError,
    "OAuth2RequestError",
    ()=>OAuth2RequestError,
    "createOAuth2Request",
    ()=>createOAuth2Request,
    "encodeBasicCredentials",
    ()=>encodeBasicCredentials,
    "sendTokenRequest",
    ()=>sendTokenRequest,
    "sendTokenRevocationRequest",
    ()=>sendTokenRevocationRequest
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/base64.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
;
;
function createOAuth2Request(endpoint, body) {
    const request = new Request(endpoint, {
        method: "POST",
        body
    });
    request.headers.set("Content-Type", "application/x-www-form-urlencoded");
    request.headers.set("Accept", "application/json");
    request.headers.set("User-Agent", "arctic");
    return request;
}
function encodeBasicCredentials(username, password) {
    const bytes = new TextEncoder().encode(`${username}:${password}`);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64"])(bytes);
}
async function sendTokenRequest(request) {
    let response;
    try {
        response = await fetch(request);
    } catch (e) {
        throw new ArcticFetchError(e);
    }
    let data;
    try {
        data = await response.json();
    } catch  {
        throw new Error("Failed to parse response body");
    }
    if (typeof data !== "object" || data === null) {
        throw new Error("Unexpected response body data");
    }
    if ("error" in data && typeof data.error === "string") {
        const error = createOAuth2RequestError(data);
        throw error;
    }
    return new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["OAuth2Tokens"](data);
}
async function sendTokenRevocationRequest(request) {
    let response;
    try {
        response = await fetch(request);
    } catch (e) {
        throw new ArcticFetchError(e);
    }
    if (response.ok && response.body === null) {
        return;
    }
    let data;
    try {
        data = await response.json();
    } catch  {
        throw new Error("Failed to parse response body");
    }
    if (typeof data !== "object" || data === null) {
        throw new Error("Unexpected response body data");
    }
    if ("error" in data && typeof data.error === "string") {
        const error = createOAuth2RequestError(data);
        throw error;
    }
}
function createOAuth2RequestError(result) {
    let code;
    if ("error" in result && typeof result.error === "string") {
        code = result.error;
    } else {
        throw new Error("Invalid error response");
    }
    let description = null;
    let uri = null;
    let state = null;
    if ("error_description" in result && typeof result.error_description === "string") {
        description = result.error_description;
    }
    if ("error_uri" in result && typeof result.error_uri === "string") {
        uri = result.error_uri;
    }
    if ("state" in result && typeof result.state === "string") {
        state = result.state;
    }
    return new OAuth2RequestError(code, description, uri, state);
}
class ArcticFetchError extends Error {
    constructor(cause){
        super("Failed to send request", {
            cause
        });
    }
}
class OAuth2RequestError extends Error {
    code;
    description;
    uri;
    state;
    constructor(code, description, uri, state){
        super(`OAuth request error: ${code}`);
        this.code = code;
        this.description = description;
        this.uri = uri;
        this.state = state;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/amazon-cognito.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AmazonCognito",
    ()=>AmazonCognito
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
class AmazonCognito {
    authorizationEndpoint;
    tokenEndpoint;
    tokenRevocationEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(userPool, clientId, clientSecret, redirectURI){
        this.authorizationEndpoint = userPool + "/oauth2/authorize";
        this.tokenEndpoint = userPool + "/oauth2/token";
        this.tokenRevocationEndpoint = userPool + "/oauth2/revoke";
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/anilist.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AniList",
    ()=>AniList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://anilist.co/api/v2/oauth/authorize";
const tokenEndpoint = "https://anilist.co/api/v2/oauth/token";
class AniList {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/apple.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Apple",
    ()=>Apple
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/jwt/dist/index.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://appleid.apple.com/auth/authorize";
const tokenEndpoint = "https://appleid.apple.com/auth/token";
class Apple {
    clientId;
    teamId;
    keyId;
    pkcs8PrivateKey;
    redirectURI;
    constructor(clientId, teamId, keyId, pkcs8PrivateKey, redirectURI){
        this.clientId = clientId;
        this.teamId = teamId;
        this.keyId = keyId;
        this.pkcs8PrivateKey = pkcs8PrivateKey;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        const clientSecret = await this.createClientSecret();
        body.set("client_secret", clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async createClientSecret() {
        const privateKey = await crypto.subtle.importKey("pkcs8", this.pkcs8PrivateKey, {
            name: "ECDSA",
            namedCurve: "P-256"
        }, false, [
            "sign"
        ]);
        const now = Math.floor(Date.now() / 1000);
        const header = {
            typ: "JWT",
            alg: "ES256",
            kid: this.keyId
        };
        const payload = {
            iss: this.teamId,
            exp: now + 5 * 60,
            aud: [
                "https://appleid.apple.com"
            ],
            sub: this.clientId,
            iat: now
        };
        const signature = new Uint8Array(await crypto.subtle.sign({
            name: "ECDSA",
            hash: "SHA-256"
        }, privateKey, (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createJWTSignatureMessage"])(header, payload)));
        const jwt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeJWT"])(header, payload, signature);
        return jwt;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/atlassian.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Atlassian",
    ()=>Atlassian
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://auth.atlassian.com/authorize";
const tokenEndpoint = "https://auth.atlassian.com/oauth/token";
class Atlassian {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        url.searchParams.set("audience", "api.atlassian.com");
        url.searchParams.set("prompt", "consent");
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/auth0.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Auth0",
    ()=>Auth0
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
class Auth0 {
    authorizationEndpoint;
    tokenEndpoint;
    tokenRevocationEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(domain, clientId, clientSecret, redirectURI){
        this.authorizationEndpoint = `https://${domain}/authorize`;
        this.tokenEndpoint = `https://${domain}/oauth/token`;
        this.tokenRevocationEndpoint = `https://${domain}/oauth/revoke`;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/authentik.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Authentik",
    ()=>Authentik
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
class Authentik {
    authorizationEndpoint;
    tokenEndpoint;
    tokenRevocationEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(domain, clientId, clientSecret, redirectURI){
        this.authorizationEndpoint = `https://${domain}/application/o/authorize/`;
        this.tokenEndpoint = `https://${domain}/application/o/token/`;
        this.tokenRevocationEndpoint = `https://${domain}/application/o/revoke`;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/bitbucket.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Bitbucket",
    ()=>Bitbucket
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://bitbucket.org/site/oauth2/authorize";
const tokenEndpoint = "https://bitbucket.org/site/oauth2/access_token";
class Bitbucket {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/box.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Box",
    ()=>Box
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://account.box.com/api/oauth2/authorize";
const tokenEndpoint = "https://api.box.com/oauth2/token";
const tokenRevocationEndpoint = "https://api.box.com/oauth2/revoke";
class Box {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/bungie.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Bungie",
    ()=>Bungie
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.bungie.net/en/oauth/authorize";
const tokenEndpoint = "https://www.bungie.net/platform/app/oauth/token";
class Bungie {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/coinbase.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Coinbase",
    ()=>Coinbase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.coinbase.com/oauth/authorize";
const tokenEndpoint = "https://www.coinbase.com/oauth/token";
const tokenRevocationEndpoint = "https://api.coinbase.com/oauth/revoke";
class Coinbase {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/discord.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Discord",
    ()=>Discord
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://discord.com/oauth2/authorize";
const tokenEndpoint = "https://discord.com/api/oauth2/token";
const tokenRevocationEndpoint = "https://discord.com/api/oauth2/token/revoke";
class Discord {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/dribbble.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dribbble",
    ()=>Dribbble
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://dribbble.com/oauth/authorize";
const tokenEndpoint = "https://dribbble.com/oauth/token";
class Dribbble {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/dropbox.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Dropbox",
    ()=>Dropbox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.dropbox.com/oauth2/authorize";
const tokenEndpoint = "https://api.dropboxapi.com/oauth2/token";
const tokenRevocationEndpoint = "https://api.dropboxapi.com/2/auth/token/revoke";
class Dropbox {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    // Revokes both access and refresh token
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/facebook.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Facebook",
    ()=>Facebook
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.facebook.com/v16.0/dialog/oauth";
const tokenEndpoint = "https://graph.facebook.com/v16.0/oauth/access_token";
class Facebook {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/figma.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Figma",
    ()=>Figma
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.figma.com/oauth";
const tokenEndpoint = "https://www.figma.com/api/oauth/token";
class Figma {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/intuit.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Intuit",
    ()=>Intuit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://appcenter.intuit.com/connect/oauth2";
const tokenEndpoint = "https://oauth.platform.intuit.com/oauth2/v1/tokens/bearer";
const tokenRevocationEndpoint = "https://developer.API.intuit.com/v2/oauth2/tokens/revoke";
class Intuit {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/github.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GitHub",
    ()=>GitHub
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://github.com/login/oauth/authorize";
const tokenEndpoint = "https://github.com/login/oauth/access_token";
class GitHub {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        if (this.redirectURI !== null) {
            url.searchParams.set("redirect_uri", this.redirectURI);
        }
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        if (this.redirectURI !== null) {
            body.set("redirect_uri", this.redirectURI);
        }
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/gitlab.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GitLab",
    ()=>GitLab
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
class GitLab {
    authorizationEndpoint;
    tokenEndpoint;
    tokenRevocationEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(domain, clientId, clientSecret, redirectURI){
        this.authorizationEndpoint = `https://${domain}/oauth/authorize`;
        this.tokenEndpoint = domain + `https://${domain}/oauth/token`;
        this.tokenRevocationEndpoint = domain + "/oauth/revoke";
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/google.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Google",
    ()=>Google
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://accounts.google.com/o/oauth2/v2/auth";
const tokenEndpoint = "https://oauth2.googleapis.com/token";
const tokenRevocationEndpoint = "https://oauth2.googleapis.com/revoke";
class Google {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/kakao.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Kakao",
    ()=>Kakao
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://kauth.kakao.com/oauth/authorize";
const tokenEndpoint = "https://kauth.kakao.com/oauth/token";
class Kakao {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/keycloak.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "KeyCloak",
    ()=>KeyCloak
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
class KeyCloak {
    authorizationEndpoint;
    tokenEndpoint;
    tokenRevocationEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(realmURL, clientId, clientSecret, redirectURI){
        this.authorizationEndpoint = realmURL + "/protocol/openid-connect/auth";
        this.tokenEndpoint = realmURL + "/protocol/openid-connect/token";
        this.tokenRevocationEndpoint = realmURL + "/protocol/openid-connect/revoke";
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/lichess.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Lichess",
    ()=>Lichess
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://lichess.org/oauth";
const tokenEndpoint = "https://lichess.org/api/token";
class Lichess {
    clientId;
    redirectURI;
    constructor(clientId, redirectURI){
        this.clientId = clientId;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/line.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Line",
    ()=>Line
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://access.line.me/oauth2/v2.1/authorize";
const tokenEndpoint = "https://api.line.me/oauth2/v2.1/token";
class Line {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/linear.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Linear",
    ()=>Linear
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://linear.app/oauth/authorize";
const tokenEndpoint = "https://api.linear.app/oauth/token";
class Linear {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/linkedin.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LinkedIn",
    ()=>LinkedIn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.linkedin.com/oauth/v2/authorization";
const tokenEndpoint = "https://www.linkedin.com/oauth/v2/accessToken";
class LinkedIn {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/microsoft-entra-id.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MicrosoftEntraId",
    ()=>MicrosoftEntraId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
class MicrosoftEntraId {
    authorizationEndpoint;
    tokenEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(tenant, clientId, clientSecret, redirectURI){
        this.authorizationEndpoint = `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/authorize`;
        this.tokenEndpoint = `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/myanimelist.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MyAnimeList",
    ()=>MyAnimeList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://myanimelist.net/v1/oauth2/authorize";
const tokenEndpoint = "https://myanimelist.net/v1/oauth2/token";
class MyAnimeList {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, options){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = options?.redirectURI ?? null;
    }
    createAuthorizationURL(state, codeVerifier) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        if (this.redirectURI !== null) {
            url.searchParams.set("redirect_uri", this.redirectURI);
        }
        url.searchParams.set("code_challenge_method", "plain");
        url.searchParams.set("code_challenge", codeVerifier);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        if (this.redirectURI !== null) {
            body.set("redirect_uri", this.redirectURI);
        }
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        if (this.redirectURI !== null) {
            body.set("redirect_uri", this.redirectURI);
        }
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/notion.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Notion",
    ()=>Notion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://api.notion.com/v1/oauth/authorize";
const tokenEndpoint = "https://api.notion.com/v1/oauth/token";
class Notion {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("redirect_uri", this.redirectURI);
        url.searchParams.set("owner", "user");
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/okta.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Okta",
    ()=>Okta
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
class Okta {
    authorizationEndpoint;
    tokenEndpoint;
    tokenRevocationEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(domain, authorizationServerId, clientId, clientSecret, redirectURI){
        let baseURL = `https://${domain}/oauth2`;
        if (authorizationServerId !== null) {
            baseURL = baseURL + `/${authorizationServerId}`;
        }
        this.authorizationEndpoint = baseURL + "/v1/authorize";
        this.tokenEndpoint = baseURL + "/v1/token";
        this.tokenRevocationEndpoint = baseURL + "/v1/revoke";
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken, scopes) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("scope", scopes.join(" "));
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/osu.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Osu",
    ()=>Osu
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://osu.ppy.sh/oauth/authorize";
const tokenEndpoint = "https://osu.ppy.sh/oauth/token";
class Osu {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        if (this.redirectURI !== null) {
            url.searchParams.set("redirect_uri", this.redirectURI);
        }
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        if (this.redirectURI !== null) {
            body.set("redirect_uri", this.redirectURI);
        }
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/patreon.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Patreon",
    ()=>Patreon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.patreon.com/oauth2/authorize";
const tokenEndpoint = "https://www.patreon.com/api/oauth2/token";
class Patreon {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/polar.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Polar",
    ()=>Polar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://polar.sh/oauth2/authorize";
const tokenEndpoint = "https://api.polar.sh/v1/oauth2/token";
const tokenRevocationEndpoint = "https://api.polar.sh/v1/oauth2/revoke";
class Polar {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/reddit.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Reddit",
    ()=>Reddit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.reddit.com/api/v1/authorize";
const tokenEndpoint = "https://www.reddit.com/api/v1/access_token";
class Reddit {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/roblox.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Roblox",
    ()=>Roblox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://apis.roblox.com/oauth/v1/authorize";
const tokenEndpoint = "https://apis.roblox.com/oauth/v1/token";
const tokenRevocationEndpoint = "https://apis.roblox.com/oauth/v1/token/revoke";
class Roblox {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/salesforce.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Salesforce",
    ()=>Salesforce
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
class Salesforce {
    authorizationEndpoint;
    tokenEndpoint;
    tokenRevocationEndpoint;
    clientId;
    clientSecret;
    redirectURI;
    constructor(domain, clientId, clientSecret, redirectURI){
        this.authorizationEndpoint = `https://${domain}/services/oauth2/authorize`;
        this.tokenEndpoint = `https://${domain}/services/oauth2/token`;
        this.tokenRevocationEndpoint = `https://${domain}/services/oauth2/revoke`;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(this.authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(this.tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/shikimori.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Shikimori",
    ()=>Shikimori
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://shikimori.one/oauth/authorize";
const tokenEndpoint = "https://shikimori.one/oauth/token";
class Shikimori {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/slack.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Slack",
    ()=>Slack
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://slack.com/openid/connect/authorize";
const tokenEndpoint = "https://slack.com/api/openid.connect.token";
class Slack {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        if (this.redirectURI !== null) {
            url.searchParams.set("redirect_uri", this.redirectURI);
        }
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        if (this.redirectURI !== null) {
            body.set("redirect_uri", this.redirectURI);
        }
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/spotify.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Spotify",
    ()=>Spotify
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://accounts.spotify.com/authorize";
const tokenEndpoint = "https://accounts.spotify.com/api/token";
class Spotify {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/startgg.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StartGG",
    ()=>StartGG
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://start.gg/oauth/authoriz";
const tokenEndpoint = "https://api.start.gg/oauth/access_token";
const refreshEndpoint = "https://api.start.gg/oauth/refresh";
class StartGG {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code, scopes) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        body.set("scope", scopes.join(" "));
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken, scopes) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        body.set("scope", scopes.join(" "));
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(refreshEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/strava.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Strava",
    ()=>Strava
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.strava.com/oauth/authorize";
const tokenEndpoint = "https://www.strava.com/oauth/token";
class Strava {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/tiltify.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tiltify",
    ()=>Tiltify
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://v5api.tiltify.com/oauth/authorizeze";
const tokenEndpoint = "https://v5api.tiltify.com/oauth/token";
class Tiltify {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/tumblr.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Tumblr",
    ()=>Tumblr
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://www.tumblr.com/oauth2/authorize";
const tokenEndpoint = "https://api.tumblr.com/v2/oauth2/token";
class Tumblr {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/twitch.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Twitch",
    ()=>Twitch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://id.twitch.tv/oauth2/authorize";
const tokenEndpoint = "https://id.twitch.tv/oauth2/token";
class Twitch {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/twitter.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Twitter",
    ()=>Twitter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://twitter.com/i/oauth2/authorize";
const tokenEndpoint = "https://api.twitter.com/2/oauth2/token";
const tokenRevocationEndpoint = "https://api.twitter.com/2/oauth2/revoke";
class Twitter {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/vk.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "VK",
    ()=>VK
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://oauth.vk.com/authorize";
const tokenEndpoint = "https://oauth.vk.com/access_token";
class VK {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/workos.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WorkOS",
    ()=>WorkOS
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://api.workos.com/sso/authorize";
const tokenEndpoint = "https://api.workos.com/sso/token";
class WorkOS {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/yahoo.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Yahoo",
    ()=>Yahoo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://api.login.yahoo.com/oauth2/request_auth";
const tokenEndpoint = "https://api.login.yahoo.com/oauth2/get_token";
class Yahoo {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/yandex.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Yandex",
    ()=>Yandex
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://oauth.yandex.com/authorize";
const tokenEndpoint = "https://oauth.yandex.com/token";
class Yandex {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/zoom.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Zoom",
    ()=>Zoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
;
const authorizationEndpoint = "https://zoom.us/oauth/authorize";
const tokenEndpoint = "https://zoom.us/oauth/token";
const tokenRevocationEndpoint = "https://zoom.us/oauth/revoke";
class Zoom {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, codeVerifier, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        const codeChallenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createS256CodeChallenge"])(codeVerifier);
        url.searchParams.set("code_challenge_method", "S256");
        url.searchParams.set("code_challenge", codeChallenge);
        return url;
    }
    async validateAuthorizationCode(code, codeVerifier) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("code_verifier", codeVerifier);
        body.set("redirect_uri", this.redirectURI);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async refreshAccessToken(refreshToken) {
        const body = new URLSearchParams();
        body.set("grant_type", "refresh_token");
        body.set("refresh_token", refreshToken);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
    async revokeToken(token) {
        const body = new URLSearchParams();
        body.set("token", token);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenRevocationEndpoint, body);
        const encodedCredentials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBasicCredentials"])(this.clientId, this.clientSecret);
        request.headers.set("Authorization", `Basic ${encodedCredentials}`);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRevocationRequest"])(request);
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/providers/42.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FortyTwo",
    ()=>FortyTwo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
;
const authorizationEndpoint = "https://api.intra.42.fr/oauth/authorize";
const tokenEndpoint = "https://api.intra.42.fr/oauth/token";
class FortyTwo {
    clientId;
    clientSecret;
    redirectURI;
    constructor(clientId, clientSecret, redirectURI){
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.redirectURI = redirectURI;
    }
    createAuthorizationURL(state, scopes) {
        const url = new URL(authorizationEndpoint);
        url.searchParams.set("response_type", "code");
        url.searchParams.set("client_id", this.clientId);
        url.searchParams.set("state", state);
        url.searchParams.set("scope", scopes.join(" "));
        url.searchParams.set("redirect_uri", this.redirectURI);
        return url;
    }
    async validateAuthorizationCode(code) {
        const body = new URLSearchParams();
        body.set("grant_type", "authorization_code");
        body.set("code", code);
        body.set("redirect_uri", this.redirectURI);
        body.set("client_id", this.clientId);
        body.set("client_secret", this.clientSecret);
        const request = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createOAuth2Request"])(tokenEndpoint, body);
        const tokens = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sendTokenRequest"])(request);
        return tokens;
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/oidc.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeIdToken",
    ()=>decodeIdToken
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/jwt/dist/index.js [middleware-edge] (ecmascript)");
;
function decodeIdToken(idToken) {
    try {
        const [_header, payload, _signature] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["parseJWT"])(idToken);
        return payload;
    } catch (e) {
        throw new Error("Invalid ID token", {
            cause: e
        });
    }
}
}),
"[project]/betterauth-sso/node_modules/arctic/dist/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$amazon$2d$cognito$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/amazon-cognito.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$anilist$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/anilist.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$apple$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/apple.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$atlassian$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/atlassian.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$auth0$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/auth0.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$authentik$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/authentik.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$bitbucket$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/bitbucket.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$box$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/box.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$bungie$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/bungie.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$coinbase$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/coinbase.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$discord$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/discord.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$dribbble$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/dribbble.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$dropbox$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/dropbox.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$facebook$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/facebook.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$figma$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/figma.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$intuit$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/intuit.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$github$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/github.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$gitlab$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/gitlab.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$google$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/google.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$kakao$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/kakao.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$keycloak$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/keycloak.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$lichess$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/lichess.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$line$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/line.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$linear$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/linear.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$linkedin$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/linkedin.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$microsoft$2d$entra$2d$id$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/microsoft-entra-id.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$myanimelist$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/myanimelist.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$notion$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/notion.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$okta$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/okta.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$osu$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/osu.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$patreon$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/patreon.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$polar$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/polar.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$reddit$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/reddit.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$roblox$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/roblox.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$salesforce$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/salesforce.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$shikimori$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/shikimori.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$slack$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/slack.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$spotify$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/spotify.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$startgg$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/startgg.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$strava$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/strava.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$tiltify$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/tiltify.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$tumblr$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/tumblr.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$twitch$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/twitch.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$twitter$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/twitter.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$vk$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/vk.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$workos$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/workos.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$yahoo$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/yahoo.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$yandex$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/yandex.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$zoom$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/zoom.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$providers$2f$42$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/providers/42.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oauth2$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oauth2.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$request$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/request.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$dist$2f$oidc$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/dist/oidc.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
}),
]);

//# sourceMappingURL=5841a_arctic_dist_ff134c55._.js.map