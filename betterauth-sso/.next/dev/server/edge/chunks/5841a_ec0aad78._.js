(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/5841a_ec0aad78._.js",
"[project]/betterauth-sso/node_modules/rou3/dist/index.mjs [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addRoute",
    ()=>addRoute,
    "createRouter",
    ()=>createRouter,
    "findAllRoutes",
    ()=>findAllRoutes,
    "findRoute",
    ()=>findRoute,
    "removeRoute",
    ()=>removeRoute
]);
const EmptyObject = /* @__PURE__ */ (()=>{
    const C = function() {};
    C.prototype = /* @__PURE__ */ Object.create(null);
    return C;
})();
function createRouter() {
    const ctx = {
        root: {
            key: ""
        },
        static: new EmptyObject()
    };
    return ctx;
}
function splitPath(path) {
    return path.split("/").filter(Boolean);
}
function getMatchParams(segments, paramsMap) {
    const params = new EmptyObject();
    for (const [index, name] of paramsMap){
        const segment = index < 0 ? segments.slice(-1 * index).join("/") : segments[index];
        if (typeof name === "string") {
            params[name] = segment;
        } else {
            const match = segment.match(name);
            if (match) {
                for(const key in match.groups){
                    params[key] = match.groups[key];
                }
            }
        }
    }
    return params;
}
function addRoute(ctx, method = "", path, data) {
    const segments = splitPath(path);
    let node = ctx.root;
    let _unnamedParamIndex = 0;
    const paramsMap = [];
    for(let i = 0; i < segments.length; i++){
        const segment = segments[i];
        if (segment.startsWith("**")) {
            if (!node.wildcard) {
                node.wildcard = {
                    key: "**"
                };
            }
            node = node.wildcard;
            paramsMap.push([
                -i,
                segment.split(":")[1] || "_",
                segment.length === 2
            ]);
            break;
        }
        if (segment === "*" || segment.includes(":")) {
            if (!node.param) {
                node.param = {
                    key: "*"
                };
            }
            node = node.param;
            const isOptional = segment === "*";
            paramsMap.push([
                i,
                isOptional ? `_${_unnamedParamIndex++}` : _getParamMatcher(segment),
                isOptional
            ]);
            continue;
        }
        const child = node.static?.[segment];
        if (child) {
            node = child;
        } else {
            const staticNode = {
                key: segment
            };
            if (!node.static) {
                node.static = new EmptyObject();
            }
            node.static[segment] = staticNode;
            node = staticNode;
        }
    }
    const hasParams = paramsMap.length > 0;
    if (!node.methods) {
        node.methods = new EmptyObject();
    }
    if (!node.methods[method]) {
        node.methods[method] = [];
    }
    node.methods[method].push({
        data: data || null,
        paramsMap: hasParams ? paramsMap : void 0
    });
    if (!hasParams) {
        ctx.static[path] = node;
    }
}
function _getParamMatcher(segment) {
    if (!segment.includes(":", 1)) {
        return segment.slice(1);
    }
    const regex = segment.replace(/:(\w+)/g, (_, id)=>`(?<${id}>\\w+)`);
    return new RegExp(`^${regex}$`);
}
function findRoute(ctx, method = "", path, opts) {
    if (path[path.length - 1] === "/") {
        path = path.slice(0, -1);
    }
    const staticNode = ctx.static[path];
    if (staticNode && staticNode.methods) {
        const staticMatch = staticNode.methods[method] || staticNode.methods[""];
        if (staticMatch !== void 0) {
            return staticMatch[0];
        }
    }
    const segments = splitPath(path);
    const match = _lookupTree(ctx, ctx.root, method, segments, 0)?.[0];
    if (match === void 0) {
        return;
    }
    if (opts?.params === false) {
        return match;
    }
    return {
        data: match.data,
        params: match.paramsMap ? getMatchParams(segments, match.paramsMap) : void 0
    };
}
function _lookupTree(ctx, node, method, segments, index) {
    if (index === segments.length) {
        if (node.methods) {
            const match = node.methods[method] || node.methods[""];
            if (match) {
                return match;
            }
        }
        if (node.param && node.param.methods) {
            const match = node.param.methods[method] || node.param.methods[""];
            if (match) {
                const pMap = match[0].paramsMap;
                if (pMap?.[pMap?.length - 1]?.[2]) {
                    return match;
                }
            }
        }
        if (node.wildcard && node.wildcard.methods) {
            const match = node.wildcard.methods[method] || node.wildcard.methods[""];
            if (match) {
                const pMap = match[0].paramsMap;
                if (pMap?.[pMap?.length - 1]?.[2]) {
                    return match;
                }
            }
        }
        return void 0;
    }
    const segment = segments[index];
    if (node.static) {
        const staticChild = node.static[segment];
        if (staticChild) {
            const match = _lookupTree(ctx, staticChild, method, segments, index + 1);
            if (match) {
                return match;
            }
        }
    }
    if (node.param) {
        const match = _lookupTree(ctx, node.param, method, segments, index + 1);
        if (match) {
            return match;
        }
    }
    if (node.wildcard && node.wildcard.methods) {
        return node.wildcard.methods[method] || node.wildcard.methods[""];
    }
    return;
}
function removeRoute(ctx, method, path) {
    const segments = splitPath(path);
    return _remove(ctx.root, method || "", segments, 0);
}
function _remove(node, method, segments, index) {
    if (index === segments.length) {
        if (node.methods && method in node.methods) {
            delete node.methods[method];
            if (Object.keys(node.methods).length === 0) {
                node.methods = void 0;
            }
        }
        return;
    }
    const segment = segments[index];
    if (segment === "*") {
        if (node.param) {
            _remove(node.param, method, segments, index + 1);
            if (_isEmptyNode(node.param)) {
                node.param = void 0;
            }
        }
        return;
    }
    if (segment === "**") {
        if (node.wildcard) {
            _remove(node.wildcard, method, segments, index + 1);
            if (_isEmptyNode(node.wildcard)) {
                node.wildcard = void 0;
            }
        }
        return;
    }
    const childNode = node.static?.[segment];
    if (childNode) {
        _remove(childNode, method, segments, index + 1);
        if (_isEmptyNode(childNode)) {
            delete node.static[segment];
            if (Object.keys(node.static).length === 0) {
                node.static = void 0;
            }
        }
    }
}
function _isEmptyNode(node) {
    return node.methods === void 0 && node.static === void 0 && node.param === void 0 && node.wildcard === void 0;
}
function findAllRoutes(ctx, method = "", path, opts) {
    if (path[path.length - 1] === "/") {
        path = path.slice(0, -1);
    }
    const segments = splitPath(path);
    const matches = _findAll(ctx, ctx.root, method, segments, 0);
    if (opts?.params === false) {
        return matches;
    }
    return matches.map((m)=>{
        return {
            data: m.data,
            params: m.paramsMap ? getMatchParams(segments, m.paramsMap) : void 0
        };
    });
}
function _findAll(ctx, node, method, segments, index, matches = []) {
    const segment = segments[index];
    if (node.wildcard && node.wildcard.methods) {
        const match = node.wildcard.methods[method] || node.wildcard.methods[""];
        if (match) {
            matches.push(...match);
        }
    }
    if (node.param) {
        _findAll(ctx, node.param, method, segments, index + 1, matches);
        if (index === segments.length && node.param.methods) {
            const match = node.param.methods[method] || node.param.methods[""];
            if (match) {
                matches.push(...match);
            }
        }
    }
    const staticChild = node.static?.[segment];
    if (staticChild) {
        _findAll(ctx, staticChild, method, segments, index + 1, matches);
    }
    if (index === segments.length && node.methods) {
        const match = node.methods[method] || node.methods[""];
        if (match) {
            matches.push(...match);
        }
    }
    return matches;
}
;
}),
"[project]/betterauth-sso/node_modules/set-cookie-parser/lib/set-cookie.js [middleware-edge] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var defaultParseOptions = {
    decodeValues: true,
    map: false,
    silent: false
};
function isForbiddenKey(key) {
    return typeof key !== "string" || key in {};
}
function createNullObj() {
    return Object.create(null);
}
function isNonEmptyString(str) {
    return typeof str === "string" && !!str.trim();
}
function parseString(setCookieValue, options) {
    var parts = setCookieValue.split(";").filter(isNonEmptyString);
    var nameValuePairStr = parts.shift();
    var parsed = parseNameValuePair(nameValuePairStr);
    var name = parsed.name;
    var value = parsed.value;
    options = options ? Object.assign({}, defaultParseOptions, options) : defaultParseOptions;
    if (isForbiddenKey(name)) {
        return null;
    }
    try {
        value = options.decodeValues ? decodeURIComponent(value) : value; // decode cookie value
    } catch (e) {
        console.error("set-cookie-parser: failed to decode cookie value. Set options.decodeValues=false to disable decoding.", e);
    }
    var cookie = createNullObj();
    cookie.name = name;
    cookie.value = value;
    parts.forEach(function(part) {
        var sides = part.split("=");
        var key = sides.shift().trimLeft().toLowerCase();
        if (isForbiddenKey(key)) {
            return;
        }
        var value = sides.join("=");
        if (key === "expires") {
            cookie.expires = new Date(value);
        } else if (key === "max-age") {
            var n = parseInt(value, 10);
            if (!Number.isNaN(n)) cookie.maxAge = n;
        } else if (key === "secure") {
            cookie.secure = true;
        } else if (key === "httponly") {
            cookie.httpOnly = true;
        } else if (key === "samesite") {
            cookie.sameSite = value;
        } else if (key === "partitioned") {
            cookie.partitioned = true;
        } else if (key) {
            cookie[key] = value;
        }
    });
    return cookie;
}
function parseNameValuePair(nameValuePairStr) {
    // Parses name-value-pair according to rfc6265bis draft
    var name = "";
    var value = "";
    var nameValueArr = nameValuePairStr.split("=");
    if (nameValueArr.length > 1) {
        name = nameValueArr.shift();
        value = nameValueArr.join("="); // everything after the first =, joined by a "=" if there was more than one part
    } else {
        value = nameValuePairStr;
    }
    return {
        name: name,
        value: value
    };
}
function parse(input, options) {
    options = options ? Object.assign({}, defaultParseOptions, options) : defaultParseOptions;
    if (!input) {
        if (!options.map) {
            return [];
        } else {
            return createNullObj();
        }
    }
    if (input.headers) {
        if (typeof input.headers.getSetCookie === "function") {
            // for fetch responses - they combine headers of the same type in the headers array,
            // but getSetCookie returns an uncombined array
            input = input.headers.getSetCookie();
        } else if (input.headers["set-cookie"]) {
            // fast-path for node.js (which automatically normalizes header names to lower-case)
            input = input.headers["set-cookie"];
        } else {
            // slow-path for other environments - see #25
            var sch = input.headers[Object.keys(input.headers).find(function(key) {
                return key.toLowerCase() === "set-cookie";
            })];
            // warn if called on a request-like object with a cookie header rather than a set-cookie header - see #34, 36
            if (!sch && input.headers.cookie && !options.silent) {
                console.warn("Warning: set-cookie-parser appears to have been called on a request object. It is designed to parse Set-Cookie headers from responses, not Cookie headers from requests. Set the option {silent: true} to suppress this warning.");
            }
            input = sch;
        }
    }
    if (!Array.isArray(input)) {
        input = [
            input
        ];
    }
    if (!options.map) {
        return input.filter(isNonEmptyString).map(function(str) {
            return parseString(str, options);
        }).filter(Boolean);
    } else {
        var cookies = createNullObj();
        return input.filter(isNonEmptyString).reduce(function(cookies, str) {
            var cookie = parseString(str, options);
            if (cookie && !isForbiddenKey(cookie.name)) {
                cookies[cookie.name] = cookie;
            }
            return cookies;
        }, cookies);
    }
}
/*
  Set-Cookie header field-values are sometimes comma joined in one string. This splits them without choking on commas
  that are within a single set-cookie field-value, such as in the Expires portion.

  This is uncommon, but explicitly allowed - see https://tools.ietf.org/html/rfc2616#section-4.2
  Node.js does this for every header *except* set-cookie - see https://github.com/nodejs/node/blob/d5e363b77ebaf1caf67cd7528224b651c86815c1/lib/_http_incoming.js#L128
  React Native's fetch does this for *every* header, including set-cookie.

  Based on: https://github.com/google/j2objc/commit/16820fdbc8f76ca0c33472810ce0cb03d20efe25
  Credits to: https://github.com/tomball for original and https://github.com/chrusart for JavaScript implementation
*/ function splitCookiesString(cookiesString) {
    if (Array.isArray(cookiesString)) {
        return cookiesString;
    }
    if (typeof cookiesString !== "string") {
        return [];
    }
    var cookiesStrings = [];
    var pos = 0;
    var start;
    var ch;
    var lastComma;
    var nextStart;
    var cookiesSeparatorFound;
    function skipWhitespace() {
        while(pos < cookiesString.length && /\s/.test(cookiesString.charAt(pos))){
            pos += 1;
        }
        return pos < cookiesString.length;
    }
    function notSpecialChar() {
        ch = cookiesString.charAt(pos);
        return ch !== "=" && ch !== ";" && ch !== ",";
    }
    while(pos < cookiesString.length){
        start = pos;
        cookiesSeparatorFound = false;
        while(skipWhitespace()){
            ch = cookiesString.charAt(pos);
            if (ch === ",") {
                // ',' is a cookie separator if we have later first '=', not ';' or ','
                lastComma = pos;
                pos += 1;
                skipWhitespace();
                nextStart = pos;
                while(pos < cookiesString.length && notSpecialChar()){
                    pos += 1;
                }
                // currently special character
                if (pos < cookiesString.length && cookiesString.charAt(pos) === "=") {
                    // we found cookies separator
                    cookiesSeparatorFound = true;
                    // pos is inside the next cookie, so back up and return it.
                    pos = nextStart;
                    cookiesStrings.push(cookiesString.substring(start, lastComma));
                    start = pos;
                } else {
                    // in param ',' or param separator ';',
                    // we continue from that comma
                    pos = lastComma + 1;
                }
            } else {
                pos += 1;
            }
        }
        if (!cookiesSeparatorFound || pos >= cookiesString.length) {
            cookiesStrings.push(cookiesString.substring(start, cookiesString.length));
        }
    }
    return cookiesStrings;
}
module.exports = parse;
module.exports.parse = parse;
module.exports.parseString = parseString;
module.exports.splitCookiesString = splitCookiesString;
}),
"[project]/betterauth-sso/node_modules/better-call/dist/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "APIError",
    ()=>APIError,
    "createEndpoint",
    ()=>createEndpoint,
    "createEndpointCreator",
    ()=>createEndpointCreator,
    "createMiddleware",
    ()=>createMiddleware,
    "createMiddlewareCreator",
    ()=>createMiddlewareCreator,
    "createRouter",
    ()=>createRouter,
    "getBody",
    ()=>getBody,
    "getCookie",
    ()=>getCookie,
    "getRequest",
    ()=>getRequest,
    "getSignedCookie",
    ()=>getSignedCookie,
    "parse",
    ()=>parse,
    "parseSigned",
    ()=>parseSigned,
    "serialize",
    ()=>serialize,
    "serializeSigned",
    ()=>serializeSigned,
    "setCookie",
    ()=>setCookie,
    "setResponse",
    ()=>setResponse,
    "setSignedCookie",
    ()=>setSignedCookie,
    "shouldSerialize",
    ()=>shouldSerialize,
    "statusCode",
    ()=>statusCode,
    "toNodeHandler",
    ()=>toNodeHandler
]);
// src/endpoint.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/zod/v3/ZodError.js [middleware-edge] (ecmascript)");
// src/router.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/rou3/dist/index.mjs [middleware-edge] (ecmascript)");
// src/adapter/request.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$set$2d$cookie$2d$parser$2f$lib$2f$set$2d$cookie$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/set-cookie-parser/lib/set-cookie.js [middleware-edge] (ecmascript)");
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value)=>key in obj ? __defProp(obj, key, {
        enumerable: true,
        configurable: true,
        writable: true,
        value
    }) : obj[key] = value;
var __publicField = (obj, key, value)=>__defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
;
// src/error.ts
var APIError = class extends Error {
    constructor(status, body){
        super(`API Error: ${status} ${body?.message ?? ""}`, {
            cause: body
        });
        __publicField(this, "status");
        __publicField(this, "body");
        this.status = status;
        this.body = body ?? {};
        this.stack = "";
        this.name = "BetterCallAPIError";
    }
};
// src/helper.ts
var json = (body, option)=>{
    return {
        response: {
            body: option?.body ?? body,
            status: option?.status ?? 200,
            statusText: option?.statusText ?? "OK",
            headers: option?.headers
        },
        body,
        _flag: "json"
    };
};
// src/cookie.ts
var algorithm = {
    name: "HMAC",
    hash: "SHA-256"
};
var getCryptoKey = async (secret)=>{
    const secretBuf = typeof secret === "string" ? new TextEncoder().encode(secret) : secret;
    return await crypto.subtle.importKey("raw", secretBuf, algorithm, false, [
        "sign",
        "verify"
    ]);
};
var makeSignature = async (value, secret)=>{
    const key = await getCryptoKey(secret);
    const signature = await crypto.subtle.sign(algorithm.name, key, new TextEncoder().encode(value));
    return btoa(String.fromCharCode(...new Uint8Array(signature)));
};
var verifySignature = async (base64Signature, value, secret)=>{
    try {
        const signatureBinStr = atob(base64Signature);
        const signature = new Uint8Array(signatureBinStr.length);
        for(let i = 0, len = signatureBinStr.length; i < len; i++){
            signature[i] = signatureBinStr.charCodeAt(i);
        }
        return await crypto.subtle.verify(algorithm, secret, signature, new TextEncoder().encode(value));
    } catch (e) {
        return false;
    }
};
var validCookieNameRegEx = /^[\w!#$%&'*.^`|~+-]+$/;
var validCookieValueRegEx = /^[ !#-:<-[\]-~]*$/;
var parse = (cookie, name)=>{
    const pairs = cookie.trim().split(";");
    return pairs.reduce((parsedCookie, pairStr)=>{
        pairStr = pairStr.trim();
        const valueStartPos = pairStr.indexOf("=");
        if (valueStartPos === -1) {
            return parsedCookie;
        }
        const cookieName = pairStr.substring(0, valueStartPos).trim();
        if (name && name !== cookieName || !validCookieNameRegEx.test(cookieName)) {
            return parsedCookie;
        }
        let cookieValue = pairStr.substring(valueStartPos + 1).trim();
        if (cookieValue.startsWith('"') && cookieValue.endsWith('"')) {
            cookieValue = cookieValue.slice(1, -1);
        }
        if (validCookieValueRegEx.test(cookieValue)) {
            parsedCookie[cookieName] = decodeURIComponent(cookieValue);
        }
        return parsedCookie;
    }, {});
};
var parseSigned = async (cookie, secret, name)=>{
    const parsedCookie = {};
    const secretKey = await getCryptoKey(secret);
    for (const [key, value] of Object.entries(parse(cookie, name))){
        const signatureStartPos = value.lastIndexOf(".");
        if (signatureStartPos < 1) {
            continue;
        }
        const signedValue = value.substring(0, signatureStartPos);
        const signature = value.substring(signatureStartPos + 1);
        if (signature.length !== 44 || !signature.endsWith("=")) {
            continue;
        }
        const isVerified = await verifySignature(signature, signedValue, secretKey);
        parsedCookie[key] = isVerified ? signedValue : false;
    }
    return parsedCookie;
};
var _serialize = (name, value, opt = {})=>{
    let cookie = `${name}=${value}`;
    if (name.startsWith("__Secure-") && !opt.secure) {
        opt.secure = true;
    }
    if (name.startsWith("__Host-")) {
        if (!opt.secure) {
            opt.secure = true;
        }
        if (opt.path !== "/") {
            opt.path = "/";
        }
        if (opt.domain) {
            opt.domain = void 0;
        }
    }
    if (opt && typeof opt.maxAge === "number" && opt.maxAge >= 0) {
        if (opt.maxAge > 3456e4) {
            throw new Error("Cookies Max-Age SHOULD NOT be greater than 400 days (34560000 seconds) in duration.");
        }
        cookie += `; Max-Age=${Math.floor(opt.maxAge)}`;
    }
    if (opt.domain && opt.prefix !== "host") {
        cookie += `; Domain=${opt.domain}`;
    }
    if (opt.path) {
        cookie += `; Path=${opt.path}`;
    }
    if (opt.expires) {
        if (opt.expires.getTime() - Date.now() > 3456e7) {
            throw new Error("Cookies Expires SHOULD NOT be greater than 400 days (34560000 seconds) in the future.");
        }
        cookie += `; Expires=${opt.expires.toUTCString()}`;
    }
    if (opt.httpOnly) {
        cookie += "; HttpOnly";
    }
    if (opt.secure) {
        cookie += "; Secure";
    }
    if (opt.sameSite) {
        cookie += `; SameSite=${opt.sameSite.charAt(0).toUpperCase() + opt.sameSite.slice(1)}`;
    }
    if (opt.partitioned) {
        if (!opt.secure) {
            throw new Error("Partitioned Cookie must have Secure attributes");
        }
        cookie += "; Partitioned";
    }
    return cookie;
};
var serialize = (name, value, opt)=>{
    value = encodeURIComponent(value);
    return _serialize(name, value, opt);
};
var serializeSigned = async (name, value, secret, opt = {})=>{
    const signature = await makeSignature(value, secret);
    value = `${value}.${signature}`;
    value = encodeURIComponent(value);
    return _serialize(name, value, opt);
};
// src/cookie-utils.ts
var getCookie = (cookie, key, prefix)=>{
    if (!cookie) {
        return void 0;
    }
    let finalKey = key;
    if (prefix) {
        if (prefix === "secure") {
            finalKey = "__Secure-" + key;
        } else if (prefix === "host") {
            finalKey = "__Host-" + key;
        } else {
            return void 0;
        }
    }
    const obj = parse(cookie, finalKey);
    return obj[finalKey];
};
var setCookie = (header, name, value, opt)=>{
    let cookie;
    if (opt?.prefix === "secure") {
        cookie = serialize("__Secure-" + name, value, {
            path: "/",
            ...opt,
            secure: true
        });
    } else if (opt?.prefix === "host") {
        cookie = serialize("__Host-" + name, value, {
            ...opt,
            path: "/",
            secure: true,
            domain: void 0
        });
    } else {
        cookie = serialize(name, value, {
            path: "/",
            ...opt
        });
    }
    header.append("Set-Cookie", cookie);
};
var setSignedCookie = async (header, name, value, secret, opt)=>{
    let cookie;
    if (opt?.prefix === "secure") {
        cookie = await serializeSigned("__Secure-" + name, value, secret, {
            path: "/",
            ...opt,
            secure: true
        });
    } else if (opt?.prefix === "host") {
        cookie = await serializeSigned("__Host-" + name, value, secret, {
            ...opt,
            path: "/",
            secure: true,
            domain: void 0
        });
    } else {
        cookie = await serializeSigned(name, value, secret, {
            path: "/",
            ...opt
        });
    }
    header.append("Set-Cookie", cookie);
};
var getSignedCookie = async (header, secret, key, prefix)=>{
    const cookie = header.get("cookie");
    if (!cookie) {
        return void 0;
    }
    let finalKey = key;
    if (prefix) {
        if (prefix === "secure") {
            finalKey = "__Secure-" + key;
        } else if (prefix === "host") {
            finalKey = "__Host-" + key;
        }
    }
    const obj = await parseSigned(cookie, secret, finalKey);
    return obj[finalKey];
};
// src/endpoint.ts
function createEndpointCreator(opts) {
    return (path, options, handler)=>{
        return createEndpoint(path, {
            ...options,
            use: [
                ...options?.use || [],
                ...opts?.use || []
            ]
        }, handler);
    };
}
function createEndpoint(path, options, handler) {
    const responseHeader = new Headers();
    const handle = async (...ctx)=>{
        let internalCtx = {
            setHeader (key, value) {
                responseHeader.set(key, value);
            },
            setCookie (key, value, options2) {
                setCookie(responseHeader, key, value, options2);
            },
            getCookie (key, prefix) {
                const header = ctx[0]?.headers;
                const cookieH = header?.get("cookie");
                const cookie = getCookie(cookieH || "", key, prefix);
                return cookie;
            },
            getSignedCookie (key, secret, prefix) {
                const header = ctx[0]?.headers;
                if (!header) {
                    throw new TypeError("Headers are required");
                }
                const cookie = getSignedCookie(header, secret, key, prefix);
                return cookie;
            },
            async setSignedCookie (key, value, secret, options2) {
                await setSignedCookie(responseHeader, key, value, secret, options2);
            },
            redirect (url) {
                responseHeader.set("Location", url);
                return new APIError("FOUND");
            },
            json,
            context: ctx[0]?.context || {},
            _flag: ctx[0]?._flag,
            responseHeader,
            path,
            ...ctx[0] || {}
        };
        if (options.use?.length) {
            let middlewareContexts = {};
            let middlewareBody = {};
            for (const middleware of options.use){
                if (typeof middleware !== "function") {
                    console.warn("Middleware is not a function", {
                        middleware
                    });
                    continue;
                }
                const res2 = await middleware(internalCtx);
                if (res2) {
                    const body = res2.options?.body ? res2.options.body.parse(internalCtx.body) : void 0;
                    middlewareContexts = {
                        ...middlewareContexts,
                        ...res2
                    };
                    middlewareBody = {
                        ...middlewareBody,
                        ...body
                    };
                }
            }
            internalCtx = {
                ...internalCtx,
                body: {
                    ...middlewareBody,
                    ...internalCtx.body
                },
                context: {
                    ...internalCtx.context || {},
                    ...middlewareContexts
                }
            };
        }
        try {
            const body = options.body ? options.body.parse(internalCtx.body) : internalCtx.body;
            internalCtx = {
                ...internalCtx,
                body: body ? {
                    ...body,
                    ...internalCtx.body
                } : internalCtx.body
            };
            internalCtx.query = options.query ? options.query.parse(internalCtx.query) : internalCtx.query;
        } catch (e) {
            if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$zod$2f$v3$2f$ZodError$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ZodError"]) {
                throw new APIError("BAD_REQUEST", {
                    message: e.message,
                    details: e.errors
                });
            }
            throw e;
        }
        if (options.requireHeaders && !internalCtx.headers) {
            throw new APIError("BAD_REQUEST", {
                message: "Headers are required"
            });
        }
        if (options.requireRequest && !internalCtx.request) {
            throw new APIError("BAD_REQUEST", {
                message: "Request is required"
            });
        }
        let res = await handler(internalCtx);
        let actualResponse = res;
        if (res && typeof res === "object" && "_flag" in res) {
            if (res._flag === "json" && internalCtx._flag === "router") {
                const h = res.response.headers;
                Object.keys(h || {}).forEach((key)=>{
                    responseHeader.set(key, h[key]);
                });
                actualResponse = new Response(JSON.stringify(res.response.body), {
                    status: res.response.status ?? 200,
                    statusText: res.response.statusText,
                    headers: responseHeader
                });
            } else {
                actualResponse = res.body;
            }
        }
        return actualResponse;
    };
    handle.path = path;
    handle.options = options;
    handle.method = options.method;
    handle.headers = responseHeader;
    return handle;
}
;
// src/utils.ts
async function getBody(request) {
    const contentType = request.headers.get("content-type") || "";
    if (!request.body) {
        return void 0;
    }
    if (contentType.includes("application/json")) {
        return await request.json();
    }
    if (contentType.includes("application/x-www-form-urlencoded")) {
        const formData = await request.formData();
        const result = {};
        formData.forEach((value, key)=>{
            result[key] = value.toString();
        });
        return result;
    }
    if (contentType.includes("multipart/form-data")) {
        const formData = await request.formData();
        const result = {};
        formData.forEach((value, key)=>{
            result[key] = value;
        });
        return result;
    }
    if (contentType.includes("text/plain")) {
        return await request.text();
    }
    if (contentType.includes("application/octet-stream")) {
        return await request.arrayBuffer();
    }
    if (contentType.includes("application/pdf") || contentType.includes("image/") || contentType.includes("video/")) {
        const blob = await request.blob();
        return blob;
    }
    if (contentType.includes("application/stream") || request.body instanceof ReadableStream) {
        return request.body;
    }
    return await request.text();
}
function shouldSerialize(body) {
    return typeof body === "object" && body !== null && !(body instanceof Blob) && !(body instanceof FormData);
}
var statusCode = {
    OK: 200,
    CREATED: 201,
    ACCEPTED: 202,
    NO_CONTENT: 204,
    MULTIPLE_CHOICES: 300,
    MOVED_PERMANENTLY: 301,
    FOUND: 302,
    SEE_OTHER: 303,
    NOT_MODIFIED: 304,
    TEMPORARY_REDIRECT: 307,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    PAYMENT_REQUIRED: 402,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    METHOD_NOT_ALLOWED: 405,
    NOT_ACCEPTABLE: 406,
    PROXY_AUTHENTICATION_REQUIRED: 407,
    REQUEST_TIMEOUT: 408,
    CONFLICT: 409,
    GONE: 410,
    LENGTH_REQUIRED: 411,
    PRECONDITION_FAILED: 412,
    PAYLOAD_TOO_LARGE: 413,
    URI_TOO_LONG: 414,
    UNSUPPORTED_MEDIA_TYPE: 415,
    RANGE_NOT_SATISFIABLE: 416,
    EXPECTATION_FAILED: 417,
    "I'M_A_TEAPOT": 418,
    MISDIRECTED_REQUEST: 421,
    UNPROCESSABLE_ENTITY: 422,
    LOCKED: 423,
    FAILED_DEPENDENCY: 424,
    TOO_EARLY: 425,
    UPGRADE_REQUIRED: 426,
    PRECONDITION_REQUIRED: 428,
    TOO_MANY_REQUESTS: 429,
    REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
    UNAVAILABLE_FOR_LEGAL_REASONS: 451,
    INTERNAL_SERVER_ERROR: 500,
    NOT_IMPLEMENTED: 501,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503,
    GATEWAY_TIMEOUT: 504,
    HTTP_VERSION_NOT_SUPPORTED: 505,
    VARIANT_ALSO_NEGOTIATES: 506,
    INSUFFICIENT_STORAGE: 507,
    LOOP_DETECTED: 508,
    NOT_EXTENDED: 510,
    NETWORK_AUTHENTICATION_REQUIRED: 511
};
// src/router.ts
var createRouter = (endpoints, config)=>{
    const _endpoints = Object.values(endpoints);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createRouter"])();
    for (const endpoint of _endpoints){
        if (Array.isArray(endpoint.options?.method)) {
            for (const method of endpoint.options.method){
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["addRoute"])(router, method, endpoint.path, endpoint);
            }
        } else {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["addRoute"])(router, endpoint.options.method, endpoint.path, endpoint);
        }
    }
    const middlewareRouter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createRouter"])();
    for (const route of config?.routerMiddleware || []){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["addRoute"])(middlewareRouter, "*", route.path, route.middleware);
    }
    const handler = async (request)=>{
        const url = new URL(request.url);
        let path = url.pathname;
        if (config?.basePath) {
            path = path.split(config.basePath)[1];
        }
        if (!path?.length) {
            config?.onError?.(new APIError("NOT_FOUND"));
            console.warn(`[better-call]: Make sure the URL has the basePath (${config?.basePath}).`);
            return new Response(null, {
                status: 404,
                statusText: "Not Found"
            });
        }
        const method = request.method;
        const route = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["findRoute"])(router, method, path);
        const handler2 = route?.data;
        const body = await getBody(request);
        const headers = request.headers;
        const query = Object.fromEntries(url.searchParams);
        const routerMiddleware = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$rou3$2f$dist$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["findAllRoutes"])(middlewareRouter, "*", path);
        if (!handler2) {
            return new Response(null, {
                status: 404,
                statusText: "Not Found"
            });
        }
        try {
            let middlewareContext = {};
            if (routerMiddleware?.length) {
                for (const route2 of routerMiddleware){
                    const middleware = route2.data;
                    const res = await middleware({
                        path,
                        method,
                        headers,
                        params: route2?.params,
                        request,
                        body,
                        query,
                        context: {
                            ...config?.extraContext
                        }
                    });
                    if (res instanceof Response) {
                        return res;
                    }
                    if (res?._flag === "json") {
                        return new Response(JSON.stringify(res), {
                            headers: res.headers
                        });
                    }
                    if (res) {
                        middlewareContext = {
                            ...res,
                            ...middlewareContext
                        };
                    }
                }
            }
            const handlerRes = await handler2({
                path,
                method,
                headers,
                params: route?.params,
                request,
                body,
                query,
                _flag: "router",
                context: {
                    ...middlewareContext,
                    ...config?.extraContext
                }
            });
            if (handlerRes instanceof Response) {
                return handlerRes;
            }
            const resBody = shouldSerialize(handlerRes) ? JSON.stringify(handlerRes) : handlerRes;
            return new Response(resBody, {
                headers: handler2.headers
            });
        } catch (e) {
            if (config?.onError) {
                const onErrorRes = await config.onError(e);
                if (onErrorRes instanceof Response) {
                    return onErrorRes;
                }
            }
            if (e instanceof APIError) {
                return new Response(e.body ? JSON.stringify(e.body) : null, {
                    status: statusCode[e.status],
                    statusText: e.status,
                    headers: handler2.headers
                });
            }
            if (config?.throwError) {
                throw e;
            }
            return new Response(null, {
                status: 500,
                statusText: "Internal Server Error"
            });
        }
    };
    return {
        handler: async (request)=>{
            const onReq = await config?.onRequest?.(request);
            if (onReq instanceof Response) {
                return onReq;
            }
            const req = onReq instanceof Request ? onReq : request;
            const res = await handler(req);
            const onRes = await config?.onResponse?.(res);
            if (onRes instanceof Response) {
                return onRes;
            }
            return res;
        },
        endpoints
    };
};
// src/middleware.ts
function createMiddleware(optionsOrHandler, handler) {
    if (typeof optionsOrHandler === "function") {
        return createEndpoint("*", {
            method: "*"
        }, optionsOrHandler);
    }
    if (!handler) {
        throw new Error("Middleware handler is required");
    }
    const endpoint = createEndpoint("*", {
        ...optionsOrHandler,
        method: "*"
    }, handler);
    return endpoint;
}
var createMiddlewareCreator = (opts)=>{
    function fn(optionsOrHandler, handler) {
        if (typeof optionsOrHandler === "function") {
            return createEndpoint("*", {
                method: "*"
            }, optionsOrHandler);
        }
        if (!handler) {
            throw new Error("Middleware handler is required");
        }
        const endpoint = createEndpoint("*", {
            ...optionsOrHandler,
            method: "*"
        }, handler);
        return endpoint;
    }
    return fn;
};
;
;
function get_raw_body(req, body_size_limit) {
    const h = req.headers;
    if (!h["content-type"]) return null;
    const content_length = Number(h["content-length"]);
    if (req.httpVersionMajor === 1 && isNaN(content_length) && h["transfer-encoding"] == null || content_length === 0) {
        return null;
    }
    let length = content_length;
    if (body_size_limit) {
        if (!length) {
            length = body_size_limit;
        } else if (length > body_size_limit) {
            throw Error(`Received content-length of ${length}, but only accept up to ${body_size_limit} bytes.`);
        }
    }
    if (req.destroyed) {
        const readable = new ReadableStream();
        readable.cancel();
        return readable;
    }
    let size = 0;
    let cancelled = false;
    return new ReadableStream({
        start (controller) {
            req.on("error", (error)=>{
                cancelled = true;
                controller.error(error);
            });
            req.on("end", ()=>{
                if (cancelled) return;
                controller.close();
            });
            req.on("data", (chunk)=>{
                if (cancelled) return;
                size += chunk.length;
                if (size > length) {
                    cancelled = true;
                    controller.error(new Error(`request body size exceeded ${content_length ? "'content-length'" : "BODY_SIZE_LIMIT"} of ${length}`));
                    return;
                }
                controller.enqueue(chunk);
                if (controller.desiredSize === null || controller.desiredSize <= 0) {
                    req.pause();
                }
            });
        },
        pull () {
            req.resume();
        },
        cancel (reason) {
            cancelled = true;
            req.destroy(reason);
        }
    });
}
function getRequest({ request, base, bodySizeLimit }) {
    return new Request(base + request.url, {
        // @ts-expect-error
        duplex: "half",
        method: request.method,
        body: get_raw_body(request, bodySizeLimit),
        headers: request.headers
    });
}
async function setResponse(res, response) {
    for (const [key, value] of response.headers){
        try {
            res.setHeader(key, key === "set-cookie" ? __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$set$2d$cookie$2d$parser$2f$lib$2f$set$2d$cookie$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["splitCookiesString"](response.headers.get(key)) : value);
        } catch (error) {
            res.getHeaderNames().forEach((name)=>res.removeHeader(name));
            res.writeHead(500).end(String(error));
            return;
        }
    }
    res.writeHead(response.status);
    if (!response.body) {
        res.end();
        return;
    }
    if (response.body.locked) {
        res.end("Fatal error: Response body is locked. This can happen when the response was already read (for example through 'response.json()' or 'response.text()').");
        return;
    }
    const reader = response.body.getReader();
    if (res.destroyed) {
        reader.cancel();
        return;
    }
    const cancel = (error)=>{
        res.off("close", cancel);
        res.off("error", cancel);
        reader.cancel(error).catch(()=>{});
        if (error) res.destroy(error);
    };
    res.on("close", cancel);
    res.on("error", cancel);
    next();
    async function next() {
        try {
            for(;;){
                const { done, value } = await reader.read();
                if (done) break;
                if (!res.write(value)) {
                    res.once("drain", next);
                    return;
                }
            }
            res.end();
        } catch (error) {
            cancel(error instanceof Error ? error : new Error(String(error)));
        }
    }
}
// src/adapter/node.ts
function toNodeHandler(handler) {
    return async (req, res)=>{
        const protocol = req.connection?.encrypted ? "https" : "http";
        const base = `${protocol}://${req.headers[":authority"] || req.headers.host}`;
        const response = await handler(getRequest({
            base,
            request: req
        }));
        setResponse(res, response);
    };
}
;
 //# sourceMappingURL=index.js.map
}),
"[project]/betterauth-sso/node_modules/oslo/dist/crypto/ecdsa.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ECDSA",
    ()=>ECDSA
]);
class ECDSA {
    hash;
    curve;
    constructor(hash, curve){
        this.hash = hash;
        this.curve = curve;
    }
    async sign(privateKey, data) {
        const cryptoKey = await crypto.subtle.importKey("pkcs8", privateKey, {
            name: "ECDSA",
            namedCurve: this.curve
        }, false, [
            "sign"
        ]);
        const signature = await crypto.subtle.sign({
            name: "ECDSA",
            hash: this.hash
        }, cryptoKey, data);
        return signature;
    }
    async verify(publicKey, signature, data) {
        const cryptoKey = await crypto.subtle.importKey("spki", publicKey, {
            name: "ECDSA",
            namedCurve: this.curve
        }, false, [
            "verify"
        ]);
        return await crypto.subtle.verify({
            name: "ECDSA",
            hash: this.hash
        }, cryptoKey, signature, data);
    }
    async generateKeyPair() {
        const cryptoKeyPair = await crypto.subtle.generateKey({
            name: "ECDSA",
            namedCurve: this.curve
        }, true, [
            "sign"
        ]);
        const privateKey = await crypto.subtle.exportKey("pkcs8", cryptoKeyPair.privateKey);
        const publicKey = await crypto.subtle.exportKey("spki", cryptoKeyPair.publicKey);
        return {
            privateKey,
            publicKey
        };
    }
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/crypto/hmac.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HMAC",
    ()=>HMAC
]);
class HMAC {
    hash;
    constructor(hash){
        this.hash = hash;
    }
    async verify(key, signature, data) {
        const cryptoKey = await crypto.subtle.importKey("raw", key, {
            name: "HMAC",
            hash: this.hash
        }, false, [
            "verify"
        ]);
        return await crypto.subtle.verify("HMAC", cryptoKey, signature, data);
    }
    async sign(key, data) {
        const cryptoKey = await crypto.subtle.importKey("raw", key, {
            name: "HMAC",
            hash: this.hash
        }, false, [
            "sign"
        ]);
        const signature = await crypto.subtle.sign("HMAC", cryptoKey, data);
        return signature;
    }
    async generateKey() {
        const cryptoKey = await crypto.subtle.generateKey({
            name: "HMAC",
            hash: this.hash
        }, true, [
            "sign"
        ]);
        const key = await crypto.subtle.exportKey("raw", cryptoKey);
        return key;
    }
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/crypto/rsa.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "RSASSAPKCS1v1_5",
    ()=>RSASSAPKCS1v1_5,
    "RSASSAPSS",
    ()=>RSASSAPSS
]);
class RSASSAPKCS1v1_5 {
    hash;
    constructor(hash){
        this.hash = hash;
    }
    async verify(publicKey, signature, data) {
        const cryptoKey = await crypto.subtle.importKey("spki", publicKey, {
            name: "RSASSA-PKCS1-v1_5",
            hash: this.hash
        }, false, [
            "verify"
        ]);
        return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", cryptoKey, signature, data);
    }
    async sign(privateKey, data) {
        const cryptoKey = await crypto.subtle.importKey("pkcs8", privateKey, {
            name: "RSASSA-PKCS1-v1_5",
            hash: this.hash
        }, false, [
            "sign"
        ]);
        const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", cryptoKey, data);
        return signature;
    }
    async generateKeyPair(modulusLength) {
        const cryptoKeyPair = await crypto.subtle.generateKey({
            name: "RSASSA-PKCS1-v1_5",
            hash: this.hash,
            modulusLength: modulusLength ?? 2048,
            publicExponent: new Uint8Array([
                0x01,
                0x00,
                0x01
            ])
        }, true, [
            "sign"
        ]);
        const privateKey = await crypto.subtle.exportKey("pkcs8", cryptoKeyPair.privateKey);
        const publicKey = await crypto.subtle.exportKey("spki", cryptoKeyPair.publicKey);
        return {
            privateKey,
            publicKey
        };
    }
}
class RSASSAPSS {
    hash;
    saltLength;
    constructor(hash){
        this.hash = hash;
        if (hash === "SHA-1") {
            this.saltLength = 20;
        } else if (hash === "SHA-256") {
            this.saltLength = 32;
        } else if (hash === "SHA-384") {
            this.saltLength = 48;
        } else {
            this.saltLength = 64;
        }
    }
    async verify(publicKey, signature, data) {
        const cryptoKey = await crypto.subtle.importKey("spki", publicKey, {
            name: "RSA-PSS",
            hash: this.hash
        }, false, [
            "verify"
        ]);
        return await crypto.subtle.verify({
            name: "RSA-PSS",
            saltLength: this.saltLength
        }, cryptoKey, signature, data);
    }
    async sign(privateKey, data) {
        const cryptoKey = await crypto.subtle.importKey("pkcs8", privateKey, {
            name: "RSA-PSS",
            hash: this.hash
        }, false, [
            "sign"
        ]);
        const signature = await crypto.subtle.sign({
            name: "RSA-PSS",
            saltLength: this.saltLength
        }, cryptoKey, data);
        return signature;
    }
    async generateKeyPair(modulusLength) {
        const cryptoKeyPair = await crypto.subtle.generateKey({
            name: "RSA-PSS",
            hash: this.hash,
            modulusLength: modulusLength ?? 2048,
            publicExponent: new Uint8Array([
                0x01,
                0x00,
                0x01
            ])
        }, true, [
            "sign"
        ]);
        const privateKey = await crypto.subtle.exportKey("pkcs8", cryptoKeyPair.privateKey);
        const publicKey = await crypto.subtle.exportKey("spki", cryptoKeyPair.publicKey);
        return {
            privateKey,
            publicKey
        };
    }
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/crypto/sha.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sha1",
    ()=>sha1,
    "sha256",
    ()=>sha256,
    "sha384",
    ()=>sha384,
    "sha512",
    ()=>sha512
]);
async function sha1(data) {
    return await crypto.subtle.digest("SHA-1", data);
}
async function sha256(data) {
    return await crypto.subtle.digest("SHA-256", data);
}
async function sha384(data) {
    return await crypto.subtle.digest("SHA-384", data);
}
async function sha512(data) {
    return await crypto.subtle.digest("SHA-512", data);
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/bytes.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "binaryToInteger",
    ()=>binaryToInteger,
    "byteToBinary",
    ()=>byteToBinary,
    "bytesToBinary",
    ()=>bytesToBinary,
    "bytesToInteger",
    ()=>bytesToInteger,
    "compareBytes",
    ()=>compareBytes
]);
function byteToBinary(byte) {
    return byte.toString(2).padStart(8, "0");
}
function bytesToBinary(bytes) {
    return [
        ...bytes
    ].map((val)=>byteToBinary(val)).join("");
}
function binaryToInteger(bits) {
    return parseInt(bits, 2);
}
function bytesToInteger(bytes) {
    return parseInt(bytesToBinary(bytes), 2);
}
function compareBytes(buffer1, buffer2) {
    const bytes1 = new Uint8Array(buffer1);
    const bytes2 = new Uint8Array(buffer2);
    if (bytes1.byteLength !== bytes2.byteLength) return false;
    for(let i = 0; i < bytes1.byteLength; i++){
        if (bytes1[i] !== bytes2[i]) return false;
    }
    return true;
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/crypto/random.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "alphabet",
    ()=>alphabet,
    "generateRandomInteger",
    ()=>generateRandomInteger,
    "generateRandomString",
    ()=>generateRandomString,
    "random",
    ()=>random
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$bytes$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/bytes.js [middleware-edge] (ecmascript)");
;
function random() {
    const buffer = new ArrayBuffer(8);
    const bytes = crypto.getRandomValues(new Uint8Array(buffer));
    // sets the exponent value (11 bits) to 01111111111 (1023)
    // since the bias is 1023 (2 * (11 - 1) - 1), 1023 - 1023 = 0
    // 2^0 * (1 + [52 bit number between 0-1]) = number between 1-2
    bytes[0] = 63;
    bytes[1] = bytes[1] | 240;
    return new DataView(buffer).getFloat64(0) - 1;
}
function generateRandomInteger(max) {
    if (max < 0 || !Number.isInteger(max)) {
        throw new Error("Argument 'max' must be an integer greater than or equal to 0");
    }
    const bitLength = (max - 1).toString(2).length;
    const shift = bitLength % 8;
    const bytes = new Uint8Array(Math.ceil(bitLength / 8));
    crypto.getRandomValues(bytes);
    // This zeroes bits that can be ignored to increase the chance `result` < `max`.
    // For example, if `max` can be represented with 10 bits, the leading 6 bits of the random 16 bits (2 bytes) can be ignored.
    if (shift !== 0) {
        bytes[0] &= (1 << shift) - 1;
    }
    let result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$bytes$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bytesToInteger"])(bytes);
    while(result >= max){
        crypto.getRandomValues(bytes);
        if (shift !== 0) {
            bytes[0] &= (1 << shift) - 1;
        }
        result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$bytes$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bytesToInteger"])(bytes);
    }
    return result;
}
function generateRandomString(length, alphabet) {
    let result = "";
    for(let i = 0; i < length; i++){
        result += alphabet[generateRandomInteger(alphabet.length)];
    }
    return result;
}
function alphabet(...patterns) {
    const patternSet = new Set(patterns);
    let result = "";
    for (const pattern of patternSet){
        if (pattern === "a-z") {
            result += "abcdefghijklmnopqrstuvwxyz";
        } else if (pattern === "A-Z") {
            result += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        } else if (pattern === "0-9") {
            result += "0123456789";
        } else {
            result += pattern;
        }
    }
    return result;
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/crypto/buffer.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "constantTimeEqual",
    ()=>constantTimeEqual
]);
function constantTimeEqual(a, b) {
    const aBuffer = new Uint8Array(a);
    const bBuffer = new Uint8Array(b);
    if (aBuffer.length !== bBuffer.length) {
        return false;
    }
    let c = 0;
    for(let i = 0; i < aBuffer.length; i++){
        c |= aBuffer[i] ^ bBuffer[i]; // ^: XOR operator
    }
    return c === 0;
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/crypto/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$ecdsa$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/ecdsa.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$hmac$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/hmac.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$rsa$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/rsa.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$sha$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/sha.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$random$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/random.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$buffer$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/buffer.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
}),
"[project]/betterauth-sso/node_modules/oslo/dist/encoding/hex.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeHex",
    ()=>decodeHex,
    "encodeHex",
    ()=>encodeHex
]);
const hexAlphabet = "0123456789abcdef";
const hexDecodeMap = new Map([
    [
        "0",
        0
    ],
    [
        "1",
        1
    ],
    [
        "2",
        2
    ],
    [
        "3",
        3
    ],
    [
        "4",
        4
    ],
    [
        "5",
        5
    ],
    [
        "6",
        6
    ],
    [
        "7",
        7
    ],
    [
        "8",
        8
    ],
    [
        "9",
        9
    ],
    [
        "A",
        10
    ],
    [
        "B",
        11
    ],
    [
        "C",
        12
    ],
    [
        "D",
        13
    ],
    [
        "E",
        14
    ],
    [
        "F",
        15
    ],
    [
        "a",
        10
    ],
    [
        "b",
        11
    ],
    [
        "c",
        12
    ],
    [
        "d",
        13
    ],
    [
        "e",
        14
    ],
    [
        "f",
        15
    ]
]);
function encodeHex(data) {
    const bytes = new Uint8Array(data);
    let result = "";
    for(let i = 0; i < bytes.length; i++){
        const key1 = bytes[i] >> 4;
        result += hexAlphabet[key1];
        const key2 = bytes[i] & 0x0f;
        result += hexAlphabet[key2];
    }
    return result;
}
function decodeHex(data) {
    const chunkCount = Math.ceil(data.length / 2);
    const result = new Uint8Array(chunkCount);
    for(let i = 0; i < chunkCount; i++){
        let buffer = 0;
        const encoded1 = data[i * 2];
        const value1 = hexDecodeMap.get(encoded1) ?? null;
        if (value1 === null) {
            throw new Error(`Invalid character: ${encoded1}`);
        }
        buffer += value1 << 4;
        const encoded2 = data[i * 2 + 1];
        if (encoded2 === undefined) {
            throw new Error("Invalid data");
        }
        const value2 = hexDecodeMap.get(encoded2) ?? null;
        if (value2 === null) {
            throw new Error(`Invalid character: ${encoded1}`);
        }
        buffer += value2;
        result[i] = buffer;
    }
    return result;
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/encoding/base32.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Base32Encoding",
    ()=>Base32Encoding,
    "base32",
    ()=>base32,
    "base32hex",
    ()=>base32hex,
    "decodeBase32",
    ()=>decodeBase32,
    "encodeBase32",
    ()=>encodeBase32
]);
class Base32Encoding {
    alphabet;
    padding;
    decodeMap = new Map();
    constructor(alphabet, options){
        if (alphabet.length !== 32) {
            throw new Error("Invalid alphabet");
        }
        this.alphabet = alphabet;
        this.padding = options?.padding ?? "=";
        if (this.alphabet.includes(this.padding) || this.padding.length !== 1) {
            throw new Error("Invalid padding");
        }
        for(let i = 0; i < alphabet.length; i++){
            this.decodeMap.set(alphabet[i], i);
        }
    }
    encode(data, options) {
        let result = "";
        let buffer = 0;
        let shift = 0;
        for(let i = 0; i < data.length; i++){
            buffer = buffer << 8 | data[i];
            shift += 8;
            while(shift >= 5){
                shift -= 5;
                result += this.alphabet[buffer >> shift & 0x1f];
            }
        }
        if (shift > 0) {
            result += this.alphabet[buffer << 5 - shift & 0x1f];
        }
        const includePadding = options?.includePadding ?? true;
        if (includePadding) {
            const padCount = (8 - result.length % 8) % 8;
            for(let i = 0; i < padCount; i++){
                result += "=";
            }
        }
        return result;
    }
    decode(data, options) {
        const strict = options?.strict ?? true;
        const chunkCount = Math.ceil(data.length / 8);
        const result = [];
        for(let i = 0; i < chunkCount; i++){
            let padCount = 0;
            const chunks = [];
            for(let j = 0; j < 8; j++){
                const encoded = data[i * 8 + j];
                if (encoded === "=") {
                    if (i + 1 !== chunkCount) {
                        throw new Error(`Invalid character: ${encoded}`);
                    }
                    padCount += 1;
                    continue;
                }
                if (encoded === undefined) {
                    if (strict) {
                        throw new Error("Invalid data");
                    }
                    padCount += 1;
                    continue;
                }
                const value = this.decodeMap.get(encoded) ?? null;
                if (value === null) {
                    throw new Error(`Invalid character: ${encoded}`);
                }
                chunks.push(value);
            }
            if (padCount === 8 || padCount === 7 || padCount === 5 || padCount === 2) {
                throw new Error("Invalid padding");
            }
            const byte1 = (chunks[0] << 3) + (chunks[1] >> 2);
            result.push(byte1);
            if (padCount < 6) {
                const byte2 = ((chunks[1] & 0x03) << 6) + (chunks[2] << 1) + (chunks[3] >> 4);
                result.push(byte2);
            }
            if (padCount < 4) {
                const byte3 = ((chunks[3] & 0xff) << 4) + (chunks[4] >> 1);
                result.push(byte3);
            }
            if (padCount < 3) {
                const byte4 = ((chunks[4] & 0x01) << 7) + (chunks[5] << 2) + (chunks[6] >> 3);
                result.push(byte4);
            }
            if (padCount < 1) {
                const byte5 = ((chunks[6] & 0x07) << 5) + chunks[7];
                result.push(byte5);
            }
        }
        return Uint8Array.from(result);
    }
}
const base32 = new Base32Encoding("ABCDEFGHIJKLMNOPQRSTUVWXYZ234567");
const base32hex = new Base32Encoding("0123456789ABCDEFGHIJKLMNOPQRSTUV");
function encodeBase32(data, options) {
    return base32.encode(new Uint8Array(data), {
        includePadding: options?.padding ?? true
    });
}
function decodeBase32(data) {
    return base32.decode(data, {
        strict: false
    });
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/encoding/base64.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Base64Encoding",
    ()=>Base64Encoding,
    "base64",
    ()=>base64,
    "base64url",
    ()=>base64url,
    "decodeBase64",
    ()=>decodeBase64,
    "decodeBase64url",
    ()=>decodeBase64url,
    "encodeBase64",
    ()=>encodeBase64,
    "encodeBase64url",
    ()=>encodeBase64url
]);
class Base64Encoding {
    alphabet;
    padding;
    decodeMap = new Map();
    constructor(alphabet, options){
        if (alphabet.length !== 64) {
            throw new Error("Invalid alphabet");
        }
        this.alphabet = alphabet;
        this.padding = options?.padding ?? "=";
        if (this.alphabet.includes(this.padding) || this.padding.length !== 1) {
            throw new Error("Invalid padding");
        }
        for(let i = 0; i < alphabet.length; i++){
            this.decodeMap.set(alphabet[i], i);
        }
    }
    encode(data, options) {
        let result = "";
        let buffer = 0;
        let shift = 0;
        for(let i = 0; i < data.length; i++){
            buffer = buffer << 8 | data[i];
            shift += 8;
            while(shift >= 6){
                shift += -6;
                result += this.alphabet[buffer >> shift & 0x3f];
            }
        }
        if (shift > 0) {
            result += this.alphabet[buffer << 6 - shift & 0x3f];
        }
        const includePadding = options?.includePadding ?? true;
        if (includePadding) {
            const padCount = (4 - result.length % 4) % 4;
            for(let i = 0; i < padCount; i++){
                result += "=";
            }
        }
        return result;
    }
    decode(data, options) {
        const strict = options?.strict ?? true;
        const chunkCount = Math.ceil(data.length / 4);
        const result = [];
        for(let i = 0; i < chunkCount; i++){
            let padCount = 0;
            let buffer = 0;
            for(let j = 0; j < 4; j++){
                const encoded = data[i * 4 + j];
                if (encoded === "=") {
                    if (i + 1 !== chunkCount) {
                        throw new Error(`Invalid character: ${encoded}`);
                    }
                    padCount += 1;
                    continue;
                }
                if (encoded === undefined) {
                    if (strict) {
                        throw new Error("Invalid data");
                    }
                    padCount += 1;
                    continue;
                }
                const value = this.decodeMap.get(encoded) ?? null;
                if (value === null) {
                    throw new Error(`Invalid character: ${encoded}`);
                }
                buffer += value << 6 * (3 - j);
            }
            result.push(buffer >> 16 & 0xff);
            if (padCount < 2) {
                result.push(buffer >> 8 & 0xff);
            }
            if (padCount < 1) {
                result.push(buffer & 0xff);
            }
        }
        return Uint8Array.from(result);
    }
}
const base64 = new Base64Encoding("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/");
const base64url = new Base64Encoding("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_");
function encodeBase64(data, options) {
    return base64.encode(new Uint8Array(data), {
        includePadding: options?.padding ?? true
    });
}
function decodeBase64(data) {
    return base64.decode(data, {
        strict: false
    });
}
function encodeBase64url(data) {
    return base64.encode(new Uint8Array(data), {
        includePadding: false
    });
}
function decodeBase64url(data) {
    return base64url.decode(data, {
        strict: false
    });
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/encoding/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$hex$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/encoding/hex.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base32$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/encoding/base32.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/encoding/base64.js [middleware-edge] (ecmascript)");
;
;
;
;
;
}),
"[project]/betterauth-sso/node_modules/oslo/dist/oauth2/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "OAuth2Client",
    ()=>OAuth2Client,
    "OAuth2RequestError",
    ()=>OAuth2RequestError,
    "generateCodeVerifier",
    ()=>generateCodeVerifier,
    "generateState",
    ()=>generateState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$sha$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/sha.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/encoding/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/encoding/base64.js [middleware-edge] (ecmascript)");
;
;
class OAuth2Client {
    clientId;
    authorizeEndpoint;
    tokenEndpoint;
    redirectURI;
    constructor(clientId, authorizeEndpoint, tokenEndpoint, options){
        this.clientId = clientId;
        this.authorizeEndpoint = authorizeEndpoint;
        this.tokenEndpoint = tokenEndpoint;
        this.redirectURI = options?.redirectURI ?? null;
    }
    async createAuthorizationURL(options) {
        const scopes = Array.from(new Set(options?.scopes ?? [])); // remove duplicates
        const authorizationUrl = new URL(this.authorizeEndpoint);
        authorizationUrl.searchParams.set("response_type", "code");
        authorizationUrl.searchParams.set("client_id", this.clientId);
        if (options?.state !== undefined) {
            authorizationUrl.searchParams.set("state", options.state);
        }
        if (scopes.length > 0) {
            authorizationUrl.searchParams.set("scope", scopes.join(" "));
        }
        if (this.redirectURI !== null) {
            authorizationUrl.searchParams.set("redirect_uri", this.redirectURI);
        }
        if (options?.codeVerifier !== undefined) {
            const codeChallengeMethod = options?.codeChallengeMethod ?? "S256";
            if (codeChallengeMethod === "S256") {
                const codeChallengeBuffer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$sha$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["sha256"])(new TextEncoder().encode(options.codeVerifier));
                const codeChallenge = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].encode(new Uint8Array(codeChallengeBuffer), {
                    includePadding: false
                });
                authorizationUrl.searchParams.set("code_challenge", codeChallenge);
                authorizationUrl.searchParams.set("code_challenge_method", "S256");
            } else if (codeChallengeMethod === "plain") {
                authorizationUrl.searchParams.set("code_challenge", options.codeVerifier);
                authorizationUrl.searchParams.set("code_challenge_method", "plain");
            } else {
                throw new TypeError(`Invalid value for 'codeChallengeMethod': ${codeChallengeMethod}`);
            }
        }
        return authorizationUrl;
    }
    async validateAuthorizationCode(authorizationCode, options) {
        const body = new URLSearchParams();
        body.set("code", authorizationCode);
        body.set("client_id", this.clientId);
        body.set("grant_type", "authorization_code");
        if (this.redirectURI !== null) {
            body.set("redirect_uri", this.redirectURI);
        }
        if (options?.codeVerifier !== undefined) {
            body.set("code_verifier", options.codeVerifier);
        }
        return await this.sendTokenRequest(body, options);
    }
    async refreshAccessToken(refreshToken, options) {
        const body = new URLSearchParams();
        body.set("refresh_token", refreshToken);
        body.set("client_id", this.clientId);
        body.set("grant_type", "refresh_token");
        const scopes = Array.from(new Set(options?.scopes ?? [])); // remove duplicates
        if (scopes.length > 0) {
            body.set("scope", scopes.join(" "));
        }
        return await this.sendTokenRequest(body, options);
    }
    async sendTokenRequest(body, options) {
        const headers = new Headers();
        headers.set("Content-Type", "application/x-www-form-urlencoded");
        headers.set("Accept", "application/json");
        headers.set("User-Agent", "oslo");
        if (options?.credentials !== undefined) {
            const authenticateWith = options?.authenticateWith ?? "http_basic_auth";
            if (authenticateWith === "http_basic_auth") {
                const encodedCredentials = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64"].encode(new TextEncoder().encode(`${this.clientId}:${options.credentials}`));
                headers.set("Authorization", `Basic ${encodedCredentials}`);
            } else if (authenticateWith === "request_body") {
                body.set("client_secret", options.credentials);
            } else {
                throw new TypeError(`Invalid value for 'authenticateWith': ${authenticateWith}`);
            }
        }
        const request = new Request(this.tokenEndpoint, {
            method: "POST",
            headers,
            body
        });
        const response = await fetch(request);
        const result = await response.json();
        // providers are allowed to return non-400 status code for errors
        if (!("access_token" in result) && "error" in result) {
            throw new OAuth2RequestError(request, result);
        } else if (!response.ok) {
            throw new OAuth2RequestError(request, {});
        }
        return result;
    }
}
function generateCodeVerifier() {
    const randomValues = new Uint8Array(32);
    crypto.getRandomValues(randomValues);
    return __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].encode(randomValues, {
        includePadding: false
    });
}
function generateState() {
    const randomValues = new Uint8Array(32);
    crypto.getRandomValues(randomValues);
    return __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].encode(randomValues, {
        includePadding: false
    });
}
class OAuth2RequestError extends Error {
    request;
    description;
    constructor(request, body){
        super(body.error ?? "");
        this.request = request;
        this.description = body.error_description ?? null;
    }
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TimeSpan",
    ()=>TimeSpan,
    "createDate",
    ()=>createDate,
    "isWithinExpirationDate",
    ()=>isWithinExpirationDate
]);
class TimeSpan {
    constructor(value, unit){
        this.value = value;
        this.unit = unit;
    }
    value;
    unit;
    milliseconds() {
        if (this.unit === "ms") {
            return this.value;
        }
        if (this.unit === "s") {
            return this.value * 1000;
        }
        if (this.unit === "m") {
            return this.value * 1000 * 60;
        }
        if (this.unit === "h") {
            return this.value * 1000 * 60 * 60;
        }
        if (this.unit === "d") {
            return this.value * 1000 * 60 * 60 * 24;
        }
        return this.value * 1000 * 60 * 60 * 24 * 7;
    }
    seconds() {
        return this.milliseconds() / 1000;
    }
    transform(x) {
        return new TimeSpan(Math.round(this.milliseconds() * x), "ms");
    }
}
function isWithinExpirationDate(date) {
    return Date.now() < date.getTime();
}
function createDate(timeSpan) {
    return new Date(Date.now() + timeSpan.milliseconds());
}
}),
"[project]/betterauth-sso/node_modules/oslo/dist/jwt/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createJWT",
    ()=>createJWT,
    "parseJWT",
    ()=>parseJWT,
    "validateJWT",
    ()=>validateJWT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$ecdsa$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/ecdsa.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$hmac$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/hmac.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$rsa$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/crypto/rsa.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/encoding/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/encoding/base64.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/oslo/dist/index.js [middleware-edge] (ecmascript)");
;
;
;
async function createJWT(algorithm, key, payloadClaims, options) {
    const header = {
        alg: algorithm,
        typ: "JWT",
        ...options?.headers
    };
    const payload = {
        ...payloadClaims
    };
    if (options?.audiences !== undefined) {
        payload.aud = options.audiences;
    }
    if (options?.subject !== undefined) {
        payload.sub = options.subject;
    }
    if (options?.issuer !== undefined) {
        payload.iss = options.issuer;
    }
    if (options?.jwtId !== undefined) {
        payload.jti = options.jwtId;
    }
    if (options?.expiresIn !== undefined) {
        payload.exp = Math.floor(Date.now() / 1000) + options.expiresIn.seconds();
    }
    if (options?.notBefore !== undefined) {
        payload.nbf = Math.floor(options.notBefore.getTime() / 1000);
    }
    if (options?.includeIssuedTimestamp === true) {
        payload.iat = Math.floor(Date.now() / 1000);
    }
    const textEncoder = new TextEncoder();
    const headerPart = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].encode(textEncoder.encode(JSON.stringify(header)), {
        includePadding: false
    });
    const payloadPart = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].encode(textEncoder.encode(JSON.stringify(payload)), {
        includePadding: false
    });
    const data = textEncoder.encode([
        headerPart,
        payloadPart
    ].join("."));
    const signature = await getAlgorithm(algorithm).sign(key, data);
    const signaturePart = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].encode(new Uint8Array(signature), {
        includePadding: false
    });
    const value = [
        headerPart,
        payloadPart,
        signaturePart
    ].join(".");
    return value;
}
async function validateJWT(algorithm, key, jwt) {
    const parsedJWT = parseJWT(jwt);
    if (!parsedJWT) {
        throw new Error("Invalid JWT");
    }
    if (parsedJWT.algorithm !== algorithm) {
        throw new Error("Invalid algorithm");
    }
    if (parsedJWT.expiresAt && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["isWithinExpirationDate"])(parsedJWT.expiresAt)) {
        throw new Error("Expired JWT");
    }
    if (parsedJWT.notBefore && Date.now() < parsedJWT.notBefore.getTime()) {
        throw new Error("Inactive JWT");
    }
    const signature = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].decode(parsedJWT.parts[2], {
        strict: false
    });
    const data = new TextEncoder().encode(parsedJWT.parts[0] + "." + parsedJWT.parts[1]);
    const validSignature = await getAlgorithm(parsedJWT.algorithm).verify(key, signature, data);
    if (!validSignature) {
        throw new Error("Invalid signature");
    }
    return parsedJWT;
}
function getJWTParts(jwt) {
    const jwtParts = jwt.split(".");
    if (jwtParts.length !== 3) {
        return null;
    }
    return jwtParts;
}
function parseJWT(jwt) {
    const jwtParts = getJWTParts(jwt);
    if (!jwtParts) {
        return null;
    }
    const textDecoder = new TextDecoder();
    const rawHeader = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].decode(jwtParts[0], {
        strict: false
    });
    const rawPayload = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$encoding$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["base64url"].decode(jwtParts[1], {
        strict: false
    });
    const header = JSON.parse(textDecoder.decode(rawHeader));
    if (typeof header !== "object" || header === null) {
        return null;
    }
    if (!("alg" in header) || !isValidAlgorithm(header.alg)) {
        return null;
    }
    if ("typ" in header && header.typ !== "JWT") {
        return null;
    }
    const payload = JSON.parse(textDecoder.decode(rawPayload));
    if (typeof payload !== "object" || payload === null) {
        return null;
    }
    const properties = {
        algorithm: header.alg,
        expiresAt: null,
        subject: null,
        issuedAt: null,
        issuer: null,
        jwtId: null,
        audiences: null,
        notBefore: null
    };
    if ("exp" in payload) {
        if (typeof payload.exp !== "number") {
            return null;
        }
        properties.expiresAt = new Date(payload.exp * 1000);
    }
    if ("iss" in payload) {
        if (typeof payload.iss !== "string") {
            return null;
        }
        properties.issuer = payload.iss;
    }
    if ("sub" in payload) {
        if (typeof payload.sub !== "string") {
            return null;
        }
        properties.subject = payload.sub;
    }
    if ("aud" in payload) {
        if (!Array.isArray(payload.aud)) {
            if (typeof payload.aud !== "string") {
                return null;
            }
            properties.audiences = [
                payload.aud
            ];
        } else {
            for (const item of payload.aud){
                if (typeof item !== "string") {
                    return null;
                }
            }
            properties.audiences = payload.aud;
        }
    }
    if ("nbf" in payload) {
        if (typeof payload.nbf !== "number") {
            return null;
        }
        properties.notBefore = new Date(payload.nbf * 1000);
    }
    if ("iat" in payload) {
        if (typeof payload.iat !== "number") {
            return null;
        }
        properties.issuedAt = new Date(payload.iat * 1000);
    }
    if ("jti" in payload) {
        if (typeof payload.jti !== "string") {
            return null;
        }
        properties.jwtId = payload.jti;
    }
    return {
        value: jwt,
        header: {
            ...header,
            typ: "JWT",
            alg: header.alg
        },
        payload: {
            ...payload
        },
        parts: jwtParts,
        ...properties
    };
}
function getAlgorithm(algorithm) {
    if (algorithm === "ES256" || algorithm === "ES384" || algorithm === "ES512") {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$ecdsa$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ECDSA"](ecdsaDictionary[algorithm].hash, ecdsaDictionary[algorithm].curve);
    }
    if (algorithm === "HS256" || algorithm === "HS384" || algorithm === "HS512") {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$hmac$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["HMAC"](hmacDictionary[algorithm]);
    }
    if (algorithm === "RS256" || algorithm === "RS384" || algorithm === "RS512") {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$rsa$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["RSASSAPKCS1v1_5"](rsassapkcs1v1_5Dictionary[algorithm]);
    }
    if (algorithm === "PS256" || algorithm === "PS384" || algorithm === "PS512") {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$oslo$2f$dist$2f$crypto$2f$rsa$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["RSASSAPSS"](rsassapssDictionary[algorithm]);
    }
    throw new TypeError("Invalid algorithm");
}
function isValidAlgorithm(maybeValidAlgorithm) {
    if (typeof maybeValidAlgorithm !== "string") return false;
    return [
        "HS256",
        "HS384",
        "HS512",
        "RS256",
        "RS384",
        "RS512",
        "ES256",
        "ES384",
        "ES512",
        "PS256",
        "PS384",
        "PS512"
    ].includes(maybeValidAlgorithm);
}
const ecdsaDictionary = {
    ES256: {
        hash: "SHA-256",
        curve: "P-256"
    },
    ES384: {
        hash: "SHA-384",
        curve: "P-384"
    },
    ES512: {
        hash: "SHA-512",
        curve: "P-521"
    }
};
const hmacDictionary = {
    HS256: "SHA-256",
    HS384: "SHA-384",
    HS512: "SHA-512"
};
const rsassapkcs1v1_5Dictionary = {
    RS256: "SHA-256",
    RS384: "SHA-384",
    RS512: "SHA-512"
};
const rsassapssDictionary = {
    PS256: "SHA-256",
    PS384: "SHA-384",
    PS512: "SHA-512"
};
}),
"[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/hex.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeHex",
    ()=>decodeHex,
    "encodeHexLowerCase",
    ()=>encodeHexLowerCase,
    "encodeHexUpperCase",
    ()=>encodeHexUpperCase
]);
function encodeHexUpperCase(data) {
    let result = "";
    for(let i = 0; i < data.length; i++){
        result += alphabetUpperCase[data[i] >> 4];
        result += alphabetUpperCase[data[i] & 0x0f];
    }
    return result;
}
function encodeHexLowerCase(data) {
    let result = "";
    for(let i = 0; i < data.length; i++){
        result += alphabetLowerCase[data[i] >> 4];
        result += alphabetLowerCase[data[i] & 0x0f];
    }
    return result;
}
function decodeHex(data) {
    if (data.length % 2 !== 0) {
        throw new Error("Invalid hex string");
    }
    const result = new Uint8Array(data.length / 2);
    for(let i = 0; i < data.length; i += 2){
        if (!(data[i] in decodeMap)) {
            throw new Error("Invalid character");
        }
        if (!(data[i + 1] in decodeMap)) {
            throw new Error("Invalid character");
        }
        result[i / 2] |= decodeMap[data[i]] << 4;
        result[i / 2] |= decodeMap[data[i + 1]];
    }
    return result;
}
const alphabetUpperCase = "0123456789ABCDEF";
const alphabetLowerCase = "0123456789abcdef";
const decodeMap = {
    "0": 0,
    "1": 1,
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    a: 10,
    A: 10,
    b: 11,
    B: 11,
    c: 12,
    C: 12,
    d: 13,
    D: 13,
    e: 14,
    E: 14,
    f: 15,
    F: 15
};
}),
"[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/base32.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeBase32",
    ()=>decodeBase32,
    "decodeBase32IgnorePadding",
    ()=>decodeBase32IgnorePadding,
    "encodeBase32",
    ()=>encodeBase32,
    "encodeBase32NoPadding",
    ()=>encodeBase32NoPadding
]);
function encodeBase32(bytes) {
    return encodeBase32_internal(bytes, base32Alphabet, EncodingPadding.Include);
}
function encodeBase32NoPadding(bytes) {
    return encodeBase32_internal(bytes, base32Alphabet, EncodingPadding.None);
}
function encodeBase32_internal(bytes, alphabet, padding) {
    let result = "";
    for(let i = 0; i < bytes.byteLength; i += 5){
        let buffer = 0n;
        let bufferBitSize = 0;
        for(let j = 0; j < 5 && i + j < bytes.byteLength; j++){
            buffer = buffer << 8n | BigInt(bytes[i + j]);
            bufferBitSize += 8;
        }
        if (bufferBitSize % 5 !== 0) {
            buffer = buffer << BigInt(5 - bufferBitSize % 5);
            bufferBitSize += 5 - bufferBitSize % 5;
        }
        for(let j = 0; j < 8; j++){
            if (bufferBitSize >= 5) {
                result += alphabet[Number(buffer >> BigInt(bufferBitSize - 5) & 0x1fn)];
                bufferBitSize -= 5;
            } else if (bufferBitSize > 0) {
                result += alphabet[Number(buffer << BigInt(6 - bufferBitSize) & 0x3fn)];
                bufferBitSize = 0;
            } else if (padding === EncodingPadding.Include) {
                result += "=";
            }
        }
    }
    return result;
}
function decodeBase32(encoded) {
    return decodeBase32_internal(encoded, base32DecodeMap, DecodingPadding.Required);
}
function decodeBase32IgnorePadding(encoded) {
    return decodeBase32_internal(encoded, base32DecodeMap, DecodingPadding.Ignore);
}
function decodeBase32_internal(encoded, decodeMap, padding) {
    const result = new Uint8Array(Math.ceil(encoded.length / 8) * 5);
    let totalBytes = 0;
    for(let i = 0; i < encoded.length; i += 8){
        let chunk = 0n;
        let bitsRead = 0;
        for(let j = 0; j < 8; j++){
            if (padding === DecodingPadding.Required) {
                if (encoded[i + j] === "=") {
                    continue;
                }
                if (i + j >= encoded.length) {
                    throw new Error("Invalid padding");
                }
            }
            if (padding === DecodingPadding.Ignore) {
                if (i + j >= encoded.length || encoded[i + j] === "=") {
                    continue;
                }
            }
            if (j > 0 && encoded[i + j - 1] === "=") {
                throw new Error("Invalid padding");
            }
            if (!(encoded[i + j] in decodeMap)) {
                throw new Error("Invalid character");
            }
            chunk |= BigInt(decodeMap[encoded[i + j]]) << BigInt((7 - j) * 5);
            bitsRead += 5;
        }
        if (bitsRead < 40) {
            let unused;
            if (bitsRead === 10) {
                unused = chunk & 0xffffffffn;
            } else if (bitsRead === 20) {
                unused = chunk & 0xffffffn;
            } else if (bitsRead === 25) {
                unused = chunk & 0xffffn;
            } else if (bitsRead === 35) {
                unused = chunk & 0xffn;
            } else {
                throw new Error("Invalid padding");
            }
            if (unused !== 0n) {
                throw new Error("Invalid padding");
            }
        }
        const byteLength = Math.floor(bitsRead / 8);
        for(let i = 0; i < byteLength; i++){
            result[totalBytes] = Number(chunk >> BigInt(32 - i * 8) & 0xffn);
            totalBytes++;
        }
    }
    return result.slice(0, totalBytes);
}
const base32Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const base32DecodeMap = {
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    E: 4,
    F: 5,
    G: 6,
    H: 7,
    I: 8,
    J: 9,
    K: 10,
    L: 11,
    M: 12,
    N: 13,
    O: 14,
    P: 15,
    Q: 16,
    R: 17,
    S: 18,
    T: 19,
    U: 20,
    V: 21,
    W: 22,
    X: 23,
    Y: 24,
    Z: 25,
    a: 0,
    b: 1,
    c: 2,
    d: 3,
    e: 4,
    f: 5,
    g: 6,
    h: 7,
    i: 8,
    j: 9,
    k: 10,
    l: 11,
    m: 12,
    n: 13,
    o: 14,
    p: 15,
    q: 16,
    r: 17,
    s: 18,
    t: 19,
    u: 20,
    v: 21,
    w: 22,
    x: 23,
    y: 24,
    z: 25,
    "2": 26,
    "3": 27,
    "4": 28,
    "5": 29,
    "6": 30,
    "7": 31
};
var EncodingPadding;
(function(EncodingPadding) {
    EncodingPadding[EncodingPadding["Include"] = 0] = "Include";
    EncodingPadding[EncodingPadding["None"] = 1] = "None";
})(EncodingPadding || (EncodingPadding = {}));
var DecodingPadding;
(function(DecodingPadding) {
    DecodingPadding[DecodingPadding["Required"] = 0] = "Required";
    DecodingPadding[DecodingPadding["Ignore"] = 1] = "Ignore";
})(DecodingPadding || (DecodingPadding = {}));
}),
"[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/base64.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeBase64",
    ()=>decodeBase64,
    "decodeBase64IgnorePadding",
    ()=>decodeBase64IgnorePadding,
    "decodeBase64url",
    ()=>decodeBase64url,
    "decodeBase64urlIgnorePadding",
    ()=>decodeBase64urlIgnorePadding,
    "encodeBase64",
    ()=>encodeBase64,
    "encodeBase64NoPadding",
    ()=>encodeBase64NoPadding,
    "encodeBase64url",
    ()=>encodeBase64url,
    "encodeBase64urlNoPadding",
    ()=>encodeBase64urlNoPadding
]);
function encodeBase64(bytes) {
    return encodeBase64_internal(bytes, base64Alphabet, EncodingPadding.Include);
}
function encodeBase64NoPadding(bytes) {
    return encodeBase64_internal(bytes, base64Alphabet, EncodingPadding.None);
}
function encodeBase64url(bytes) {
    return encodeBase64_internal(bytes, base64urlAlphabet, EncodingPadding.Include);
}
function encodeBase64urlNoPadding(bytes) {
    return encodeBase64_internal(bytes, base64urlAlphabet, EncodingPadding.None);
}
function encodeBase64_internal(bytes, alphabet, padding) {
    let result = "";
    for(let i = 0; i < bytes.byteLength; i += 3){
        let buffer = 0;
        let bufferBitSize = 0;
        for(let j = 0; j < 3 && i + j < bytes.byteLength; j++){
            buffer = buffer << 8 | bytes[i + j];
            bufferBitSize += 8;
        }
        for(let j = 0; j < 4; j++){
            if (bufferBitSize >= 6) {
                result += alphabet[buffer >> bufferBitSize - 6 & 0x3f];
                bufferBitSize -= 6;
            } else if (bufferBitSize > 0) {
                result += alphabet[buffer << 6 - bufferBitSize & 0x3f];
                bufferBitSize = 0;
            } else if (padding === EncodingPadding.Include) {
                result += "=";
            }
        }
    }
    return result;
}
const base64Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const base64urlAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function decodeBase64(encoded) {
    return decodeBase64_internal(encoded, base64DecodeMap, DecodingPadding.Required);
}
function decodeBase64IgnorePadding(encoded) {
    return decodeBase64_internal(encoded, base64DecodeMap, DecodingPadding.Ignore);
}
function decodeBase64url(encoded) {
    return decodeBase64_internal(encoded, base64urlDecodeMap, DecodingPadding.Required);
}
function decodeBase64urlIgnorePadding(encoded) {
    return decodeBase64_internal(encoded, base64urlDecodeMap, DecodingPadding.Ignore);
}
function decodeBase64_internal(encoded, decodeMap, padding) {
    const result = new Uint8Array(Math.ceil(encoded.length / 4) * 3);
    let totalBytes = 0;
    for(let i = 0; i < encoded.length; i += 4){
        let chunk = 0;
        let bitsRead = 0;
        for(let j = 0; j < 4; j++){
            if (padding === DecodingPadding.Required && encoded[i + j] === "=") {
                continue;
            }
            if (padding === DecodingPadding.Ignore && (i + j >= encoded.length || encoded[i + j] === "=")) {
                continue;
            }
            if (j > 0 && encoded[i + j - 1] === "=") {
                throw new Error("Invalid padding");
            }
            if (!(encoded[i + j] in decodeMap)) {
                throw new Error("Invalid character");
            }
            chunk |= decodeMap[encoded[i + j]] << (3 - j) * 6;
            bitsRead += 6;
        }
        if (bitsRead < 24) {
            let unused;
            if (bitsRead === 12) {
                unused = chunk & 0xffff;
            } else if (bitsRead === 18) {
                unused = chunk & 0xff;
            } else {
                throw new Error("Invalid padding");
            }
            if (unused !== 0) {
                throw new Error("Invalid padding");
            }
        }
        const byteLength = Math.floor(bitsRead / 8);
        for(let i = 0; i < byteLength; i++){
            result[totalBytes] = chunk >> 16 - i * 8 & 0xff;
            totalBytes++;
        }
    }
    return result.slice(0, totalBytes);
}
var EncodingPadding;
(function(EncodingPadding) {
    EncodingPadding[EncodingPadding["Include"] = 0] = "Include";
    EncodingPadding[EncodingPadding["None"] = 1] = "None";
})(EncodingPadding || (EncodingPadding = {}));
var DecodingPadding;
(function(DecodingPadding) {
    DecodingPadding[DecodingPadding["Required"] = 0] = "Required";
    DecodingPadding[DecodingPadding["Ignore"] = 1] = "Ignore";
})(DecodingPadding || (DecodingPadding = {}));
const base64DecodeMap = {
    "0": 52,
    "1": 53,
    "2": 54,
    "3": 55,
    "4": 56,
    "5": 57,
    "6": 58,
    "7": 59,
    "8": 60,
    "9": 61,
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    E: 4,
    F: 5,
    G: 6,
    H: 7,
    I: 8,
    J: 9,
    K: 10,
    L: 11,
    M: 12,
    N: 13,
    O: 14,
    P: 15,
    Q: 16,
    R: 17,
    S: 18,
    T: 19,
    U: 20,
    V: 21,
    W: 22,
    X: 23,
    Y: 24,
    Z: 25,
    a: 26,
    b: 27,
    c: 28,
    d: 29,
    e: 30,
    f: 31,
    g: 32,
    h: 33,
    i: 34,
    j: 35,
    k: 36,
    l: 37,
    m: 38,
    n: 39,
    o: 40,
    p: 41,
    q: 42,
    r: 43,
    s: 44,
    t: 45,
    u: 46,
    v: 47,
    w: 48,
    x: 49,
    y: 50,
    z: 51,
    "+": 62,
    "/": 63
};
const base64urlDecodeMap = {
    "0": 52,
    "1": 53,
    "2": 54,
    "3": 55,
    "4": 56,
    "5": 57,
    "6": 58,
    "7": 59,
    "8": 60,
    "9": 61,
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    E: 4,
    F: 5,
    G: 6,
    H: 7,
    I: 8,
    J: 9,
    K: 10,
    L: 11,
    M: 12,
    N: 13,
    O: 14,
    P: 15,
    Q: 16,
    R: 17,
    S: 18,
    T: 19,
    U: 20,
    V: 21,
    W: 22,
    X: 23,
    Y: 24,
    Z: 25,
    a: 26,
    b: 27,
    c: 28,
    d: 29,
    e: 30,
    f: 31,
    g: 32,
    h: 33,
    i: 34,
    j: 35,
    k: 36,
    l: 37,
    m: 38,
    n: 39,
    o: 40,
    p: 41,
    q: 42,
    r: 43,
    s: 44,
    t: 45,
    u: 46,
    v: 47,
    w: 48,
    x: 49,
    y: 50,
    z: 51,
    "-": 62,
    _: 63
};
}),
"[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$hex$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/hex.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base32$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/base32.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$arctic$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/arctic/node_modules/@oslojs/encoding/dist/base64.js [middleware-edge] (ecmascript)");
;
;
;
}),
"[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/hex.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeHex",
    ()=>decodeHex,
    "encodeHexLowerCase",
    ()=>encodeHexLowerCase,
    "encodeHexUpperCase",
    ()=>encodeHexUpperCase
]);
function encodeHexUpperCase(data) {
    let result = "";
    for(let i = 0; i < data.length; i++){
        result += alphabetUpperCase[data[i] >> 4];
        result += alphabetUpperCase[data[i] & 0x0f];
    }
    return result;
}
function encodeHexLowerCase(data) {
    let result = "";
    for(let i = 0; i < data.length; i++){
        result += alphabetLowerCase[data[i] >> 4];
        result += alphabetLowerCase[data[i] & 0x0f];
    }
    return result;
}
function decodeHex(data) {
    if (data.length % 2 !== 0) {
        throw new Error("Invalid hex string");
    }
    const result = new Uint8Array(data.length / 2);
    for(let i = 0; i < data.length; i += 2){
        if (!(data[i] in decodeMap)) {
            throw new Error("Invalid character");
        }
        if (!(data[i + 1] in decodeMap)) {
            throw new Error("Invalid character");
        }
        result[i / 2] |= decodeMap[data[i]] << 4;
        result[i / 2] |= decodeMap[data[i + 1]];
    }
    return result;
}
const alphabetUpperCase = "0123456789ABCDEF";
const alphabetLowerCase = "0123456789abcdef";
const decodeMap = {
    "0": 0,
    "1": 1,
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    a: 10,
    A: 10,
    b: 11,
    B: 11,
    c: 12,
    C: 12,
    d: 13,
    D: 13,
    e: 14,
    E: 14,
    f: 15,
    F: 15
};
}),
"[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/base32.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeBase32",
    ()=>decodeBase32,
    "decodeBase32IgnorePadding",
    ()=>decodeBase32IgnorePadding,
    "encodeBase32",
    ()=>encodeBase32,
    "encodeBase32NoPadding",
    ()=>encodeBase32NoPadding
]);
function encodeBase32(bytes) {
    return encodeBase32_internal(bytes, base32Alphabet, EncodingPadding.Include);
}
function encodeBase32NoPadding(bytes) {
    return encodeBase32_internal(bytes, base32Alphabet, EncodingPadding.None);
}
function encodeBase32_internal(bytes, alphabet, padding) {
    let result = "";
    for(let i = 0; i < bytes.byteLength; i += 5){
        let buffer = 0n;
        let bufferBitSize = 0;
        for(let j = 0; j < 5 && i + j < bytes.byteLength; j++){
            buffer = buffer << 8n | BigInt(bytes[i + j]);
            bufferBitSize += 8;
        }
        if (bufferBitSize % 5 !== 0) {
            buffer = buffer << BigInt(5 - bufferBitSize % 5);
            bufferBitSize += 5 - bufferBitSize % 5;
        }
        for(let j = 0; j < 8; j++){
            if (bufferBitSize >= 5) {
                result += alphabet[Number(buffer >> BigInt(bufferBitSize - 5) & 0x1fn)];
                bufferBitSize -= 5;
            } else if (bufferBitSize > 0) {
                result += alphabet[Number(buffer << BigInt(6 - bufferBitSize) & 0x3fn)];
                bufferBitSize = 0;
            } else if (padding === EncodingPadding.Include) {
                result += "=";
            }
        }
    }
    return result;
}
function decodeBase32(encoded) {
    return decodeBase32_internal(encoded, base32DecodeMap, DecodingPadding.Required);
}
function decodeBase32IgnorePadding(encoded) {
    return decodeBase32_internal(encoded, base32DecodeMap, DecodingPadding.Ignore);
}
function decodeBase32_internal(encoded, decodeMap, padding) {
    const result = new Uint8Array(Math.ceil(encoded.length / 8) * 5);
    let totalBytes = 0;
    for(let i = 0; i < encoded.length; i += 8){
        let chunk = 0n;
        let bitsRead = 0;
        for(let j = 0; j < 8; j++){
            if (padding === DecodingPadding.Required) {
                if (encoded[i + j] === "=") {
                    continue;
                }
                if (i + j >= encoded.length) {
                    throw new Error("Invalid padding");
                }
            }
            if (padding === DecodingPadding.Ignore) {
                if (i + j >= encoded.length || encoded[i + j] === "=") {
                    continue;
                }
            }
            if (j > 0 && encoded[i + j - 1] === "=") {
                throw new Error("Invalid padding");
            }
            if (!(encoded[i + j] in decodeMap)) {
                throw new Error("Invalid character");
            }
            chunk |= BigInt(decodeMap[encoded[i + j]]) << BigInt((7 - j) * 5);
            bitsRead += 5;
        }
        if (bitsRead < 40) {
            let unused;
            if (bitsRead === 10) {
                unused = chunk & 0xffffffffn;
            } else if (bitsRead === 20) {
                unused = chunk & 0xffffffn;
            } else if (bitsRead === 25) {
                unused = chunk & 0xffffn;
            } else if (bitsRead === 35) {
                unused = chunk & 0xffn;
            } else {
                throw new Error("Invalid padding");
            }
            if (unused !== 0n) {
                throw new Error("Invalid padding");
            }
        }
        const byteLength = Math.floor(bitsRead / 8);
        for(let i = 0; i < byteLength; i++){
            result[totalBytes] = Number(chunk >> BigInt(32 - i * 8) & 0xffn);
            totalBytes++;
        }
    }
    return result.slice(0, totalBytes);
}
const base32Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const base32DecodeMap = {
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    E: 4,
    F: 5,
    G: 6,
    H: 7,
    I: 8,
    J: 9,
    K: 10,
    L: 11,
    M: 12,
    N: 13,
    O: 14,
    P: 15,
    Q: 16,
    R: 17,
    S: 18,
    T: 19,
    U: 20,
    V: 21,
    W: 22,
    X: 23,
    Y: 24,
    Z: 25,
    a: 0,
    b: 1,
    c: 2,
    d: 3,
    e: 4,
    f: 5,
    g: 6,
    h: 7,
    i: 8,
    j: 9,
    k: 10,
    l: 11,
    m: 12,
    n: 13,
    o: 14,
    p: 15,
    q: 16,
    r: 17,
    s: 18,
    t: 19,
    u: 20,
    v: 21,
    w: 22,
    x: 23,
    y: 24,
    z: 25,
    "2": 26,
    "3": 27,
    "4": 28,
    "5": 29,
    "6": 30,
    "7": 31
};
var EncodingPadding;
(function(EncodingPadding) {
    EncodingPadding[EncodingPadding["Include"] = 0] = "Include";
    EncodingPadding[EncodingPadding["None"] = 1] = "None";
})(EncodingPadding || (EncodingPadding = {}));
var DecodingPadding;
(function(DecodingPadding) {
    DecodingPadding[DecodingPadding["Required"] = 0] = "Required";
    DecodingPadding[DecodingPadding["Ignore"] = 1] = "Ignore";
})(DecodingPadding || (DecodingPadding = {}));
}),
"[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/base64.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeBase64",
    ()=>decodeBase64,
    "decodeBase64IgnorePadding",
    ()=>decodeBase64IgnorePadding,
    "decodeBase64url",
    ()=>decodeBase64url,
    "decodeBase64urlIgnorePadding",
    ()=>decodeBase64urlIgnorePadding,
    "encodeBase64",
    ()=>encodeBase64,
    "encodeBase64NoPadding",
    ()=>encodeBase64NoPadding,
    "encodeBase64url",
    ()=>encodeBase64url,
    "encodeBase64urlNoPadding",
    ()=>encodeBase64urlNoPadding
]);
function encodeBase64(bytes) {
    return encodeBase64_internal(bytes, base64Alphabet, EncodingPadding.Include);
}
function encodeBase64NoPadding(bytes) {
    return encodeBase64_internal(bytes, base64Alphabet, EncodingPadding.None);
}
function encodeBase64url(bytes) {
    return encodeBase64_internal(bytes, base64urlAlphabet, EncodingPadding.Include);
}
function encodeBase64urlNoPadding(bytes) {
    return encodeBase64_internal(bytes, base64urlAlphabet, EncodingPadding.None);
}
function encodeBase64_internal(bytes, alphabet, padding) {
    let result = "";
    for(let i = 0; i < bytes.byteLength; i += 3){
        let buffer = 0;
        let bufferBitSize = 0;
        for(let j = 0; j < 3 && i + j < bytes.byteLength; j++){
            buffer = buffer << 8 | bytes[i + j];
            bufferBitSize += 8;
        }
        for(let j = 0; j < 4; j++){
            if (bufferBitSize >= 6) {
                result += alphabet[buffer >> bufferBitSize - 6 & 0x3f];
                bufferBitSize -= 6;
            } else if (bufferBitSize > 0) {
                result += alphabet[buffer << 6 - bufferBitSize & 0x3f];
                bufferBitSize = 0;
            } else if (padding === EncodingPadding.Include) {
                result += "=";
            }
        }
    }
    return result;
}
const base64Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const base64urlAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
function decodeBase64(encoded) {
    return decodeBase64_internal(encoded, base64DecodeMap, DecodingPadding.Required);
}
function decodeBase64IgnorePadding(encoded) {
    return decodeBase64_internal(encoded, base64DecodeMap, DecodingPadding.Ignore);
}
function decodeBase64url(encoded) {
    return decodeBase64_internal(encoded, base64urlDecodeMap, DecodingPadding.Required);
}
function decodeBase64urlIgnorePadding(encoded) {
    return decodeBase64_internal(encoded, base64urlDecodeMap, DecodingPadding.Ignore);
}
function decodeBase64_internal(encoded, decodeMap, padding) {
    const result = new Uint8Array(Math.ceil(encoded.length / 4) * 3);
    let totalBytes = 0;
    for(let i = 0; i < encoded.length; i += 4){
        let chunk = 0;
        let bitsRead = 0;
        for(let j = 0; j < 4; j++){
            if (padding === DecodingPadding.Required && encoded[i + j] === "=") {
                continue;
            }
            if (padding === DecodingPadding.Ignore && (i + j >= encoded.length || encoded[i + j] === "=")) {
                continue;
            }
            if (j > 0 && encoded[i + j - 1] === "=") {
                throw new Error("Invalid padding");
            }
            if (!(encoded[i + j] in decodeMap)) {
                throw new Error("Invalid character");
            }
            chunk |= decodeMap[encoded[i + j]] << (3 - j) * 6;
            bitsRead += 6;
        }
        if (bitsRead < 24) {
            let unused;
            if (bitsRead === 12) {
                unused = chunk & 0xffff;
            } else if (bitsRead === 18) {
                unused = chunk & 0xff;
            } else {
                throw new Error("Invalid padding");
            }
            if (unused !== 0) {
                throw new Error("Invalid padding");
            }
        }
        const byteLength = Math.floor(bitsRead / 8);
        for(let i = 0; i < byteLength; i++){
            result[totalBytes] = chunk >> 16 - i * 8 & 0xff;
            totalBytes++;
        }
    }
    return result.slice(0, totalBytes);
}
var EncodingPadding;
(function(EncodingPadding) {
    EncodingPadding[EncodingPadding["Include"] = 0] = "Include";
    EncodingPadding[EncodingPadding["None"] = 1] = "None";
})(EncodingPadding || (EncodingPadding = {}));
var DecodingPadding;
(function(DecodingPadding) {
    DecodingPadding[DecodingPadding["Required"] = 0] = "Required";
    DecodingPadding[DecodingPadding["Ignore"] = 1] = "Ignore";
})(DecodingPadding || (DecodingPadding = {}));
const base64DecodeMap = {
    "0": 52,
    "1": 53,
    "2": 54,
    "3": 55,
    "4": 56,
    "5": 57,
    "6": 58,
    "7": 59,
    "8": 60,
    "9": 61,
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    E: 4,
    F: 5,
    G: 6,
    H: 7,
    I: 8,
    J: 9,
    K: 10,
    L: 11,
    M: 12,
    N: 13,
    O: 14,
    P: 15,
    Q: 16,
    R: 17,
    S: 18,
    T: 19,
    U: 20,
    V: 21,
    W: 22,
    X: 23,
    Y: 24,
    Z: 25,
    a: 26,
    b: 27,
    c: 28,
    d: 29,
    e: 30,
    f: 31,
    g: 32,
    h: 33,
    i: 34,
    j: 35,
    k: 36,
    l: 37,
    m: 38,
    n: 39,
    o: 40,
    p: 41,
    q: 42,
    r: 43,
    s: 44,
    t: 45,
    u: 46,
    v: 47,
    w: 48,
    x: 49,
    y: 50,
    z: 51,
    "+": 62,
    "/": 63
};
const base64urlDecodeMap = {
    "0": 52,
    "1": 53,
    "2": 54,
    "3": 55,
    "4": 56,
    "5": 57,
    "6": 58,
    "7": 59,
    "8": 60,
    "9": 61,
    A: 0,
    B: 1,
    C: 2,
    D: 3,
    E: 4,
    F: 5,
    G: 6,
    H: 7,
    I: 8,
    J: 9,
    K: 10,
    L: 11,
    M: 12,
    N: 13,
    O: 14,
    P: 15,
    Q: 16,
    R: 17,
    S: 18,
    T: 19,
    U: 20,
    V: 21,
    W: 22,
    X: 23,
    Y: 24,
    Z: 25,
    a: 26,
    b: 27,
    c: 28,
    d: 29,
    e: 30,
    f: 31,
    g: 32,
    h: 33,
    i: 34,
    j: 35,
    k: 36,
    l: 37,
    m: 38,
    n: 39,
    o: 40,
    p: 41,
    q: 42,
    r: 43,
    s: 44,
    t: 45,
    u: 46,
    v: 47,
    w: 48,
    x: 49,
    y: 50,
    z: 51,
    "-": 62,
    _: 63
};
}),
"[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$hex$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/hex.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base32$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/base32.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/base64.js [middleware-edge] (ecmascript)");
;
;
;
}),
"[project]/betterauth-sso/node_modules/@oslojs/binary/dist/uint.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "bigEndian",
    ()=>bigEndian,
    "littleEndian",
    ()=>littleEndian
]);
class BigEndian {
    uint8(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        return data[data.length - 1];
    }
    uint16(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        if (data.byteLength > 1) {
            return data[data.byteLength - 2] << 8 | data[data.byteLength - 1];
        }
        return data[data.byteLength - 1];
    }
    uint32(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        let result = 0;
        for(let i = 0; i < 4; i++){
            let byte = 0;
            if (data.byteLength - i - 1 >= 0) {
                byte = data[data.byteLength - i - 1];
            }
            result |= byte << i * 8;
        }
        return result;
    }
    uint64(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        let result = 0n;
        for(let i = 0; i < 8; i++){
            let byte = 0n;
            if (data.byteLength - i - 1 >= 0) {
                byte = BigInt(data[data.byteLength - i - 1]);
            }
            result |= byte << BigInt(i * 8);
        }
        return result;
    }
    putUint8(target, value, offset) {
        if (target.length < 1 + offset) {
            throw new TypeError("Not enough space");
        }
        target[offset] = value;
    }
    putUint16(target, value, offset) {
        if (target.length < 2 + offset) {
            throw new TypeError("Not enough space");
        }
        target[offset] = value >> 8;
        target[offset + 1] = value & 0xff;
    }
    putUint32(target, value, offset) {
        if (target.length < 4 + offset) {
            throw new TypeError("Not enough space");
        }
        for(let i = 0; i < 4; i++){
            target[offset + i] = value >> (3 - i) * 8 & 0xff;
        }
    }
    putUint64(target, value, offset) {
        if (target.length < 8 + offset) {
            throw new TypeError("Not enough space");
        }
        for(let i = 0; i < 8; i++){
            target[offset + i] = Number(value >> BigInt((7 - i) * 8) & 0xffn);
        }
    }
}
class LittleEndian {
    uint8(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        return data[0];
    }
    uint16(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        return data[0] | (data[1] ?? 0) << 8;
    }
    uint32(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        let result = 0;
        for(let i = 0; i < 4; i++){
            result |= (data[i] ?? 0) << i * 8;
        }
        return result;
    }
    uint64(data) {
        if (data.byteLength === 0) {
            throw new TypeError("Empty byte array");
        }
        let result = 0n;
        for(let i = 0; i < 8; i++){
            const byte = BigInt(data[i] ?? 0);
            result |= byte << BigInt(i * 8);
        }
        return result;
    }
    putUint8(target, value, offset) {
        if (target.length < 1 + offset) {
            throw new TypeError("Not enough space");
        }
        target[offset] = value;
    }
    putUint16(target, value, offset) {
        if (target.length < 2 + offset) {
            throw new TypeError("Not enough space");
        }
        target[offset + 1] = value >> 8;
        target[offset] = value & 0xff;
    }
    putUint32(target, value, offset) {
        if (target.length < 4 + offset) {
            throw new TypeError("Not enough space");
        }
        for(let i = 0; i < 4; i++){
            target[offset + i] = value >> i * 8 & 0xff;
        }
    }
    putUint64(target, value, offset) {
        if (target.length < 8 + offset) {
            throw new TypeError("Not enough space");
        }
        for(let i = 0; i < 8; i++){
            target[offset + i] = Number(value >> BigInt(i * 8) & 0xffn);
        }
    }
}
const bigEndian = new BigEndian();
const littleEndian = new LittleEndian();
}),
"[project]/betterauth-sso/node_modules/@oslojs/binary/dist/bytes.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DynamicBuffer",
    ()=>DynamicBuffer,
    "compareBytes",
    ()=>compareBytes,
    "concatenateBytes",
    ()=>concatenateBytes,
    "concatenateBytesInto",
    ()=>concatenateBytesInto
]);
function compareBytes(a, b) {
    if (a.byteLength !== b.byteLength) {
        return false;
    }
    for(let i = 0; i < b.byteLength; i++){
        if (a[i] !== b[i]) {
            return false;
        }
    }
    return true;
}
function concatenateBytes(a, b) {
    const result = new Uint8Array(a.byteLength + b.byteLength);
    concatenateBytesInto(result, a, b);
    return result;
}
function concatenateBytesInto(target, a, b) {
    target.set(new Uint8Array(a), 0);
    target.set(new Uint8Array(b), a.byteLength);
}
class DynamicBuffer {
    value;
    capacity;
    length = 0;
    constructor(capacity){
        this.value = new Uint8Array(capacity);
        this.capacity = capacity = capacity;
    }
    write(bytes) {
        if (this.length + bytes.byteLength <= this.capacity) {
            this.value.set(bytes, this.length);
            this.length += bytes.byteLength;
            return;
        }
        while(this.length + bytes.byteLength > this.capacity){
            if (this.capacity === 0) {
                this.capacity = 1;
            } else {
                this.capacity = this.capacity * 2;
            }
        }
        const newValue = new Uint8Array(this.capacity);
        newValue.set(this.value.subarray(0, this.length));
        newValue.set(bytes, this.length);
        this.value = newValue;
        this.length += bytes.byteLength;
    }
    writeByte(byte) {
        if (this.length + 1 <= this.capacity) {
            this.value[this.length] = byte;
            this.length += 1;
            return;
        }
        if (this.capacity === 0) {
            this.capacity = 1;
        } else {
            this.capacity = this.capacity * 2;
        }
        const newValue = new Uint8Array(this.capacity);
        newValue.set(this.value.subarray(0, this.length));
        newValue[this.length] = byte;
        this.value = newValue;
        this.length += 1;
    }
    readInto(target) {
        if (target.byteLength < this.length) {
            throw new TypeError("Not enough space");
        }
        target.set(this.value.subarray(0, this.length));
    }
    bytes() {
        return this.value.slice(0, this.length);
    }
    clear() {
        this.length = 0;
    }
}
}),
"[project]/betterauth-sso/node_modules/@oslojs/binary/dist/operation.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "and",
    ()=>and,
    "not",
    ()=>not,
    "or",
    ()=>or,
    "rotl32",
    ()=>rotl32,
    "rotl64",
    ()=>rotl64,
    "rotr32",
    ()=>rotr32,
    "rotr64",
    ()=>rotr64,
    "xor",
    ()=>xor
]);
function xor(target, mask) {
    if (target.byteLength !== mask.byteLength) {
        throw new TypeError("Byte length do not match");
    }
    for(let i = 0; i < target.byteLength; i++){
        target[i] ^= mask[i];
    }
}
function or(target, mask) {
    if (target.byteLength !== mask.byteLength) {
        throw new TypeError("Byte length do not match");
    }
    for(let i = 0; i < target.byteLength; i++){
        target[i] |= mask[i];
    }
}
function and(target, mask) {
    if (target.byteLength !== mask.byteLength) {
        throw new TypeError("Byte length do not match");
    }
    for(let i = 0; i < target.byteLength; i++){
        target[i] &= mask[i];
    }
}
function not(target) {
    for(let i = 0; i < target.byteLength; i++){
        target[i] = ~target[i];
    }
}
function rotl32(x, n) {
    return (x << n | x >>> 32 - n) >>> 0;
}
function rotr32(x, n) {
    return (x << 32 - n | x >>> n) >>> 0;
}
function rotr64(x, n) {
    return (x << BigInt(64 - n) | x >> BigInt(n)) & 0xffffffffffffffffn;
}
function rotl64(x, n) {
    return (x << BigInt(n) | x >> BigInt(64 - n)) & 0xffffffffffffffffn;
}
}),
"[project]/betterauth-sso/node_modules/@oslojs/binary/dist/big.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "bigIntBytes",
    ()=>bigIntBytes,
    "bigIntFromBytes",
    ()=>bigIntFromBytes
]);
function bigIntBytes(value) {
    if (value < 0n) {
        value = value * -1n;
    }
    let byteLength = 1;
    while(value > 2n ** BigInt(byteLength * 8) - 1n){
        byteLength++;
    }
    const encoded = new Uint8Array(byteLength);
    for(let i = 0; i < encoded.byteLength; i++){
        encoded[i] = Number(value >> BigInt((encoded.byteLength - i - 1) * 8) & 0xffn);
    }
    return encoded;
}
function bigIntFromBytes(bytes) {
    if (bytes.byteLength < 1) {
        throw new TypeError("Empty Uint8Array");
    }
    let decoded = 0n;
    for(let i = 0; i < bytes.byteLength; i++){
        decoded += BigInt(bytes[i]) << BigInt((bytes.byteLength - 1 - i) * 8);
    }
    return decoded;
}
}),
"[project]/betterauth-sso/node_modules/@oslojs/binary/dist/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/uint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$bytes$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/bytes.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/operation.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$big$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/big.js [middleware-edge] (ecmascript)");
;
;
;
;
}),
"[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha224.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SHA224",
    ()=>SHA224,
    "sha224",
    ()=>sha224
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/uint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/operation.js [middleware-edge] (ecmascript)");
;
;
function sha224(data) {
    const hash = new SHA224();
    hash.update(data);
    return hash.digest();
}
class SHA224 {
    blockSize = 64;
    size = 32;
    blocks = new Uint8Array(64);
    currentBlockSize = 0;
    H = new Uint32Array([
        0xc1059ed8,
        0x367cd507,
        0x3070dd17,
        0xf70e5939,
        0xffc00b31,
        0x68581511,
        0x64f98fa7,
        0xbefa4fa4
    ]);
    l = 0n;
    w = new Uint32Array(64);
    update(data) {
        this.l += BigInt(data.byteLength) * 8n;
        if (this.currentBlockSize + data.byteLength < 64) {
            this.blocks.set(data, this.currentBlockSize);
            this.currentBlockSize += data.byteLength;
            return;
        }
        let processed = 0;
        if (this.currentBlockSize > 0) {
            const next = data.slice(0, 64 - this.currentBlockSize);
            this.blocks.set(next, this.currentBlockSize);
            this.process();
            processed += next.byteLength;
            this.currentBlockSize = 0;
        }
        while(processed + 64 <= data.byteLength){
            const next = data.slice(processed, processed + 64);
            this.blocks.set(next);
            this.process();
            processed += 64;
        }
        if (data.byteLength - processed > 0) {
            const remaining = data.slice(processed);
            this.blocks.set(remaining);
            this.currentBlockSize = remaining.byteLength;
        }
    }
    digest() {
        this.blocks[this.currentBlockSize] = 0x80;
        this.currentBlockSize += 1;
        if (64 - this.currentBlockSize < 8) {
            this.blocks.fill(0, this.currentBlockSize);
            this.process();
            this.currentBlockSize = 0;
        }
        this.blocks.fill(0, this.currentBlockSize);
        __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bigEndian"].putUint64(this.blocks, this.l, this.blockSize - 8);
        this.process();
        const result = new Uint8Array(28);
        for(let i = 0; i < 7; i++){
            __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bigEndian"].putUint32(result, this.H[i], i * 4);
        }
        return result;
    }
    process() {
        for(let t = 0; t < 16; t++){
            this.w[t] = (this.blocks[t * 4] << 24 | this.blocks[t * 4 + 1] << 16 | this.blocks[t * 4 + 2] << 8 | this.blocks[t * 4 + 3]) >>> 0;
        }
        for(let t = 16; t < 64; t++){
            const sigma1 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 2], 17) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 2], 19) ^ this.w[t - 2] >>> 10) >>> 0;
            const sigma0 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 15], 7) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 15], 18) ^ this.w[t - 15] >>> 3) >>> 0;
            this.w[t] = sigma1 + this.w[t - 7] + sigma0 + this.w[t - 16] | 0;
        }
        let a = this.H[0];
        let b = this.H[1];
        let c = this.H[2];
        let d = this.H[3];
        let e = this.H[4];
        let f = this.H[5];
        let g = this.H[6];
        let h = this.H[7];
        for(let t = 0; t < 64; t++){
            const sigma1 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(e, 6) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(e, 11) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(e, 25)) >>> 0;
            const ch = (e & f ^ ~e & g) >>> 0;
            const t1 = h + sigma1 + ch + K[t] + this.w[t] | 0;
            const sigma0 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(a, 2) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(a, 13) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(a, 22)) >>> 0;
            const maj = (a & b ^ a & c ^ b & c) >>> 0;
            const t2 = sigma0 + maj | 0;
            h = g;
            g = f;
            f = e;
            e = d + t1 | 0;
            d = c;
            c = b;
            b = a;
            a = t1 + t2 | 0;
        }
        this.H[0] = a + this.H[0] | 0;
        this.H[1] = b + this.H[1] | 0;
        this.H[2] = c + this.H[2] | 0;
        this.H[3] = d + this.H[3] | 0;
        this.H[4] = e + this.H[4] | 0;
        this.H[5] = f + this.H[5] | 0;
        this.H[6] = g + this.H[6] | 0;
        this.H[7] = h + this.H[7] | 0;
    }
}
const K = new Uint32Array([
    0x428a2f98,
    0x71374491,
    0xb5c0fbcf,
    0xe9b5dba5,
    0x3956c25b,
    0x59f111f1,
    0x923f82a4,
    0xab1c5ed5,
    0xd807aa98,
    0x12835b01,
    0x243185be,
    0x550c7dc3,
    0x72be5d74,
    0x80deb1fe,
    0x9bdc06a7,
    0xc19bf174,
    0xe49b69c1,
    0xefbe4786,
    0x0fc19dc6,
    0x240ca1cc,
    0x2de92c6f,
    0x4a7484aa,
    0x5cb0a9dc,
    0x76f988da,
    0x983e5152,
    0xa831c66d,
    0xb00327c8,
    0xbf597fc7,
    0xc6e00bf3,
    0xd5a79147,
    0x06ca6351,
    0x14292967,
    0x27b70a85,
    0x2e1b2138,
    0x4d2c6dfc,
    0x53380d13,
    0x650a7354,
    0x766a0abb,
    0x81c2c92e,
    0x92722c85,
    0xa2bfe8a1,
    0xa81a664b,
    0xc24b8b70,
    0xc76c51a3,
    0xd192e819,
    0xd6990624,
    0xf40e3585,
    0x106aa070,
    0x19a4c116,
    0x1e376c08,
    0x2748774c,
    0x34b0bcb5,
    0x391c0cb3,
    0x4ed8aa4a,
    0x5b9cca4f,
    0x682e6ff3,
    0x748f82ee,
    0x78a5636f,
    0x84c87814,
    0x8cc70208,
    0x90befffa,
    0xa4506ceb,
    0xbef9a3f7,
    0xc67178f2
]);
}),
"[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha256.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SHA256",
    ()=>SHA256,
    "sha256",
    ()=>sha256
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/uint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/operation.js [middleware-edge] (ecmascript)");
;
;
function sha256(data) {
    const hash = new SHA256();
    hash.update(data);
    return hash.digest();
}
class SHA256 {
    blockSize = 64;
    size = 32;
    blocks = new Uint8Array(64);
    currentBlockSize = 0;
    H = new Uint32Array([
        0x6a09e667,
        0xbb67ae85,
        0x3c6ef372,
        0xa54ff53a,
        0x510e527f,
        0x9b05688c,
        0x1f83d9ab,
        0x5be0cd19
    ]);
    l = 0n;
    w = new Uint32Array(64);
    update(data) {
        this.l += BigInt(data.byteLength) * 8n;
        if (this.currentBlockSize + data.byteLength < 64) {
            this.blocks.set(data, this.currentBlockSize);
            this.currentBlockSize += data.byteLength;
            return;
        }
        let processed = 0;
        if (this.currentBlockSize > 0) {
            const next = data.slice(0, 64 - this.currentBlockSize);
            this.blocks.set(next, this.currentBlockSize);
            this.process();
            processed += next.byteLength;
            this.currentBlockSize = 0;
        }
        while(processed + 64 <= data.byteLength){
            const next = data.slice(processed, processed + 64);
            this.blocks.set(next);
            this.process();
            processed += 64;
        }
        if (data.byteLength - processed > 0) {
            const remaining = data.slice(processed);
            this.blocks.set(remaining);
            this.currentBlockSize = remaining.byteLength;
        }
    }
    digest() {
        this.blocks[this.currentBlockSize] = 0x80;
        this.currentBlockSize += 1;
        if (64 - this.currentBlockSize < 8) {
            this.blocks.fill(0, this.currentBlockSize);
            this.process();
            this.currentBlockSize = 0;
        }
        this.blocks.fill(0, this.currentBlockSize);
        __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bigEndian"].putUint64(this.blocks, this.l, this.blockSize - 8);
        this.process();
        const result = new Uint8Array(32);
        for(let i = 0; i < 8; i++){
            __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bigEndian"].putUint32(result, this.H[i], i * 4);
        }
        return result;
    }
    process() {
        for(let t = 0; t < 16; t++){
            this.w[t] = (this.blocks[t * 4] << 24 | this.blocks[t * 4 + 1] << 16 | this.blocks[t * 4 + 2] << 8 | this.blocks[t * 4 + 3]) >>> 0;
        }
        for(let t = 16; t < 64; t++){
            const sigma1 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 2], 17) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 2], 19) ^ this.w[t - 2] >>> 10) >>> 0;
            const sigma0 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 15], 7) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(this.w[t - 15], 18) ^ this.w[t - 15] >>> 3) >>> 0;
            this.w[t] = sigma1 + this.w[t - 7] + sigma0 + this.w[t - 16] | 0;
        }
        let a = this.H[0];
        let b = this.H[1];
        let c = this.H[2];
        let d = this.H[3];
        let e = this.H[4];
        let f = this.H[5];
        let g = this.H[6];
        let h = this.H[7];
        for(let t = 0; t < 64; t++){
            const sigma1 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(e, 6) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(e, 11) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(e, 25)) >>> 0;
            const ch = (e & f ^ ~e & g) >>> 0;
            const t1 = h + sigma1 + ch + K[t] + this.w[t] | 0;
            const sigma0 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(a, 2) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(a, 13) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr32"])(a, 22)) >>> 0;
            const maj = (a & b ^ a & c ^ b & c) >>> 0;
            const t2 = sigma0 + maj | 0;
            h = g;
            g = f;
            f = e;
            e = d + t1 | 0;
            d = c;
            c = b;
            b = a;
            a = t1 + t2 | 0;
        }
        this.H[0] = a + this.H[0] | 0;
        this.H[1] = b + this.H[1] | 0;
        this.H[2] = c + this.H[2] | 0;
        this.H[3] = d + this.H[3] | 0;
        this.H[4] = e + this.H[4] | 0;
        this.H[5] = f + this.H[5] | 0;
        this.H[6] = g + this.H[6] | 0;
        this.H[7] = h + this.H[7] | 0;
    }
}
const K = new Uint32Array([
    0x428a2f98,
    0x71374491,
    0xb5c0fbcf,
    0xe9b5dba5,
    0x3956c25b,
    0x59f111f1,
    0x923f82a4,
    0xab1c5ed5,
    0xd807aa98,
    0x12835b01,
    0x243185be,
    0x550c7dc3,
    0x72be5d74,
    0x80deb1fe,
    0x9bdc06a7,
    0xc19bf174,
    0xe49b69c1,
    0xefbe4786,
    0x0fc19dc6,
    0x240ca1cc,
    0x2de92c6f,
    0x4a7484aa,
    0x5cb0a9dc,
    0x76f988da,
    0x983e5152,
    0xa831c66d,
    0xb00327c8,
    0xbf597fc7,
    0xc6e00bf3,
    0xd5a79147,
    0x06ca6351,
    0x14292967,
    0x27b70a85,
    0x2e1b2138,
    0x4d2c6dfc,
    0x53380d13,
    0x650a7354,
    0x766a0abb,
    0x81c2c92e,
    0x92722c85,
    0xa2bfe8a1,
    0xa81a664b,
    0xc24b8b70,
    0xc76c51a3,
    0xd192e819,
    0xd6990624,
    0xf40e3585,
    0x106aa070,
    0x19a4c116,
    0x1e376c08,
    0x2748774c,
    0x34b0bcb5,
    0x391c0cb3,
    0x4ed8aa4a,
    0x5b9cca4f,
    0x682e6ff3,
    0x748f82ee,
    0x78a5636f,
    0x84c87814,
    0x8cc70208,
    0x90befffa,
    0xa4506ceb,
    0xbef9a3f7,
    0xc67178f2
]);
}),
"[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SHA512",
    ()=>SHA512,
    "SharedSHA512",
    ()=>SharedSHA512,
    "sha512",
    ()=>sha512
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/uint.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/binary/dist/operation.js [middleware-edge] (ecmascript)");
;
;
function sha512(data) {
    const hash = new SHA512();
    hash.update(data);
    return hash.digest();
}
class SharedSHA512 {
    blockSize = 128;
    size = 64;
    blocks = new Uint8Array(128);
    currentBlockSize = 0;
    l = 0n;
    w = new BigUint64Array(80);
    H;
    constructor(H){
        if (H.byteLength !== 64) {
            throw new TypeError();
        }
        this.H = H;
    }
    update(data) {
        this.l += BigInt(data.byteLength) * 8n;
        if (this.currentBlockSize + data.byteLength < 128) {
            this.blocks.set(data, this.currentBlockSize);
            this.currentBlockSize += data.byteLength;
            return;
        }
        let processed = 0;
        if (this.currentBlockSize > 0) {
            const next = data.slice(0, 128 - this.currentBlockSize);
            this.blocks.set(next, this.currentBlockSize);
            this.process();
            processed += next.byteLength;
            this.currentBlockSize = 0;
        }
        while(processed + 128 <= data.byteLength){
            const next = data.slice(processed, processed + 128);
            this.blocks.set(next);
            this.process();
            processed += 128;
            this.currentBlockSize = 0;
        }
        if (data.byteLength - processed > 0) {
            const remaining = data.slice(processed);
            this.blocks.set(remaining);
            this.currentBlockSize = remaining.byteLength;
        }
    }
    putDigest(result) {
        if (result.byteLength > 64 || result.byteLength % 8 !== 0) {
            throw new TypeError();
        }
        this.blocks[this.currentBlockSize] = 0x80;
        this.currentBlockSize += 1;
        if (128 - this.currentBlockSize < 16) {
            this.blocks.fill(0, this.currentBlockSize);
            this.process();
            this.currentBlockSize = 0;
        }
        this.blocks.fill(0, this.currentBlockSize);
        __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bigEndian"].putUint64(this.blocks, this.l, this.blockSize - 8);
        this.process();
        for(let i = 0; i < result.byteLength / 8; i++){
            __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$uint$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["bigEndian"].putUint64(result, this.H[i], i * 8);
        }
    }
    process() {
        for(let t = 0; t < 16; t++){
            this.w[t] = BigInt(this.blocks[t * 8]) << 56n | BigInt(this.blocks[t * 8 + 1]) << 48n | BigInt(this.blocks[t * 8 + 2]) << 40n | BigInt(this.blocks[t * 8 + 3]) << 32n | BigInt(this.blocks[t * 8 + 4]) << 24n | BigInt(this.blocks[t * 8 + 5]) << 16n | BigInt(this.blocks[t * 8 + 6]) << 8n | BigInt(this.blocks[t * 8 + 7]);
        }
        for(let t = 16; t < 80; t++){
            const sigma1 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(this.w[t - 2], 19) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(this.w[t - 2], 61) ^ this.w[t - 2] >> 6n) & 0xffffffffffffffffn;
            const sigma0 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(this.w[t - 15], 1) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(this.w[t - 15], 8) ^ this.w[t - 15] >> 7n) & 0xffffffffffffffffn;
            this.w[t] = sigma1 + this.w[t - 7] + sigma0 + this.w[t - 16] & 0xffffffffffffffffn;
        }
        let a = this.H[0];
        let b = this.H[1];
        let c = this.H[2];
        let d = this.H[3];
        let e = this.H[4];
        let f = this.H[5];
        let g = this.H[6];
        let h = this.H[7];
        for(let t = 0; t < 80; t++){
            const sigma1 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(e, 14) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(e, 18) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(e, 41)) & 0xffffffffffffffffn;
            const ch = (e & f ^ ~e & g) & 0xffffffffffffffffn;
            const t1 = h + sigma1 + ch + K[t] + this.w[t] & 0xffffffffffffffffn;
            const sigma0 = ((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(a, 28) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(a, 34) ^ (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$binary$2f$dist$2f$operation$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["rotr64"])(a, 39)) & 0xffffffffffffffffn;
            const maj = (a & b ^ a & c ^ b & c) & 0xffffffffffffffffn;
            const t2 = sigma0 + maj & 0xffffffffffffffffn;
            h = g;
            g = f;
            f = e;
            e = d + t1 & 0xffffffffffffffffn;
            d = c;
            c = b;
            b = a;
            a = t1 + t2 & 0xffffffffffffffffn;
        }
        this.H[0] = a + this.H[0] & 0xffffffffffffffffn;
        this.H[1] = b + this.H[1] & 0xffffffffffffffffn;
        this.H[2] = c + this.H[2] & 0xffffffffffffffffn;
        this.H[3] = d + this.H[3] & 0xffffffffffffffffn;
        this.H[4] = e + this.H[4] & 0xffffffffffffffffn;
        this.H[5] = f + this.H[5] & 0xffffffffffffffffn;
        this.H[6] = g + this.H[6] & 0xffffffffffffffffn;
        this.H[7] = h + this.H[7] & 0xffffffffffffffffn;
    }
}
class SHA512 {
    blockSize = 128;
    size = 64;
    sha512 = new SharedSHA512(new BigUint64Array([
        0x6a09e667f3bcc908n,
        0xbb67ae8584caa73bn,
        0x3c6ef372fe94f82bn,
        0xa54ff53a5f1d36f1n,
        0x510e527fade682d1n,
        0x9b05688c2b3e6c1fn,
        0x1f83d9abfb41bd6bn,
        0x5be0cd19137e2179n
    ]));
    update(data) {
        this.sha512.update(data);
    }
    digest() {
        const result = new Uint8Array(64);
        this.sha512.putDigest(result);
        return result;
    }
}
const K = new BigUint64Array([
    0x428a2f98d728ae22n,
    0x7137449123ef65cdn,
    0xb5c0fbcfec4d3b2fn,
    0xe9b5dba58189dbbcn,
    0x3956c25bf348b538n,
    0x59f111f1b605d019n,
    0x923f82a4af194f9bn,
    0xab1c5ed5da6d8118n,
    0xd807aa98a3030242n,
    0x12835b0145706fben,
    0x243185be4ee4b28cn,
    0x550c7dc3d5ffb4e2n,
    0x72be5d74f27b896fn,
    0x80deb1fe3b1696b1n,
    0x9bdc06a725c71235n,
    0xc19bf174cf692694n,
    0xe49b69c19ef14ad2n,
    0xefbe4786384f25e3n,
    0x0fc19dc68b8cd5b5n,
    0x240ca1cc77ac9c65n,
    0x2de92c6f592b0275n,
    0x4a7484aa6ea6e483n,
    0x5cb0a9dcbd41fbd4n,
    0x76f988da831153b5n,
    0x983e5152ee66dfabn,
    0xa831c66d2db43210n,
    0xb00327c898fb213fn,
    0xbf597fc7beef0ee4n,
    0xc6e00bf33da88fc2n,
    0xd5a79147930aa725n,
    0x06ca6351e003826fn,
    0x142929670a0e6e70n,
    0x27b70a8546d22ffcn,
    0x2e1b21385c26c926n,
    0x4d2c6dfc5ac42aedn,
    0x53380d139d95b3dfn,
    0x650a73548baf63den,
    0x766a0abb3c77b2a8n,
    0x81c2c92e47edaee6n,
    0x92722c851482353bn,
    0xa2bfe8a14cf10364n,
    0xa81a664bbc423001n,
    0xc24b8b70d0f89791n,
    0xc76c51a30654be30n,
    0xd192e819d6ef5218n,
    0xd69906245565a910n,
    0xf40e35855771202an,
    0x106aa07032bbd1b8n,
    0x19a4c116b8d2d0c8n,
    0x1e376c085141ab53n,
    0x2748774cdf8eeb99n,
    0x34b0bcb5e19b48a8n,
    0x391c0cb3c5c95a63n,
    0x4ed8aa4ae3418acbn,
    0x5b9cca4f7763e373n,
    0x682e6ff3d6b2b8a3n,
    0x748f82ee5defb2fcn,
    0x78a5636f43172f60n,
    0x84c87814a1f0ab72n,
    0x8cc702081a6439ecn,
    0x90befffa23631e28n,
    0xa4506cebde82bde9n,
    0xbef9a3f7b2c67915n,
    0xc67178f2e372532bn,
    0xca273eceea26619cn,
    0xd186b8c721c0c207n,
    0xeada7dd6cde0eb1en,
    0xf57d4f7fee6ed178n,
    0x06f067aa72176fban,
    0x0a637dc5a2c898a6n,
    0x113f9804bef90daen,
    0x1b710b35131c471bn,
    0x28db77f523047d84n,
    0x32caab7b40c72493n,
    0x3c9ebe0a15c9bebcn,
    0x431d67c49c100d4cn,
    0x4cc5d4becb3e42b6n,
    0x597f299cfc657e2an,
    0x5fcb6fab3ad6faecn,
    0x6c44198c4a475817n
]);
}),
"[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha384.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SHA384",
    ()=>SHA384,
    "sha384",
    ()=>sha384
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512.js [middleware-edge] (ecmascript)");
;
function sha384(data) {
    const hash = new SHA384();
    hash.update(data);
    return hash.digest();
}
class SHA384 {
    blockSize = 128;
    size = 48;
    sha512 = new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SharedSHA512"](new BigUint64Array([
        0xcbbb9d5dc1059ed8n,
        0x629a292a367cd507n,
        0x9159015a3070dd17n,
        0x152fecd8f70e5939n,
        0x67332667ffc00b31n,
        0x8eb44a8768581511n,
        0xdb0c2e0d64f98fa7n,
        0x47b5481dbefa4fa4n
    ]));
    update(data) {
        this.sha512.update(data);
    }
    digest() {
        const result = new Uint8Array(48);
        this.sha512.putDigest(result);
        return result;
    }
}
}),
"[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512_224.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SHA512_224",
    ()=>SHA512_224,
    "sha512_224",
    ()=>sha512_224
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512.js [middleware-edge] (ecmascript)");
;
function sha512_224(data) {
    const hash = new SHA512_224();
    hash.update(data);
    return hash.digest();
}
class SHA512_224 {
    blockSize = 128;
    size = 28;
    sha512 = new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SharedSHA512"](new BigUint64Array([
        0x8c3d37c819544da2n,
        0x73e1996689dcd4d6n,
        0x1dfab7ae32ff9c82n,
        0x679dd514582f9fcfn,
        0x0f6d2b697bd44da8n,
        0x77e36f7304c48942n,
        0x3f9d85a86a1d36c8n,
        0x1112e6ad91d692a1n
    ]));
    update(data) {
        this.sha512.update(data);
    }
    digest() {
        // SharedSHA512.putDigest() expects byte array with a length of multiple of 8
        const result = new Uint8Array(32);
        this.sha512.putDigest(result);
        return result.slice(0, 28);
    }
}
}),
"[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512_256.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SHA512_256",
    ()=>SHA512_256,
    "sha512_256",
    ()=>sha512_256
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512.js [middleware-edge] (ecmascript)");
;
function sha512_256(data) {
    const hash = new SHA512_256();
    hash.update(data);
    return hash.digest();
}
class SHA512_256 {
    blockSize = 128;
    size = 28;
    sha512 = new __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["SharedSHA512"](new BigUint64Array([
        0x22312194fc2bf72cn,
        0x9f555fa3c84c64c2n,
        0x2393b86b6f53b151n,
        0x963877195940eabdn,
        0x96283ee2a88effe3n,
        0xbe5e1e2553863992n,
        0x2b0199fc2c85b8aan,
        0x0eb72ddc81c52ca2n
    ]));
    update(data) {
        this.sha512.update(data);
    }
    digest() {
        const result = new Uint8Array(32);
        this.sha512.putDigest(result);
        return result;
    }
}
}),
"[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha224$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha224.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha256$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha256.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha384$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha384.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512_224$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512_224.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$crypto$2f$dist$2f$sha2$2f$sha512_256$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/crypto/dist/sha2/sha512_256.js [middleware-edge] (ecmascript)");
;
;
;
;
;
;
}),
"[project]/betterauth-sso/node_modules/@oslojs/jwt/dist/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "JWSHeaderParameters",
    ()=>JWSHeaderParameters,
    "JWTClaims",
    ()=>JWTClaims,
    "createJWTSignatureMessage",
    ()=>createJWTSignatureMessage,
    "encodeJWT",
    ()=>encodeJWT,
    "joseAlgorithmES256",
    ()=>joseAlgorithmES256,
    "joseAlgorithmHS256",
    ()=>joseAlgorithmHS256,
    "joseAlgorithmRS256",
    ()=>joseAlgorithmRS256,
    "parseJWT",
    ()=>parseJWT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/index.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@oslojs/jwt/node_modules/@oslojs/encoding/dist/base64.js [middleware-edge] (ecmascript)");
;
function parseJWT(jwt) {
    const parts = jwt.split(".");
    if (parts.length !== 3) {
        throw new Error("Invalid JWT");
    }
    let jsonHeader;
    let jsonPayload;
    let signature;
    try {
        jsonHeader = new TextDecoder().decode((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["decodeBase64urlIgnorePadding"])(parts[0]));
        jsonPayload = new TextDecoder().decode((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["decodeBase64urlIgnorePadding"])(parts[1]));
        signature = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["decodeBase64urlIgnorePadding"])(parts[2]);
    } catch  {
        throw new Error("Invalid JWT: Invalid base64url encoding");
    }
    let header;
    let payload;
    try {
        header = JSON.parse(jsonHeader);
        payload = JSON.parse(jsonPayload);
    } catch  {
        throw new Error("Invalid JWT: Invalid JSON encoding");
    }
    if (typeof header !== "object" || header === null) {
        throw new Error("Invalid JWT: Invalid header");
    }
    if (typeof payload !== "object" || payload === null) {
        throw new Error("Invalid JWT: Invalid payload");
    }
    return [
        header,
        payload,
        signature
    ];
}
function encodeJWT(header, payload, signature) {
    const encodedHeader = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(new TextEncoder().encode(JSON.stringify(header)));
    const encodedPayload = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(new TextEncoder().encode(JSON.stringify(payload)));
    const encodedSignature = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(signature);
    const jwt = encodedHeader + "." + encodedPayload + "." + encodedSignature;
    return jwt;
}
function createJWTSignatureMessage(header, payload) {
    const encodedHeader = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(new TextEncoder().encode(JSON.stringify(header)));
    const encodedPayload = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["encodeBase64urlNoPadding"])(new TextEncoder().encode(JSON.stringify(payload)));
    const message = encodedHeader + "." + encodedPayload;
    return new TextEncoder().encode(message);
}
class JWTClaims {
    target;
    constructor(target){
        this.target = target;
    }
    hasIssuer() {
        return "iss" in this.target;
    }
    issuer() {
        if ("iss" in this.target && typeof this.target.iss === "string") {
            return this.target.iss;
        }
        throw new Error("Invalid or missing 'iss' claim");
    }
    hasSubject() {
        return "sub" in this.target;
    }
    subject() {
        if ("sub" in this.target && typeof this.target.sub === "string") {
            return this.target.sub;
        }
        throw new Error("Invalid or missing 'sub' claim");
    }
    hasAudiences() {
        return "aud" in this.target;
    }
    audiences() {
        if ("aud" in this.target && typeof this.target.aud === "string") {
            const audiences = [
                this.target.aud
            ];
            return audiences;
        }
        if ("aud" in this.target && Array.isArray(this.target.aud)) {
            for(const audience in this.target.aud){
                if (typeof audience !== "string") {
                    throw new Error("Invalid or missing 'aud' claim");
                }
            }
            return this.target.aud;
        }
        throw new Error("Invalid or missing 'aud' claim");
    }
    hasExpiration() {
        return "exp" in this.target;
    }
    expiration() {
        if ("exp" in this.target && typeof this.target.exp === "number" && this.target.exp >= 0 && Number.isInteger(this.target.exp)) {
            return new Date(this.target.exp * 1000);
        }
        throw new Error("Invalid or missing 'exp' claim");
    }
    verifyExpiration() {
        if ("exp" in this.target && typeof this.target.exp === "number" && this.target.exp >= 0 && Number.isInteger(this.target.exp)) {
            return Date.now() < this.target.exp * 1000;
        }
        throw new Error("Invalid or missing 'exp' claim");
    }
    hasNotBefore() {
        return "nbf" in this.target;
    }
    notBefore() {
        if ("nbf" in this.target && typeof this.target.nbf === "number" && this.target.nbf >= 0 && Number.isInteger(this.target.nbf)) {
            return new Date(this.target.nbf * 1000);
        }
        throw new Error("Invalid or missing 'nbf' claim");
    }
    verifyNotBefore() {
        if ("nbf" in this.target && typeof this.target.nbf === "number" && this.target.nbf >= 0 && Number.isInteger(this.target.nbf)) {
            return Date.now() >= this.target.nbf * 1000;
        }
        throw new Error("Invalid or missing 'nbf' claim");
    }
    hasIssuedAt() {
        return "iat" in this.target;
    }
    issuedAt() {
        if ("iat" in this.target && typeof this.target.iat === "number" && this.target.iat >= 0 && Number.isInteger(this.target.iat)) {
            return new Date(this.target.iat * 1000);
        }
        throw new Error("Invalid or missing 'iat' claim");
    }
    hasJWTId() {
        return "jti" in this.target;
    }
    jwtId() {
        if ("jti" in this.target && typeof this.target.jti === "string") {
            return this.target.jti;
        }
        throw new Error("Invalid or missing 'jti' claim");
    }
}
class JWSHeaderParameters {
    target;
    constructor(target){
        this.target = target;
    }
    hasAlgorithm() {
        return "alg" in this.target;
    }
    algorithm() {
        if ("alg" in this.target && typeof this.target.alg === "string") {
            return this.target.alg;
        }
        throw new Error("Invalid or missing 'alg' claim");
    }
    hasJWKSetURL() {
        return "jku" in this.target;
    }
    jwkSetURL() {
        if ("jku" in this.target && typeof this.target.jku === "string") {
            return this.target.jku;
        }
        throw new Error("Invalid or missing 'jku' claim");
    }
    hasJWK() {
        return "jwk" in this.target;
    }
    jwk() {
        if ("jwk" in this.target && typeof this.target.jwk === "string") {
            return this.target.jwk;
        }
        throw new Error("Invalid or missing 'jwk' claim");
    }
    hasKeyId() {
        return "kid" in this.target;
    }
    keyId() {
        if ("kid" in this.target && typeof this.target.kid === "string") {
            return this.target.kid;
        }
        throw new Error("Invalid or missing 'kid' claim");
    }
    hasX509URL() {
        return "x5u" in this.target;
    }
    x509URL() {
        if ("x5u" in this.target && typeof this.target.x5u === "string") {
            return this.target.x5u;
        }
        throw new Error("Invalid or missing 'x5u' claim");
    }
    hasX509CertificateChain() {
        return "x5c" in this.target;
    }
    x509CertificateChain() {
        if ("x5c" in this.target && Array.isArray(this.target.x5c)) {
            if (this.target.x5c.length === 0) {
                throw new Error("Invalid or missing 'x5c' claim");
            }
            const chain = [];
            for (const encoded of this.target.x5c){
                if (typeof encoded !== "string") {
                    throw new Error("Invalid or missing 'x5c' claim");
                }
                try {
                    chain.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["decodeBase64"])(encoded));
                } catch  {
                    throw new Error("Invalid or missing 'x5c' claim");
                }
            }
            return chain;
        }
        throw new Error("Invalid or missing 'x5c' claim");
    }
    hasX509CertificateSHA1Thumbprint() {
        return "x5t" in this.target;
    }
    x509CertificateSHA1Thumbprint() {
        if ("x5t" in this.target && typeof this.target.x5t === "string") {
            try {
                const thumbprint = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["decodeBase64urlIgnorePadding"])(this.target.x5t);
                return thumbprint;
            } catch  {
                throw new Error("Invalid or missing 'x5t' claim");
            }
        }
        throw new Error("Invalid or missing 'x5t' claim");
    }
    hasX509CertificateSHA256Thumbprint() {
        return "x5t#S256" in this.target;
    }
    x509CertificateSHA256Thumbprint() {
        if ("x5t#S256" in this.target && typeof this.target["x5t#S256"] === "string") {
            try {
                const thumbprint = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$oslojs$2f$jwt$2f$node_modules$2f40$oslojs$2f$encoding$2f$dist$2f$base64$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["decodeBase64urlIgnorePadding"])(this.target["x5t#S256"]);
                return thumbprint;
            } catch  {
                throw new Error("Invalid or missing 'x5t#S256' claim");
            }
        }
        throw new Error("Invalid or missing 'x5t#S256' claim");
    }
    hasType() {
        return "typ" in this.target;
    }
    type() {
        if ("typ" in this.target && typeof this.target.typ === "string") {
            return this.target.typ;
        }
        throw new Error("Invalid or missing 'typ' claim");
    }
    hasContentType() {
        return "cty" in this.target;
    }
    contentType() {
        if ("cty" in this.target && typeof this.target.cty === "string") {
            return this.target.cty;
        }
        throw new Error("Invalid or missing 'cty' claim");
    }
    hasCritical() {
        return "crit" in this.target;
    }
    critical() {
        if ("crit" in this.target && Array.isArray(this.target.crit)) {
            if (this.target.crit.length === 0) {
                throw new Error("Invalid or missing 'crit' claim");
            }
            for(const audience in this.target.crit){
                if (typeof audience !== "string") {
                    throw new Error("Invalid or missing 'crit' claim");
                }
            }
            return this.target.crit;
        }
        throw new Error("Invalid or missing 'crit' claim");
    }
}
const joseAlgorithmHS256 = "HS256";
const joseAlgorithmES256 = "ES256";
const joseAlgorithmRS256 = "RS256";
}),
"[project]/betterauth-sso/node_modules/@better-fetch/fetch/dist/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BetterFetchError",
    ()=>BetterFetchError,
    "ValidationError",
    ()=>ValidationError,
    "applySchemaPlugin",
    ()=>applySchemaPlugin,
    "betterFetch",
    ()=>betterFetch,
    "bodyParser",
    ()=>bodyParser,
    "createFetch",
    ()=>createFetch,
    "createRetryStrategy",
    ()=>createRetryStrategy,
    "createSchema",
    ()=>createSchema,
    "detectContentType",
    ()=>detectContentType,
    "detectResponseType",
    ()=>detectResponseType,
    "getBody",
    ()=>getBody,
    "getFetch",
    ()=>getFetch,
    "getHeaders",
    ()=>getHeaders,
    "getMethod",
    ()=>getMethod,
    "getTimeout",
    ()=>getTimeout,
    "getURL",
    ()=>getURL,
    "initializePlugins",
    ()=>initializePlugins,
    "isFunction",
    ()=>isFunction,
    "isJSONParsable",
    ()=>isJSONParsable,
    "isJSONSerializable",
    ()=>isJSONSerializable,
    "isPayloadMethod",
    ()=>isPayloadMethod,
    "isRouteMethod",
    ()=>isRouteMethod,
    "jsonParse",
    ()=>jsonParse,
    "methods",
    ()=>methods,
    "parseStandardSchema",
    ()=>parseStandardSchema
]);
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value)=>key in obj ? __defProp(obj, key, {
        enumerable: true,
        configurable: true,
        writable: true,
        value
    }) : obj[key] = value;
var __spreadValues = (a, b)=>{
    for(var prop in b || (b = {}))if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols) for (var prop of __getOwnPropSymbols(b)){
        if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
    }
    return a;
};
var __spreadProps = (a, b)=>__defProps(a, __getOwnPropDescs(b));
// src/error.ts
var BetterFetchError = class extends Error {
    constructor(status, statusText, error){
        super(statusText || status.toString(), {
            cause: error
        });
        this.status = status;
        this.statusText = statusText;
        this.error = error;
        Error.captureStackTrace(this, this.constructor);
    }
};
// src/plugins.ts
var initializePlugins = async (url, options)=>{
    var _a, _b, _c, _d, _e, _f;
    let opts = options || {};
    const hooks = {
        onRequest: [
            options == null ? void 0 : options.onRequest
        ],
        onResponse: [
            options == null ? void 0 : options.onResponse
        ],
        onSuccess: [
            options == null ? void 0 : options.onSuccess
        ],
        onError: [
            options == null ? void 0 : options.onError
        ],
        onRetry: [
            options == null ? void 0 : options.onRetry
        ]
    };
    if (!options || !(options == null ? void 0 : options.plugins)) {
        return {
            url,
            options: opts,
            hooks
        };
    }
    for (const plugin of (options == null ? void 0 : options.plugins) || []){
        if (plugin.init) {
            const pluginRes = await ((_a = plugin.init) == null ? void 0 : _a.call(plugin, url.toString(), options));
            opts = pluginRes.options || opts;
            url = pluginRes.url;
        }
        hooks.onRequest.push((_b = plugin.hooks) == null ? void 0 : _b.onRequest);
        hooks.onResponse.push((_c = plugin.hooks) == null ? void 0 : _c.onResponse);
        hooks.onSuccess.push((_d = plugin.hooks) == null ? void 0 : _d.onSuccess);
        hooks.onError.push((_e = plugin.hooks) == null ? void 0 : _e.onError);
        hooks.onRetry.push((_f = plugin.hooks) == null ? void 0 : _f.onRetry);
    }
    return {
        url,
        options: opts,
        hooks
    };
};
// src/retry.ts
var LinearRetryStrategy = class {
    constructor(options){
        this.options = options;
    }
    shouldAttemptRetry(attempt, response) {
        if (this.options.shouldRetry) {
            return Promise.resolve(attempt < this.options.attempts && this.options.shouldRetry(response));
        }
        return Promise.resolve(attempt < this.options.attempts);
    }
    getDelay() {
        return this.options.delay;
    }
};
var ExponentialRetryStrategy = class {
    constructor(options){
        this.options = options;
    }
    shouldAttemptRetry(attempt, response) {
        if (this.options.shouldRetry) {
            return Promise.resolve(attempt < this.options.attempts && this.options.shouldRetry(response));
        }
        return Promise.resolve(attempt < this.options.attempts);
    }
    getDelay(attempt) {
        const delay = Math.min(this.options.maxDelay, this.options.baseDelay * 2 ** attempt);
        return delay;
    }
};
function createRetryStrategy(options) {
    if (typeof options === "number") {
        return new LinearRetryStrategy({
            type: "linear",
            attempts: options,
            delay: 1e3
        });
    }
    switch(options.type){
        case "linear":
            return new LinearRetryStrategy(options);
        case "exponential":
            return new ExponentialRetryStrategy(options);
        default:
            throw new Error("Invalid retry strategy");
    }
}
// src/auth.ts
var getAuthHeader = async (options)=>{
    const headers = {};
    const getValue = async (value)=>typeof value === "function" ? await value() : value;
    if (options == null ? void 0 : options.auth) {
        if (options.auth.type === "Bearer") {
            const token = await getValue(options.auth.token);
            if (!token) {
                return headers;
            }
            headers["authorization"] = `Bearer ${token}`;
        } else if (options.auth.type === "Basic") {
            const [username, password] = await Promise.all([
                getValue(options.auth.username),
                getValue(options.auth.password)
            ]);
            if (!username || !password) {
                return headers;
            }
            headers["authorization"] = `Basic ${btoa(`${username}:${password}`)}`;
        } else if (options.auth.type === "Custom") {
            const [prefix, value] = await Promise.all([
                getValue(options.auth.prefix),
                getValue(options.auth.value)
            ]);
            if (!value) {
                return headers;
            }
            headers["authorization"] = `${prefix != null ? prefix : ""} ${value}`;
        }
    }
    return headers;
};
// src/utils.ts
var JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;
function detectResponseType(request) {
    const _contentType = request.headers.get("content-type");
    const textTypes = /* @__PURE__ */ new Set([
        "image/svg",
        "application/xml",
        "application/xhtml",
        "application/html"
    ]);
    if (!_contentType) {
        return "json";
    }
    const contentType = _contentType.split(";").shift() || "";
    if (JSON_RE.test(contentType)) {
        return "json";
    }
    if (textTypes.has(contentType) || contentType.startsWith("text/")) {
        return "text";
    }
    return "blob";
}
function isJSONParsable(value) {
    try {
        JSON.parse(value);
        return true;
    } catch (error) {
        return false;
    }
}
function isJSONSerializable(value) {
    if (value === void 0) {
        return false;
    }
    const t = typeof value;
    if (t === "string" || t === "number" || t === "boolean" || t === null) {
        return true;
    }
    if (t !== "object") {
        return false;
    }
    if (Array.isArray(value)) {
        return true;
    }
    if (value.buffer) {
        return false;
    }
    return value.constructor && value.constructor.name === "Object" || typeof value.toJSON === "function";
}
function jsonParse(text) {
    try {
        return JSON.parse(text);
    } catch (error) {
        return text;
    }
}
function isFunction(value) {
    return typeof value === "function";
}
function getFetch(options) {
    if (options == null ? void 0 : options.customFetchImpl) {
        return options.customFetchImpl;
    }
    if (typeof globalThis !== "undefined" && isFunction(globalThis.fetch)) {
        return globalThis.fetch;
    }
    if (("TURBOPACK compile-time value", "undefined") !== "undefined" && isFunction(window.fetch)) //TURBOPACK unreachable
    ;
    throw new Error("No fetch implementation found");
}
function isPayloadMethod(method) {
    if (!method) {
        return false;
    }
    const payloadMethod = [
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
    ];
    return payloadMethod.includes(method.toUpperCase());
}
function isRouteMethod(method) {
    const routeMethod = [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE"
    ];
    if (!method) {
        return false;
    }
    return routeMethod.includes(method.toUpperCase());
}
async function getHeaders(opts) {
    const headers = new Headers(opts == null ? void 0 : opts.headers);
    const authHeader = await getAuthHeader(opts);
    for (const [key, value] of Object.entries(authHeader || {})){
        headers.set(key, value);
    }
    if (!headers.has("content-type")) {
        const t = detectContentType(opts == null ? void 0 : opts.body);
        if (t) {
            headers.set("content-type", t);
        }
    }
    return headers;
}
function getURL(url, options) {
    if (url.startsWith("@")) {
        const m = url.toString().split("@")[1].split("/")[0];
        if (methods.includes(m)) {
            url = url.replace(`@${m}/`, "/");
        }
    }
    let _url;
    try {
        if (url.startsWith("http")) {
            _url = url;
        } else {
            let baseURL = options == null ? void 0 : options.baseURL;
            if (baseURL && !(baseURL == null ? void 0 : baseURL.endsWith("/"))) {
                baseURL = baseURL + "/";
            }
            if (url.startsWith("/")) {
                _url = new URL(url.substring(1), baseURL);
            } else {
                _url = new URL(url, options == null ? void 0 : options.baseURL);
            }
        }
    } catch (e) {
        if (e instanceof TypeError) {
            if (!(options == null ? void 0 : options.baseURL)) {
                throw TypeError(`Invalid URL ${url}. Are you passing in a relative url but not setting the baseURL?`);
            }
            throw TypeError(`Invalid URL ${url}. Please validate that you are passing the correct input.`);
        }
        throw e;
    }
    if (options == null ? void 0 : options.params) {
        if (Array.isArray(options == null ? void 0 : options.params)) {
            const params = (options == null ? void 0 : options.params) ? Array.isArray(options.params) ? `/${options.params.join("/")}` : `/${Object.values(options.params).join("/")}` : "";
            _url = _url.toString().split("/:")[0];
            _url = `${_url.toString()}${params}`;
        } else {
            for (const [key, value] of Object.entries(options == null ? void 0 : options.params)){
                _url = _url.toString().replace(`:${key}`, String(value));
            }
        }
    }
    const __url = new URL(_url);
    const queryParams = options == null ? void 0 : options.query;
    if (queryParams) {
        for (const [key, value] of Object.entries(queryParams)){
            __url.searchParams.append(key, String(value));
        }
    }
    return __url;
}
function detectContentType(body) {
    if (isJSONSerializable(body)) {
        return "application/json";
    }
    return null;
}
function getBody(options) {
    if (!(options == null ? void 0 : options.body)) {
        return null;
    }
    const headers = new Headers(options == null ? void 0 : options.headers);
    if (isJSONSerializable(options.body) && !headers.has("content-type")) {
        for (const [key, value] of Object.entries(options == null ? void 0 : options.body)){
            if (value instanceof Date) {
                options.body[key] = value.toISOString();
            }
        }
        return JSON.stringify(options.body);
    }
    if (headers.has("content-type") && headers.get("content-type") === "application/x-www-form-urlencoded") {
        if (isJSONSerializable(options.body)) {
            return new URLSearchParams(options.body).toString();
        }
        return options.body;
    }
    return options.body;
}
function getMethod(url, options) {
    var _a;
    if (options == null ? void 0 : options.method) {
        return options.method.toUpperCase();
    }
    if (url.startsWith("@")) {
        const pMethod = (_a = url.split("@")[1]) == null ? void 0 : _a.split("/")[0];
        if (!methods.includes(pMethod)) {
            return (options == null ? void 0 : options.body) ? "POST" : "GET";
        }
        return pMethod.toUpperCase();
    }
    return (options == null ? void 0 : options.body) ? "POST" : "GET";
}
function getTimeout(options, controller) {
    let abortTimeout;
    if (!(options == null ? void 0 : options.signal) && (options == null ? void 0 : options.timeout)) {
        abortTimeout = setTimeout(()=>controller == null ? void 0 : controller.abort(), options == null ? void 0 : options.timeout);
    }
    return {
        abortTimeout,
        clearTimeout: ()=>{
            if (abortTimeout) {
                clearTimeout(abortTimeout);
            }
        }
    };
}
function bodyParser(data, responseType) {
    if (responseType === "json") {
        return JSON.parse(data);
    }
    return data;
}
var ValidationError = class _ValidationError extends Error {
    constructor(issues, message){
        super(message || JSON.stringify(issues, null, 2));
        this.issues = issues;
        Object.setPrototypeOf(this, _ValidationError.prototype);
    }
};
async function parseStandardSchema(schema, input) {
    const result = await schema["~standard"].validate(input);
    if (result.issues) {
        throw new ValidationError(result.issues);
    }
    return result.value;
}
// src/create-fetch/schema.ts
var methods = [
    "get",
    "post",
    "put",
    "patch",
    "delete"
];
var createSchema = (schema, config)=>{
    return {
        schema,
        config
    };
};
// src/create-fetch/index.ts
var applySchemaPlugin = (config)=>({
        id: "apply-schema",
        name: "Apply Schema",
        version: "1.0.0",
        async init (url, options) {
            var _a, _b, _c, _d;
            const schema = ((_b = (_a = config.plugins) == null ? void 0 : _a.find((plugin)=>{
                var _a2;
                return ((_a2 = plugin.schema) == null ? void 0 : _a2.config) ? url.startsWith(plugin.schema.config.baseURL || "") || url.startsWith(plugin.schema.config.prefix || "") : false;
            })) == null ? void 0 : _b.schema) || config.schema;
            if (schema) {
                let urlKey = url;
                if ((_c = schema.config) == null ? void 0 : _c.prefix) {
                    if (urlKey.startsWith(schema.config.prefix)) {
                        urlKey = urlKey.replace(schema.config.prefix, "");
                        if (schema.config.baseURL) {
                            url = url.replace(schema.config.prefix, schema.config.baseURL);
                        }
                    }
                }
                if ((_d = schema.config) == null ? void 0 : _d.baseURL) {
                    if (urlKey.startsWith(schema.config.baseURL)) {
                        urlKey = urlKey.replace(schema.config.baseURL, "");
                    }
                }
                const keySchema = schema.schema[urlKey];
                if (keySchema) {
                    let opts = __spreadProps(__spreadValues({}, options), {
                        method: keySchema.method,
                        output: keySchema.output
                    });
                    if (!(options == null ? void 0 : options.disableValidation)) {
                        opts = __spreadProps(__spreadValues({}, opts), {
                            body: keySchema.input ? await parseStandardSchema(keySchema.input, options == null ? void 0 : options.body) : options == null ? void 0 : options.body,
                            params: keySchema.params ? await parseStandardSchema(keySchema.params, options == null ? void 0 : options.params) : options == null ? void 0 : options.params,
                            query: keySchema.query ? await parseStandardSchema(keySchema.query, options == null ? void 0 : options.query) : options == null ? void 0 : options.query
                        });
                    }
                    return {
                        url,
                        options: opts
                    };
                }
            }
            return {
                url,
                options
            };
        }
    });
var createFetch = (config)=>{
    async function $fetch(url, options) {
        const opts = __spreadProps(__spreadValues(__spreadValues({}, config), options), {
            plugins: [
                ...(config == null ? void 0 : config.plugins) || [],
                applySchemaPlugin(config || {}),
                ...(options == null ? void 0 : options.plugins) || []
            ]
        });
        if (config == null ? void 0 : config.catchAllError) {
            try {
                return await betterFetch(url, opts);
            } catch (error) {
                return {
                    data: null,
                    error: {
                        status: 500,
                        statusText: "Fetch Error",
                        message: "Fetch related error. Captured by catchAllError option. See error property for more details.",
                        error
                    }
                };
            }
        }
        return await betterFetch(url, opts);
    }
    return $fetch;
};
// src/url.ts
function getURL2(url, option) {
    const { baseURL, params, query } = option || {
        query: {},
        params: {},
        baseURL: ""
    };
    let basePath = url.startsWith("http") ? url.split("/").slice(0, 3).join("/") : baseURL || "";
    if (url.startsWith("@")) {
        const m = url.toString().split("@")[1].split("/")[0];
        if (methods.includes(m)) {
            url = url.replace(`@${m}/`, "/");
        }
    }
    if (!basePath.endsWith("/")) basePath += "/";
    let [path, urlQuery] = url.replace(basePath, "").split("?");
    const queryParams = new URLSearchParams(urlQuery);
    for (const [key, value] of Object.entries(query || {})){
        if (value == null) continue;
        let serializedValue;
        if (typeof value === "string") {
            serializedValue = value;
        } else if (Array.isArray(value)) {
            for (const val of value){
                queryParams.append(key, val);
            }
            continue;
        } else {
            serializedValue = JSON.stringify(value);
        }
        queryParams.set(key, serializedValue);
    }
    if (params) {
        if (Array.isArray(params)) {
            const paramPaths = path.split("/").filter((p)=>p.startsWith(":"));
            for (const [index, key] of paramPaths.entries()){
                const value = params[index];
                path = path.replace(key, value);
            }
        } else {
            for (const [key, value] of Object.entries(params)){
                path = path.replace(`:${key}`, String(value));
            }
        }
    }
    path = path.split("/").map(encodeURIComponent).join("/");
    if (path.startsWith("/")) path = path.slice(1);
    let queryParamString = queryParams.toString();
    queryParamString = queryParamString.length > 0 ? `?${queryParamString}`.replace(/\+/g, "%20") : "";
    if (!basePath.startsWith("http")) {
        return `${basePath}${path}${queryParamString}`;
    }
    const _url = new URL(`${path}${queryParamString}`, basePath);
    return _url;
}
// src/fetch.ts
var betterFetch = async (url, options)=>{
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const { hooks, url: __url, options: opts } = await initializePlugins(url, options);
    const fetch = getFetch(opts);
    const controller = new AbortController();
    const signal = (_a = opts.signal) != null ? _a : controller.signal;
    const _url = getURL2(__url, opts);
    const body = getBody(opts);
    const headers = await getHeaders(opts);
    const method = getMethod(__url, opts);
    let context = __spreadProps(__spreadValues({}, opts), {
        url: _url,
        headers,
        body,
        method,
        signal
    });
    for (const onRequest of hooks.onRequest){
        if (onRequest) {
            const res = await onRequest(context);
            if (typeof res === "object" && res !== null) {
                context = res;
            }
        }
    }
    if ("pipeTo" in context && typeof context.pipeTo === "function" || typeof ((_b = options == null ? void 0 : options.body) == null ? void 0 : _b.pipe) === "function") {
        if (!("duplex" in context)) {
            context.duplex = "half";
        }
    }
    const { clearTimeout: clearTimeout2 } = getTimeout(opts, controller);
    let response = await fetch(context.url, context);
    clearTimeout2();
    const responseContext = {
        response,
        request: context
    };
    for (const onResponse of hooks.onResponse){
        if (onResponse) {
            const r = await onResponse(__spreadProps(__spreadValues({}, responseContext), {
                response: ((_c = options == null ? void 0 : options.hookOptions) == null ? void 0 : _c.cloneResponse) ? response.clone() : response
            }));
            if (r instanceof Response) {
                response = r;
            } else if (typeof r === "object" && r !== null) {
                response = r.response;
            }
        }
    }
    if (response.ok) {
        const hasBody = context.method !== "HEAD";
        if (!hasBody) {
            return {
                data: "",
                error: null
            };
        }
        const responseType = detectResponseType(response);
        const successContext = {
            data: null,
            response,
            request: context
        };
        if (responseType === "json" || responseType === "text") {
            const text = await response.text();
            const parser2 = (_d = context.jsonParser) != null ? _d : jsonParse;
            successContext.data = await parser2(text);
        } else {
            successContext.data = await response[responseType]();
        }
        if (context == null ? void 0 : context.output) {
            if (context.output && !context.disableValidation) {
                successContext.data = await parseStandardSchema(context.output, successContext.data);
            }
        }
        for (const onSuccess of hooks.onSuccess){
            if (onSuccess) {
                await onSuccess(__spreadProps(__spreadValues({}, successContext), {
                    response: ((_e = options == null ? void 0 : options.hookOptions) == null ? void 0 : _e.cloneResponse) ? response.clone() : response
                }));
            }
        }
        if (options == null ? void 0 : options.throw) {
            return successContext.data;
        }
        return {
            data: successContext.data,
            error: null
        };
    }
    const parser = (_f = options == null ? void 0 : options.jsonParser) != null ? _f : jsonParse;
    const responseText = await response.text();
    const isJSONResponse = isJSONParsable(responseText);
    const errorObject = isJSONResponse ? await parser(responseText) : null;
    const errorContext = {
        response,
        responseText,
        request: context,
        error: __spreadProps(__spreadValues({}, errorObject), {
            status: response.status,
            statusText: response.statusText
        })
    };
    for (const onError of hooks.onError){
        if (onError) {
            await onError(__spreadProps(__spreadValues({}, errorContext), {
                response: ((_g = options == null ? void 0 : options.hookOptions) == null ? void 0 : _g.cloneResponse) ? response.clone() : response
            }));
        }
    }
    if (options == null ? void 0 : options.retry) {
        const retryStrategy = createRetryStrategy(options.retry);
        const _retryAttempt = (_h = options.retryAttempt) != null ? _h : 0;
        if (await retryStrategy.shouldAttemptRetry(_retryAttempt, response)) {
            for (const onRetry of hooks.onRetry){
                if (onRetry) {
                    await onRetry(responseContext);
                }
            }
            const delay = retryStrategy.getDelay(_retryAttempt);
            await new Promise((resolve)=>setTimeout(resolve, delay));
            return await betterFetch(url, __spreadProps(__spreadValues({}, options), {
                retryAttempt: _retryAttempt + 1
            }));
        }
    }
    if (options == null ? void 0 : options.throw) {
        throw new BetterFetchError(response.status, response.statusText, isJSONResponse ? errorObject : responseText);
    }
    return {
        data: null,
        error: __spreadProps(__spreadValues({}, errorObject), {
            status: response.status,
            statusText: response.statusText
        })
    };
};
;
 //# sourceMappingURL=index.js.map
}),
"[project]/betterauth-sso/node_modules/consola/dist/core.mjs [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Consola",
    ()=>Consola,
    "LogLevels",
    ()=>LogLevels,
    "LogTypes",
    ()=>LogTypes,
    "createConsola",
    ()=>createConsola
]);
const LogLevels = {
    silent: Number.NEGATIVE_INFINITY,
    fatal: 0,
    error: 0,
    warn: 1,
    log: 2,
    info: 3,
    success: 3,
    fail: 3,
    ready: 3,
    start: 3,
    box: 3,
    debug: 4,
    trace: 5,
    verbose: Number.POSITIVE_INFINITY
};
const LogTypes = {
    // Silent
    silent: {
        level: -1
    },
    // Level 0
    fatal: {
        level: LogLevels.fatal
    },
    error: {
        level: LogLevels.error
    },
    // Level 1
    warn: {
        level: LogLevels.warn
    },
    // Level 2
    log: {
        level: LogLevels.log
    },
    // Level 3
    info: {
        level: LogLevels.info
    },
    success: {
        level: LogLevels.success
    },
    fail: {
        level: LogLevels.fail
    },
    ready: {
        level: LogLevels.info
    },
    start: {
        level: LogLevels.info
    },
    box: {
        level: LogLevels.info
    },
    // Level 4
    debug: {
        level: LogLevels.debug
    },
    // Level 5
    trace: {
        level: LogLevels.trace
    },
    // Verbose
    verbose: {
        level: LogLevels.verbose
    }
};
function isPlainObject$1(value) {
    if (value === null || typeof value !== "object") {
        return false;
    }
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
        return false;
    }
    if (Symbol.iterator in value) {
        return false;
    }
    if (Symbol.toStringTag in value) {
        return Object.prototype.toString.call(value) === "[object Module]";
    }
    return true;
}
function _defu(baseObject, defaults, namespace = ".", merger) {
    if (!isPlainObject$1(defaults)) {
        return _defu(baseObject, {}, namespace, merger);
    }
    const object = Object.assign({}, defaults);
    for(const key in baseObject){
        if (key === "__proto__" || key === "constructor") {
            continue;
        }
        const value = baseObject[key];
        if (value === null || value === void 0) {
            continue;
        }
        if (merger && merger(object, key, value, namespace)) {
            continue;
        }
        if (Array.isArray(value) && Array.isArray(object[key])) {
            object[key] = [
                ...value,
                ...object[key]
            ];
        } else if (isPlainObject$1(value) && isPlainObject$1(object[key])) {
            object[key] = _defu(value, object[key], (namespace ? `${namespace}.` : "") + key.toString(), merger);
        } else {
            object[key] = value;
        }
    }
    return object;
}
function createDefu(merger) {
    return (...arguments_)=>// eslint-disable-next-line unicorn/no-array-reduce
        arguments_.reduce((p, c)=>_defu(p, c, "", merger), {});
}
const defu = createDefu();
function isPlainObject(obj) {
    return Object.prototype.toString.call(obj) === "[object Object]";
}
function isLogObj(arg) {
    if (!isPlainObject(arg)) {
        return false;
    }
    if (!arg.message && !arg.args) {
        return false;
    }
    if (arg.stack) {
        return false;
    }
    return true;
}
let paused = false;
const queue = [];
class Consola {
    options;
    _lastLog;
    _mockFn;
    /**
   * Creates an instance of Consola with specified options or defaults.
   *
   * @param {Partial<ConsolaOptions>} [options={}] - Configuration options for the Consola instance.
   */ constructor(options = {}){
        const types = options.types || LogTypes;
        this.options = defu({
            ...options,
            defaults: {
                ...options.defaults
            },
            level: _normalizeLogLevel(options.level, types),
            reporters: [
                ...options.reporters || []
            ]
        }, {
            types: LogTypes,
            throttle: 1e3,
            throttleMin: 5,
            formatOptions: {
                date: true,
                colors: false,
                compact: true
            }
        });
        for(const type in types){
            const defaults = {
                type,
                ...this.options.defaults,
                ...types[type]
            };
            this[type] = this._wrapLogFn(defaults);
            this[type].raw = this._wrapLogFn(defaults, true);
        }
        if (this.options.mockFn) {
            this.mockTypes();
        }
        this._lastLog = {};
    }
    /**
   * Gets the current log level of the Consola instance.
   *
   * @returns {number} The current log level.
   */ get level() {
        return this.options.level;
    }
    /**
   * Sets the minimum log level that will be output by the instance.
   *
   * @param {number} level - The new log level to set.
   */ set level(level) {
        this.options.level = _normalizeLogLevel(level, this.options.types, this.options.level);
    }
    /**
   * Displays a prompt to the user and returns the response.
   * Throw an error if `prompt` is not supported by the current configuration.
   *
   * @template T
   * @param {string} message - The message to display in the prompt.
   * @param {T} [opts] - Optional options for the prompt. See {@link PromptOptions}.
   * @returns {promise<T>} A promise that infer with the prompt options. See {@link PromptOptions}.
   */ prompt(message, opts) {
        if (!this.options.prompt) {
            throw new Error("prompt is not supported!");
        }
        return this.options.prompt(message, opts);
    }
    /**
   * Creates a new instance of Consola, inheriting options from the current instance, with possible overrides.
   *
   * @param {Partial<ConsolaOptions>} options - Optional overrides for the new instance. See {@link ConsolaOptions}.
   * @returns {ConsolaInstance} A new Consola instance. See {@link ConsolaInstance}.
   */ create(options) {
        const instance = new Consola({
            ...this.options,
            ...options
        });
        if (this._mockFn) {
            instance.mockTypes(this._mockFn);
        }
        return instance;
    }
    /**
   * Creates a new Consola instance with the specified default log object properties.
   *
   * @param {InputLogObject} defaults - Default properties to include in any log from the new instance. See {@link InputLogObject}.
   * @returns {ConsolaInstance} A new Consola instance. See {@link ConsolaInstance}.
   */ withDefaults(defaults) {
        return this.create({
            ...this.options,
            defaults: {
                ...this.options.defaults,
                ...defaults
            }
        });
    }
    /**
   * Creates a new Consola instance with a specified tag, which will be included in every log.
   *
   * @param {string} tag - The tag to include in each log of the new instance.
   * @returns {ConsolaInstance} A new Consola instance. See {@link ConsolaInstance}.
   */ withTag(tag) {
        return this.withDefaults({
            tag: this.options.defaults.tag ? this.options.defaults.tag + ":" + tag : tag
        });
    }
    /**
   * Adds a custom reporter to the Consola instance.
   * Reporters will be called for each log message, depending on their implementation and log level.
   *
   * @param {ConsolaReporter} reporter - The reporter to add. See {@link ConsolaReporter}.
   * @returns {Consola} The current Consola instance.
   */ addReporter(reporter) {
        this.options.reporters.push(reporter);
        return this;
    }
    /**
   * Removes a custom reporter from the Consola instance.
   * If no reporter is specified, all reporters will be removed.
   *
   * @param {ConsolaReporter} reporter - The reporter to remove. See {@link ConsolaReporter}.
   * @returns {Consola} The current Consola instance.
   */ removeReporter(reporter) {
        if (reporter) {
            const i = this.options.reporters.indexOf(reporter);
            if (i !== -1) {
                return this.options.reporters.splice(i, 1);
            }
        } else {
            this.options.reporters.splice(0);
        }
        return this;
    }
    /**
   * Replaces all reporters of the Consola instance with the specified array of reporters.
   *
   * @param {ConsolaReporter[]} reporters - The new reporters to set. See {@link ConsolaReporter}.
   * @returns {Consola} The current Consola instance.
   */ setReporters(reporters) {
        this.options.reporters = Array.isArray(reporters) ? reporters : [
            reporters
        ];
        return this;
    }
    wrapAll() {
        this.wrapConsole();
        this.wrapStd();
    }
    restoreAll() {
        this.restoreConsole();
        this.restoreStd();
    }
    /**
   * Overrides console methods with Consola logging methods for consistent logging.
   */ wrapConsole() {
        for(const type in this.options.types){
            if (!console["__" + type]) {
                console["__" + type] = console[type];
            }
            console[type] = this[type].raw;
        }
    }
    /**
   * Restores the original console methods, removing Consola overrides.
   */ restoreConsole() {
        for(const type in this.options.types){
            if (console["__" + type]) {
                console[type] = console["__" + type];
                delete console["__" + type];
            }
        }
    }
    /**
   * Overrides standard output and error streams to redirect them through Consola.
   */ wrapStd() {
        this._wrapStream(this.options.stdout, "log");
        this._wrapStream(this.options.stderr, "log");
    }
    _wrapStream(stream, type) {
        if (!stream) {
            return;
        }
        if (!stream.__write) {
            stream.__write = stream.write;
        }
        stream.write = (data)=>{
            this[type].raw(String(data).trim());
        };
    }
    /**
   * Restores the original standard output and error streams, removing the Consola redirection.
   */ restoreStd() {
        this._restoreStream(this.options.stdout);
        this._restoreStream(this.options.stderr);
    }
    _restoreStream(stream) {
        if (!stream) {
            return;
        }
        if (stream.__write) {
            stream.write = stream.__write;
            delete stream.__write;
        }
    }
    /**
   * Pauses logging, queues incoming logs until resumed.
   */ pauseLogs() {
        paused = true;
    }
    /**
   * Resumes logging, processing any queued logs.
   */ resumeLogs() {
        paused = false;
        const _queue = queue.splice(0);
        for (const item of _queue){
            item[0]._logFn(item[1], item[2]);
        }
    }
    /**
   * Replaces logging methods with mocks if a mock function is provided.
   *
   * @param {ConsolaOptions["mockFn"]} mockFn - The function to use for mocking logging methods. See {@link ConsolaOptions["mockFn"]}.
   */ mockTypes(mockFn) {
        const _mockFn = mockFn || this.options.mockFn;
        this._mockFn = _mockFn;
        if (typeof _mockFn !== "function") {
            return;
        }
        for(const type in this.options.types){
            this[type] = _mockFn(type, this.options.types[type]) || this[type];
            this[type].raw = this[type];
        }
    }
    _wrapLogFn(defaults, isRaw) {
        return (...args)=>{
            if (paused) {
                queue.push([
                    this,
                    defaults,
                    args,
                    isRaw
                ]);
                return;
            }
            return this._logFn(defaults, args, isRaw);
        };
    }
    _logFn(defaults, args, isRaw) {
        if ((defaults.level || 0) > this.level) {
            return false;
        }
        const logObj = {
            date: /* @__PURE__ */ new Date(),
            args: [],
            ...defaults,
            level: _normalizeLogLevel(defaults.level, this.options.types)
        };
        if (!isRaw && args.length === 1 && isLogObj(args[0])) {
            Object.assign(logObj, args[0]);
        } else {
            logObj.args = [
                ...args
            ];
        }
        if (logObj.message) {
            logObj.args.unshift(logObj.message);
            delete logObj.message;
        }
        if (logObj.additional) {
            if (!Array.isArray(logObj.additional)) {
                logObj.additional = logObj.additional.split("\n");
            }
            logObj.args.push("\n" + logObj.additional.join("\n"));
            delete logObj.additional;
        }
        logObj.type = typeof logObj.type === "string" ? logObj.type.toLowerCase() : "log";
        logObj.tag = typeof logObj.tag === "string" ? logObj.tag : "";
        const resolveLog = (newLog = false)=>{
            const repeated = (this._lastLog.count || 0) - this.options.throttleMin;
            if (this._lastLog.object && repeated > 0) {
                const args2 = [
                    ...this._lastLog.object.args
                ];
                if (repeated > 1) {
                    args2.push(`(repeated ${repeated} times)`);
                }
                this._log({
                    ...this._lastLog.object,
                    args: args2
                });
                this._lastLog.count = 1;
            }
            if (newLog) {
                this._lastLog.object = logObj;
                this._log(logObj);
            }
        };
        clearTimeout(this._lastLog.timeout);
        const diffTime = this._lastLog.time && logObj.date ? logObj.date.getTime() - this._lastLog.time.getTime() : 0;
        this._lastLog.time = logObj.date;
        if (diffTime < this.options.throttle) {
            try {
                const serializedLog = JSON.stringify([
                    logObj.type,
                    logObj.tag,
                    logObj.args
                ]);
                const isSameLog = this._lastLog.serialized === serializedLog;
                this._lastLog.serialized = serializedLog;
                if (isSameLog) {
                    this._lastLog.count = (this._lastLog.count || 0) + 1;
                    if (this._lastLog.count > this.options.throttleMin) {
                        this._lastLog.timeout = setTimeout(resolveLog, this.options.throttle);
                        return;
                    }
                }
            } catch  {}
        }
        resolveLog(true);
    }
    _log(logObj) {
        for (const reporter of this.options.reporters){
            reporter.log(logObj, {
                options: this.options
            });
        }
    }
}
function _normalizeLogLevel(input, types = {}, defaultLevel = 3) {
    if (input === void 0) {
        return defaultLevel;
    }
    if (typeof input === "number") {
        return input;
    }
    if (types[input] && types[input].level !== void 0) {
        return types[input].level;
    }
    return defaultLevel;
}
Consola.prototype.add = Consola.prototype.addReporter;
Consola.prototype.remove = Consola.prototype.removeReporter;
Consola.prototype.clear = Consola.prototype.removeReporter;
Consola.prototype.withScope = Consola.prototype.withTag;
Consola.prototype.mock = Consola.prototype.mockTypes;
Consola.prototype.pause = Consola.prototype.pauseLogs;
Consola.prototype.resume = Consola.prototype.resumeLogs;
function createConsola(options = {}) {
    return new Consola(options);
}
;
}),
"[project]/betterauth-sso/node_modules/consola/dist/browser.mjs [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "consola",
    ()=>consola,
    "createConsola",
    ()=>createConsola,
    "default",
    ()=>consola
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$consola$2f$dist$2f$core$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/consola/dist/core.mjs [middleware-edge] (ecmascript)");
;
;
class BrowserReporter {
    options;
    defaultColor;
    levelColorMap;
    typeColorMap;
    constructor(options){
        this.options = {
            ...options
        };
        this.defaultColor = "#7f8c8d";
        this.levelColorMap = {
            0: "#c0392b",
            // Red
            1: "#f39c12",
            // Yellow
            3: "#00BCD4"
        };
        this.typeColorMap = {
            success: "#2ecc71"
        };
    }
    _getLogFn(level) {
        if (level < 1) {
            return console.__error || console.error;
        }
        if (level === 1) {
            return console.__warn || console.warn;
        }
        return console.__log || console.log;
    }
    log(logObj) {
        const consoleLogFn = this._getLogFn(logObj.level);
        const type = logObj.type === "log" ? "" : logObj.type;
        const tag = logObj.tag || "";
        const color = this.typeColorMap[logObj.type] || this.levelColorMap[logObj.level] || this.defaultColor;
        const style = `
      background: ${color};
      border-radius: 0.5em;
      color: white;
      font-weight: bold;
      padding: 2px 0.5em;
    `;
        const badge = `%c${[
            tag,
            type
        ].filter(Boolean).join(":")}`;
        if (typeof logObj.args[0] === "string") {
            consoleLogFn(`${badge}%c ${logObj.args[0]}`, style, // Empty string as style resets to default console style
            "", ...logObj.args.slice(1));
        } else {
            consoleLogFn(badge, style, ...logObj.args);
        }
    }
}
function createConsola(options = {}) {
    const consola2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$consola$2f$dist$2f$core$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["createConsola"])({
        reporters: options.reporters || [
            new BrowserReporter({})
        ],
        prompt (message, options2 = {}) {
            if (options2.type === "confirm") {
                return Promise.resolve(confirm(message));
            }
            return Promise.resolve(prompt(message));
        },
        ...options
    });
    return consola2;
}
const consola = createConsola();
;
}),
"[project]/betterauth-sso/node_modules/nanoid/url-alphabet/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "urlAlphabet",
    ()=>urlAlphabet
]);
const urlAlphabet = 'useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict';
}),
"[project]/betterauth-sso/node_modules/nanoid/index.browser.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* @ts-self-types="./index.d.ts" */ __turbopack_context__.s([
    "customAlphabet",
    ()=>customAlphabet,
    "customRandom",
    ()=>customRandom,
    "nanoid",
    ()=>nanoid,
    "random",
    ()=>random
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$nanoid$2f$url$2d$alphabet$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/nanoid/url-alphabet/index.js [middleware-edge] (ecmascript)");
;
;
let random = (bytes)=>crypto.getRandomValues(new Uint8Array(bytes));
let customRandom = (alphabet, defaultSize, getRandom)=>{
    let mask = (2 << Math.log2(alphabet.length - 1)) - 1;
    let step = -~(1.6 * mask * defaultSize / alphabet.length);
    return (size = defaultSize)=>{
        let id = '';
        while(true){
            let bytes = getRandom(step);
            let j = step | 0;
            while(j--){
                id += alphabet[bytes[j] & mask] || '';
                if (id.length >= size) return id;
            }
        }
    };
};
let customAlphabet = (alphabet, size = 21)=>customRandom(alphabet, size | 0, random);
let nanoid = (size = 21)=>{
    let id = '';
    let bytes = crypto.getRandomValues(new Uint8Array(size |= 0));
    while(size--){
        id += __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$nanoid$2f$url$2d$alphabet$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["urlAlphabet"][bytes[size] & 63];
    }
    return id;
};
}),
"[project]/betterauth-sso/node_modules/chalk/source/vendor/ansi-styles/index.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "backgroundColorNames",
    ()=>backgroundColorNames,
    "colorNames",
    ()=>colorNames,
    "default",
    ()=>__TURBOPACK__default__export__,
    "foregroundColorNames",
    ()=>foregroundColorNames,
    "modifierNames",
    ()=>modifierNames
]);
const ANSI_BACKGROUND_OFFSET = 10;
const wrapAnsi16 = (offset = 0)=>(code)=>`\u001B[${code + offset}m`;
const wrapAnsi256 = (offset = 0)=>(code)=>`\u001B[${38 + offset};5;${code}m`;
const wrapAnsi16m = (offset = 0)=>(red, green, blue)=>`\u001B[${38 + offset};2;${red};${green};${blue}m`;
const styles = {
    modifier: {
        reset: [
            0,
            0
        ],
        // 21 isn't widely supported and 22 does the same thing
        bold: [
            1,
            22
        ],
        dim: [
            2,
            22
        ],
        italic: [
            3,
            23
        ],
        underline: [
            4,
            24
        ],
        overline: [
            53,
            55
        ],
        inverse: [
            7,
            27
        ],
        hidden: [
            8,
            28
        ],
        strikethrough: [
            9,
            29
        ]
    },
    color: {
        black: [
            30,
            39
        ],
        red: [
            31,
            39
        ],
        green: [
            32,
            39
        ],
        yellow: [
            33,
            39
        ],
        blue: [
            34,
            39
        ],
        magenta: [
            35,
            39
        ],
        cyan: [
            36,
            39
        ],
        white: [
            37,
            39
        ],
        // Bright color
        blackBright: [
            90,
            39
        ],
        gray: [
            90,
            39
        ],
        grey: [
            90,
            39
        ],
        redBright: [
            91,
            39
        ],
        greenBright: [
            92,
            39
        ],
        yellowBright: [
            93,
            39
        ],
        blueBright: [
            94,
            39
        ],
        magentaBright: [
            95,
            39
        ],
        cyanBright: [
            96,
            39
        ],
        whiteBright: [
            97,
            39
        ]
    },
    bgColor: {
        bgBlack: [
            40,
            49
        ],
        bgRed: [
            41,
            49
        ],
        bgGreen: [
            42,
            49
        ],
        bgYellow: [
            43,
            49
        ],
        bgBlue: [
            44,
            49
        ],
        bgMagenta: [
            45,
            49
        ],
        bgCyan: [
            46,
            49
        ],
        bgWhite: [
            47,
            49
        ],
        // Bright color
        bgBlackBright: [
            100,
            49
        ],
        bgGray: [
            100,
            49
        ],
        bgGrey: [
            100,
            49
        ],
        bgRedBright: [
            101,
            49
        ],
        bgGreenBright: [
            102,
            49
        ],
        bgYellowBright: [
            103,
            49
        ],
        bgBlueBright: [
            104,
            49
        ],
        bgMagentaBright: [
            105,
            49
        ],
        bgCyanBright: [
            106,
            49
        ],
        bgWhiteBright: [
            107,
            49
        ]
    }
};
const modifierNames = Object.keys(styles.modifier);
const foregroundColorNames = Object.keys(styles.color);
const backgroundColorNames = Object.keys(styles.bgColor);
const colorNames = [
    ...foregroundColorNames,
    ...backgroundColorNames
];
function assembleStyles() {
    const codes = new Map();
    for (const [groupName, group] of Object.entries(styles)){
        for (const [styleName, style] of Object.entries(group)){
            styles[styleName] = {
                open: `\u001B[${style[0]}m`,
                close: `\u001B[${style[1]}m`
            };
            group[styleName] = styles[styleName];
            codes.set(style[0], style[1]);
        }
        Object.defineProperty(styles, groupName, {
            value: group,
            enumerable: false
        });
    }
    Object.defineProperty(styles, 'codes', {
        value: codes,
        enumerable: false
    });
    styles.color.close = '\u001B[39m';
    styles.bgColor.close = '\u001B[49m';
    styles.color.ansi = wrapAnsi16();
    styles.color.ansi256 = wrapAnsi256();
    styles.color.ansi16m = wrapAnsi16m();
    styles.bgColor.ansi = wrapAnsi16(ANSI_BACKGROUND_OFFSET);
    styles.bgColor.ansi256 = wrapAnsi256(ANSI_BACKGROUND_OFFSET);
    styles.bgColor.ansi16m = wrapAnsi16m(ANSI_BACKGROUND_OFFSET);
    // From https://github.com/Qix-/color-convert/blob/3f0e0d4e92e235796ccb17f6e85c72094a651f49/conversions.js
    Object.defineProperties(styles, {
        rgbToAnsi256: {
            value (red, green, blue) {
                // We use the extended greyscale palette here, with the exception of
                // black and white. normal palette only has 4 greyscale shades.
                if (red === green && green === blue) {
                    if (red < 8) {
                        return 16;
                    }
                    if (red > 248) {
                        return 231;
                    }
                    return Math.round((red - 8) / 247 * 24) + 232;
                }
                return 16 + 36 * Math.round(red / 255 * 5) + 6 * Math.round(green / 255 * 5) + Math.round(blue / 255 * 5);
            },
            enumerable: false
        },
        hexToRgb: {
            value (hex) {
                const matches = /[a-f\d]{6}|[a-f\d]{3}/i.exec(hex.toString(16));
                if (!matches) {
                    return [
                        0,
                        0,
                        0
                    ];
                }
                let [colorString] = matches;
                if (colorString.length === 3) {
                    colorString = [
                        ...colorString
                    ].map((character)=>character + character).join('');
                }
                const integer = Number.parseInt(colorString, 16);
                return [
                    /* eslint-disable no-bitwise */ integer >> 16 & 0xFF,
                    integer >> 8 & 0xFF,
                    integer & 0xFF
                ];
            },
            enumerable: false
        },
        hexToAnsi256: {
            value: (hex)=>styles.rgbToAnsi256(...styles.hexToRgb(hex)),
            enumerable: false
        },
        ansi256ToAnsi: {
            value (code) {
                if (code < 8) {
                    return 30 + code;
                }
                if (code < 16) {
                    return 90 + (code - 8);
                }
                let red;
                let green;
                let blue;
                if (code >= 232) {
                    red = ((code - 232) * 10 + 8) / 255;
                    green = red;
                    blue = red;
                } else {
                    code -= 16;
                    const remainder = code % 36;
                    red = Math.floor(code / 36) / 5;
                    green = Math.floor(remainder / 6) / 5;
                    blue = remainder % 6 / 5;
                }
                const value = Math.max(red, green, blue) * 2;
                if (value === 0) {
                    return 30;
                }
                // eslint-disable-next-line no-bitwise
                let result = 30 + (Math.round(blue) << 2 | Math.round(green) << 1 | Math.round(red));
                if (value === 2) {
                    result += 60;
                }
                return result;
            },
            enumerable: false
        },
        rgbToAnsi: {
            value: (red, green, blue)=>styles.ansi256ToAnsi(styles.rgbToAnsi256(red, green, blue)),
            enumerable: false
        },
        hexToAnsi: {
            value: (hex)=>styles.ansi256ToAnsi(styles.hexToAnsi256(hex)),
            enumerable: false
        }
    });
    return styles;
}
const ansiStyles = assembleStyles();
const __TURBOPACK__default__export__ = ansiStyles;
}),
"[project]/betterauth-sso/node_modules/chalk/source/vendor/supports-color/browser.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* eslint-env browser */ __turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
const level = (()=>{
    if (!('navigator' in globalThis)) {
        return 0;
    }
    if (globalThis.navigator.userAgentData) {
        const brand = navigator.userAgentData.brands.find(({ brand })=>brand === 'Chromium');
        if (brand && brand.version > 93) {
            return 3;
        }
    }
    if (/\b(Chrome|Chromium)\//.test(globalThis.navigator.userAgent)) {
        return 1;
    }
    return 0;
})();
const colorSupport = level !== 0 && {
    level,
    hasBasic: true,
    has256: level >= 2,
    has16m: level >= 3
};
const supportsColor = {
    stdout: colorSupport,
    stderr: colorSupport
};
const __TURBOPACK__default__export__ = supportsColor;
}),
"[project]/betterauth-sso/node_modules/chalk/source/utilities.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// TODO: When targeting Node.js 16, use `String.prototype.replaceAll`.
__turbopack_context__.s([
    "stringEncaseCRLFWithFirstIndex",
    ()=>stringEncaseCRLFWithFirstIndex,
    "stringReplaceAll",
    ()=>stringReplaceAll
]);
function stringReplaceAll(string, substring, replacer) {
    let index = string.indexOf(substring);
    if (index === -1) {
        return string;
    }
    const substringLength = substring.length;
    let endIndex = 0;
    let returnValue = '';
    do {
        returnValue += string.slice(endIndex, index) + substring + replacer;
        endIndex = index + substringLength;
        index = string.indexOf(substring, endIndex);
    }while (index !== -1)
    returnValue += string.slice(endIndex);
    return returnValue;
}
function stringEncaseCRLFWithFirstIndex(string, prefix, postfix, index) {
    let endIndex = 0;
    let returnValue = '';
    do {
        const gotCR = string[index - 1] === '\r';
        returnValue += string.slice(endIndex, gotCR ? index - 1 : index) + prefix + (gotCR ? '\r\n' : '\n') + postfix;
        endIndex = index + 1;
        index = string.indexOf('\n', endIndex);
    }while (index !== -1)
    returnValue += string.slice(endIndex);
    return returnValue;
}
}),
"[project]/betterauth-sso/node_modules/chalk/source/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Chalk",
    ()=>Chalk,
    "chalkStderr",
    ()=>chalkStderr,
    "default",
    ()=>__TURBOPACK__default__export__,
    "supportsColor",
    ()=>stdoutColor,
    "supportsColorStderr",
    ()=>stderrColor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/chalk/source/vendor/ansi-styles/index.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$supports$2d$color$2f$browser$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/chalk/source/vendor/supports-color/browser.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$utilities$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/chalk/source/utilities.js [middleware-edge] (ecmascript)");
;
;
;
const { stdout: stdoutColor, stderr: stderrColor } = __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$supports$2d$color$2f$browser$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"];
const GENERATOR = Symbol('GENERATOR');
const STYLER = Symbol('STYLER');
const IS_EMPTY = Symbol('IS_EMPTY');
// `supportsColor.level` → `ansiStyles.color[name]` mapping
const levelMapping = [
    'ansi',
    'ansi',
    'ansi256',
    'ansi16m'
];
const styles = Object.create(null);
const applyOptions = (object, options = {})=>{
    if (options.level && !(Number.isInteger(options.level) && options.level >= 0 && options.level <= 3)) {
        throw new Error('The `level` option should be an integer from 0 to 3');
    }
    // Detect level if not set manually
    const colorLevel = stdoutColor ? stdoutColor.level : 0;
    object.level = options.level === undefined ? colorLevel : options.level;
};
class Chalk {
    constructor(options){
        // eslint-disable-next-line no-constructor-return
        return chalkFactory(options);
    }
}
const chalkFactory = (options)=>{
    const chalk = (...strings)=>strings.join(' ');
    applyOptions(chalk, options);
    Object.setPrototypeOf(chalk, createChalk.prototype);
    return chalk;
};
function createChalk(options) {
    return chalkFactory(options);
}
Object.setPrototypeOf(createChalk.prototype, Function.prototype);
for (const [styleName, style] of Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"])){
    styles[styleName] = {
        get () {
            const builder = createBuilder(this, createStyler(style.open, style.close, this[STYLER]), this[IS_EMPTY]);
            Object.defineProperty(this, styleName, {
                value: builder
            });
            return builder;
        }
    };
}
styles.visible = {
    get () {
        const builder = createBuilder(this, this[STYLER], true);
        Object.defineProperty(this, 'visible', {
            value: builder
        });
        return builder;
    }
};
const getModelAnsi = (model, level, type, ...arguments_)=>{
    if (model === 'rgb') {
        if (level === 'ansi16m') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"][type].ansi16m(...arguments_);
        }
        if (level === 'ansi256') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"][type].ansi256(__TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].rgbToAnsi256(...arguments_));
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"][type].ansi(__TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].rgbToAnsi(...arguments_));
    }
    if (model === 'hex') {
        return getModelAnsi('rgb', level, type, ...__TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].hexToRgb(...arguments_));
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"][type][model](...arguments_);
};
const usedModels = [
    'rgb',
    'hex',
    'ansi256'
];
for (const model of usedModels){
    styles[model] = {
        get () {
            const { level } = this;
            return function(...arguments_) {
                const styler = createStyler(getModelAnsi(model, levelMapping[level], 'color', ...arguments_), __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].color.close, this[STYLER]);
                return createBuilder(this, styler, this[IS_EMPTY]);
            };
        }
    };
    const bgModel = 'bg' + model[0].toUpperCase() + model.slice(1);
    styles[bgModel] = {
        get () {
            const { level } = this;
            return function(...arguments_) {
                const styler = createStyler(getModelAnsi(model, levelMapping[level], 'bgColor', ...arguments_), __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$vendor$2f$ansi$2d$styles$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].bgColor.close, this[STYLER]);
                return createBuilder(this, styler, this[IS_EMPTY]);
            };
        }
    };
}
const proto = Object.defineProperties(()=>{}, {
    ...styles,
    level: {
        enumerable: true,
        get () {
            return this[GENERATOR].level;
        },
        set (level) {
            this[GENERATOR].level = level;
        }
    }
});
const createStyler = (open, close, parent)=>{
    let openAll;
    let closeAll;
    if (parent === undefined) {
        openAll = open;
        closeAll = close;
    } else {
        openAll = parent.openAll + open;
        closeAll = close + parent.closeAll;
    }
    return {
        open,
        close,
        openAll,
        closeAll,
        parent
    };
};
const createBuilder = (self, _styler, _isEmpty)=>{
    // Single argument is hot path, implicit coercion is faster than anything
    // eslint-disable-next-line no-implicit-coercion
    const builder = (...arguments_)=>applyStyle(builder, arguments_.length === 1 ? '' + arguments_[0] : arguments_.join(' '));
    // We alter the prototype because we must return a function, but there is
    // no way to create a function with a different prototype
    Object.setPrototypeOf(builder, proto);
    builder[GENERATOR] = self;
    builder[STYLER] = _styler;
    builder[IS_EMPTY] = _isEmpty;
    return builder;
};
const applyStyle = (self, string)=>{
    if (self.level <= 0 || !string) {
        return self[IS_EMPTY] ? '' : string;
    }
    let styler = self[STYLER];
    if (styler === undefined) {
        return string;
    }
    const { openAll, closeAll } = styler;
    if (string.includes('\u001B')) {
        while(styler !== undefined){
            // Replace any instances already present with a re-opening code
            // otherwise only the part of the string until said closing code
            // will be colored, and the rest will simply be 'plain'.
            string = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$utilities$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["stringReplaceAll"])(string, styler.close, styler.open);
            styler = styler.parent;
        }
    }
    // We can move both next actions out of loop, because remaining actions in loop won't have
    // any/visible effect on parts we add here. Close the styling before a linebreak and reopen
    // after next line to fix a bleed issue on macOS: https://github.com/chalk/chalk/pull/92
    const lfIndex = string.indexOf('\n');
    if (lfIndex !== -1) {
        string = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f$chalk$2f$source$2f$utilities$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["stringEncaseCRLFWithFirstIndex"])(string, closeAll, openAll, lfIndex);
    }
    return openAll + string + closeAll;
};
Object.defineProperties(createChalk.prototype, styles);
const chalk = createChalk();
const chalkStderr = createChalk({
    level: stderrColor ? stderrColor.level : 0
});
;
;
const __TURBOPACK__default__export__ = chalk;
}),
"[project]/betterauth-sso/node_modules/defu/dist/defu.mjs [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createDefu",
    ()=>createDefu,
    "default",
    ()=>defu,
    "defu",
    ()=>defu,
    "defuArrayFn",
    ()=>defuArrayFn,
    "defuFn",
    ()=>defuFn
]);
function isPlainObject(value) {
    if (value === null || typeof value !== "object") {
        return false;
    }
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== null && prototype !== Object.prototype && Object.getPrototypeOf(prototype) !== null) {
        return false;
    }
    if (Symbol.iterator in value) {
        return false;
    }
    if (Symbol.toStringTag in value) {
        return Object.prototype.toString.call(value) === "[object Module]";
    }
    return true;
}
function _defu(baseObject, defaults, namespace = ".", merger) {
    if (!isPlainObject(defaults)) {
        return _defu(baseObject, {}, namespace, merger);
    }
    const object = Object.assign({}, defaults);
    for(const key in baseObject){
        if (key === "__proto__" || key === "constructor") {
            continue;
        }
        const value = baseObject[key];
        if (value === null || value === void 0) {
            continue;
        }
        if (merger && merger(object, key, value, namespace)) {
            continue;
        }
        if (Array.isArray(value) && Array.isArray(object[key])) {
            object[key] = [
                ...value,
                ...object[key]
            ];
        } else if (isPlainObject(value) && isPlainObject(object[key])) {
            object[key] = _defu(value, object[key], (namespace ? `${namespace}.` : "") + key.toString(), merger);
        } else {
            object[key] = value;
        }
    }
    return object;
}
function createDefu(merger) {
    return (...arguments_)=>// eslint-disable-next-line unicorn/no-array-reduce
        arguments_.reduce((p, c)=>_defu(p, c, "", merger), {});
}
const defu = createDefu();
const defuFn = createDefu((object, key, currentValue)=>{
    if (object[key] !== void 0 && typeof currentValue === "function") {
        object[key] = currentValue(object[key]);
        return true;
    }
});
const defuArrayFn = createDefu((object, key, currentValue)=>{
    if (Array.isArray(object[key]) && typeof currentValue === "function") {
        object[key] = currentValue(object[key]);
        return true;
    }
});
;
}),
"[project]/betterauth-sso/node_modules/@vercel/postgres/dist/chunk-VGUHM5WG.js [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// src/create-pool.ts
__turbopack_context__.s([
    "VercelClient",
    ()=>VercelClient,
    "VercelPool",
    ()=>VercelPool,
    "createClient",
    ()=>createClient,
    "createPool",
    ()=>createPool,
    "db",
    ()=>db,
    "postgresConnectionString",
    ()=>postgresConnectionString,
    "sql",
    ()=>sql
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@neondatabase/serverless/index.mjs [middleware-edge] (ecmascript)");
;
// src/error.ts
var VercelPostgresError = class extends Error {
    constructor(code, message){
        super(`VercelPostgresError - '${code}': ${message}`);
        this.code = code;
        this.name = "VercelPostgresError";
    }
};
// src/postgres-connection-string.ts
function postgresConnectionString(type = "pool") {
    let connectionString;
    switch(type){
        case "pool":
            {
                connectionString = process.env.POSTGRES_URL;
                break;
            }
        case "direct":
            {
                connectionString = process.env.POSTGRES_URL_NON_POOLING;
                break;
            }
        default:
            {
                const _exhaustiveCheck = type;
                const str = _exhaustiveCheck;
                throw new VercelPostgresError("invalid_connection_type", `Unhandled type: ${str}`);
            }
    }
    if (connectionString === "undefined") connectionString = void 0;
    return connectionString;
}
function isPooledConnectionString(connectionString) {
    return connectionString.includes("-pooler.");
}
function isDirectConnectionString(connectionString) {
    return !isPooledConnectionString(connectionString);
}
function isLocalhostConnectionString(connectionString) {
    try {
        const withHttpsProtocol = connectionString.startsWith("postgresql://") ? connectionString.replace("postgresql://", "https://") : connectionString;
        return new URL(withHttpsProtocol).hostname === "localhost";
    } catch (err) {
        if (err instanceof TypeError) {
            return false;
        }
        if (typeof err === "object" && err !== null && "message" in err && typeof err.message === "string" && err.message === "Invalid URL") {
            return false;
        }
        throw err;
    }
}
// src/sql-template.ts
function sqlTemplate(strings, ...values) {
    var _a, _b;
    if (!isTemplateStringsArray(strings) || !Array.isArray(values)) {
        throw new VercelPostgresError("incorrect_tagged_template_call", "It looks like you tried to call `sql` as a function. Make sure to use it as a tagged template.\n	Example: sql`SELECT * FROM users`, not sql('SELECT * FROM users')");
    }
    let result = (_a = strings[0]) != null ? _a : "";
    for(let i = 1; i < strings.length; i++){
        result += `$${i}${(_b = strings[i]) != null ? _b : ""}`;
    }
    return [
        result,
        values
    ];
}
function isTemplateStringsArray(strings) {
    return Array.isArray(strings) && "raw" in strings && Array.isArray(strings.raw);
}
;
var VercelClient = class extends __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Client"] {
    /**
   * A template literal tag providing safe, easy to use SQL parameterization.
   * Parameters are substituted using the underlying Postgres database, and so must follow
   * the rules of Postgres parameterization.
   * @example
   * ```ts
   * const pool = createClient();
   * const userId = 123;
   * await client.connect();
   * const result = await pool.sql`SELECT * FROM users WHERE id = ${userId}`;
   * // Equivalent to: await pool.query('SELECT * FROM users WHERE id = $1', [id]);
   * await client.end();
   * ```
   * @returns A promise that resolves to the query result.
   */ async sql(strings, ...values) {
        const [query, params] = sqlTemplate(strings, ...values);
        return this.query(query, params);
    }
};
function createClient(config) {
    var _a;
    const connectionString = (_a = config == null ? void 0 : config.connectionString) != null ? _a : postgresConnectionString("direct");
    if (!connectionString) throw new VercelPostgresError("missing_connection_string", "You did not supply a 'connectionString' and no 'POSTGRES_URL_NON_POOLING' env var was found.");
    if (!isLocalhostConnectionString(connectionString) && !isDirectConnectionString(connectionString)) throw new VercelPostgresError("invalid_connection_string", "This connection string is meant to be used with a pooled connection. Try `createPool()` instead.");
    return new VercelClient({
        ...config,
        connectionString
    });
}
// src/create-pool.ts
var VercelPool = class extends __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["Pool"] {
    constructor(config){
        var _a;
        super(config);
        this.Client = VercelClient;
        this.connectionString = (_a = config.connectionString) != null ? _a : "";
    }
    /**
   * A template literal tag providing safe, easy to use SQL parameterization.
   * Parameters are substituted using the underlying Postgres database, and so must follow
   * the rules of Postgres parameterization.
   * @example
   * ```ts
   * const pool = createPool();
   * const userId = 123;
   * const result = await pool.sql`SELECT * FROM users WHERE id = ${userId}`;
   * // Equivalent to: await pool.query('SELECT * FROM users WHERE id = $1', [id]);
   * ```
   * @returns A promise that resolves to the query result.
   */ async sql(strings, ...values) {
        const [query, params] = sqlTemplate(strings, ...values);
        const sql2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$neondatabase$2f$serverless$2f$index$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["neon"])(this.connectionString, {
            fullResults: true
        });
        return sql2(query, params);
    }
    connect(callback) {
        return super.connect(callback);
    }
};
function createPool(config) {
    var _a;
    const connectionString = (_a = config == null ? void 0 : config.connectionString) != null ? _a : postgresConnectionString("pool");
    if (!connectionString) throw new VercelPostgresError("missing_connection_string", "You did not supply a 'connectionString' and no 'POSTGRES_URL' env var was found.");
    if (!isLocalhostConnectionString(connectionString) && !isPooledConnectionString(connectionString)) throw new VercelPostgresError("invalid_connection_string", "This connection string is meant to be used with a direct connection. Make sure to use a pooled connection string or try `createClient()` instead.");
    let maxUses = config == null ? void 0 : config.maxUses;
    let max = config == null ? void 0 : config.max;
    if (typeof ("TURBOPACK compile-time value", "edge-runtime") !== "undefined") {
        if (maxUses && maxUses !== 1) {
            console.warn("@vercel/postgres: Overriding `maxUses` to 1 because the EdgeRuntime does not support client reuse.");
        }
        if (max && max !== 1e4) {
            console.warn("@vercel/postgres: Overriding `max` to 10,000 because the EdgeRuntime does not support client reuse.");
        }
        maxUses = 1;
        max = 1e4;
    }
    const pool2 = new VercelPool({
        ...config,
        connectionString,
        maxUses,
        max
    });
    return pool2;
}
// src/index.ts
var pool;
var sql = new Proxy(// eslint-disable-next-line @typescript-eslint/no-empty-function -- [@vercel/style-guide@5 migration]
()=>{}, {
    get (_, prop) {
        if (!pool) {
            pool = createPool();
        }
        const val = Reflect.get(pool, prop);
        if (typeof val === "function") {
            return val.bind(pool);
        }
        return val;
    },
    apply (_, __, argumentsList) {
        if (!pool) {
            pool = createPool();
        }
        return pool.sql(...argumentsList);
    }
});
var db = sql;
;
 //# sourceMappingURL=chunk-VGUHM5WG.js.map
}),
"[project]/betterauth-sso/node_modules/@vercel/postgres/dist/index.js [middleware-edge] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$betterauth$2d$sso$2f$node_modules$2f40$vercel$2f$postgres$2f$dist$2f$chunk$2d$VGUHM5WG$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/betterauth-sso/node_modules/@vercel/postgres/dist/chunk-VGUHM5WG.js [middleware-edge] (ecmascript)");
;
;
 //# sourceMappingURL=index.js.map
}),
]);

//# sourceMappingURL=5841a_ec0aad78._.js.map