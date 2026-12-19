/*
 * BrandUp API transport boundary.
 * Browser code calls only the first-party BrandUp API. Provider SDKs, tool tokens,
 * agent runtimes, collectors and database credentials remain server-side.
 */
(function (global) {
  'use strict';

  class ApiError extends Error {
    constructor(message, { status = 0, code = 'API_ERROR', requestId = null, details = null, retryAfter = null } = {}) {
      super(message);
      this.name = 'ApiError';
      this.status = status;
      this.code = code;
      this.requestId = requestId;
      this.details = details;
      this.retryAfter = retryAfter;
    }
  }

  function createClient(config = {}) {
    const locationUrl = global.location?.href || 'https://brandup.invalid/';
    const rawBaseUrl = String(config.baseUrl || '/api').trim();
    const timeoutMs = Number.isFinite(config.timeoutMs)
      ? Math.min(120000, Math.max(1000, config.timeoutMs))
      : 30000;
    const credentials = config.credentials || 'same-origin';
    if (!['omit', 'same-origin', 'include'].includes(credentials)) {
      throw new Error('Unsupported API credential mode.');
    }
    const fetchImpl = config.fetchImpl || global.fetch?.bind(global);
    const HeadersImpl = global.Headers || global.HeadersImpl;
    if (typeof fetchImpl !== 'function') throw new Error('Fetch is not available in this browser.');
    if (typeof HeadersImpl !== 'function') throw new Error('Headers is not available in this browser.');
    if (!rawBaseUrl || /[\r\n\\]/.test(rawBaseUrl) || rawBaseUrl.includes('?') || rawBaseUrl.includes('#')) {
      throw new Error('Invalid BrandUp API base URL.');
    }

    const pageOrigin = new URL(locationUrl).origin;
    const isRelativeBase = rawBaseUrl.startsWith('/') && !rawBaseUrl.startsWith('//');
    const base = new URL(rawBaseUrl, locationUrl);
    if (!['https:', 'http:'].includes(base.protocol) || base.username || base.password || base.search || base.hash) {
      throw new Error('BrandUp API base URL must be a clean HTTP(S) URL.');
    }
    if (base.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(base.hostname)) {
      throw new Error('HTTP is allowed only for local development.');
    }
    const allowedOrigins = new Set((config.allowedOrigins || []).map(value => {
      try { return new URL(value).origin; } catch (_) { return ''; }
    }).filter(Boolean));
    if (!isRelativeBase && base.origin !== pageOrigin && !config.allowCrossOrigin && !allowedOrigins.has(base.origin)) {
      throw new Error('Cross-origin API URLs must be explicitly allowlisted.');
    }
    const basePath = base.pathname.replace(/\/+$/, '');

    function validatePath(path) {
      const endpoint = String(path || '');
      if (!endpoint.startsWith('/') || endpoint.startsWith('//') || /[\r\n\\?#]/.test(endpoint)) {
        throw new ApiError('API paths must be root-relative and must not contain query strings or fragments.', { code: 'INVALID_PATH' });
      }
      let decoded = endpoint;
      try {
        // Decode twice to catch double-encoded traversal/separators before a proxy or
        // framework performs its own URL normalization.
        for (let pass = 0; pass < 2; pass += 1) {
          const next = decodeURIComponent(decoded);
          if (next === decoded) break;
          decoded = next;
        }
      } catch (_) {
        throw new ApiError('API path contains invalid or multiply encoded data.', { code: 'INVALID_PATH' });
      }
      if (/[\\\u0000-\u001f\u007f]/.test(decoded) || decoded.startsWith('//') ||
          decoded.split('/').length !== endpoint.split('/').length ||
          decoded.split('/').some(segment => segment === '.' || segment === '..')) {
        throw new ApiError('API path traversal or encoded separators are not allowed.', { code: 'INVALID_PATH' });
      }
      return endpoint;
    }

    function buildUrl(path, query) {
      const endpoint = validatePath(path);
      const url = new URL(`${basePath}${endpoint}`, base.origin);
      if (url.origin !== base.origin || (basePath && !url.pathname.startsWith(`${basePath}/`) && url.pathname !== basePath)) {
        throw new ApiError('API path escaped its configured base.', { code: 'INVALID_PATH' });
      }
      if (query && typeof query === 'object') {
        Object.entries(query).forEach(([key, value]) => {
          if (!/^[a-zA-Z0-9_.-]{1,80}$/.test(key) || value === undefined || value === null || value === '') return;
          if (Array.isArray(value)) value.slice(0, 100).forEach(item => url.searchParams.append(key, String(item).slice(0, 500)));
          else url.searchParams.set(key, String(value).slice(0, 2000));
        });
      }
      return url;
    }

    async function request(path, options = {}) {
      const url = buildUrl(path, options.query);
      const method = String(options.method || 'GET').toUpperCase();
      if (!/^(GET|HEAD|POST|PUT|PATCH|DELETE)$/.test(method)) {
        throw new ApiError('Unsupported HTTP method.', { code: 'INVALID_METHOD' });
      }
      const Controller = global.AbortController;
      if (typeof Controller !== 'function') throw new ApiError('AbortController is not available.', { code: 'UNSUPPORTED_BROWSER' });
      const controller = new Controller();
      const externalSignal = options.signal;
      const abortFromExternal = () => controller.abort(externalSignal.reason);
      if (externalSignal) {
        if (externalSignal.aborted) controller.abort(externalSignal.reason);
        else externalSignal.addEventListener('abort', abortFromExternal, { once: true });
      }
      let timedOut = false;
      const requestTimeout = Number.isFinite(options.timeoutMs)
        ? Math.min(120000, Math.max(1000, options.timeoutMs))
        : timeoutMs;
      const timeout = global.setTimeout(() => {
        timedOut = true;
        controller.abort(new Error('Request timed out'));
      }, requestTimeout);
      const headers = new HeadersImpl(options.headers || {});
      if (!headers.has('Accept')) headers.set('Accept', 'application/json');
      if (!headers.has('X-Request-ID')) {
        const requestId = global.crypto?.randomUUID?.() || `brandup-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        headers.set('X-Request-ID', requestId);
      }
      const token = typeof config.getAccessToken === 'function' ? config.getAccessToken() : null;
      if (typeof token === 'string' && token && !headers.has('Authorization')) headers.set('Authorization', `Bearer ${token}`);
      const csrfToken = typeof config.getCsrfToken === 'function' ? config.getCsrfToken() : null;
      if (typeof csrfToken === 'string' && csrfToken && !headers.has(config.csrfHeaderName || 'X-CSRF-Token')) {
        headers.set(config.csrfHeaderName || 'X-CSRF-Token', csrfToken);
      }

      let body = options.body;
      const isFormData = typeof global.FormData === 'function' && body instanceof global.FormData;
      const isBlob = typeof global.Blob === 'function' && body instanceof global.Blob;
      const isUrlParams = typeof global.URLSearchParams === 'function' && body instanceof global.URLSearchParams;
      const isArrayBuffer = typeof global.ArrayBuffer === 'function' && (body instanceof global.ArrayBuffer || global.ArrayBuffer.isView?.(body));
      const isNativeBody = isFormData || isBlob || isUrlParams || isArrayBuffer;
      const isPlainObject = body && typeof body === 'object' && (Object.getPrototypeOf(body) === Object.prototype || Array.isArray(body));
      if (body !== undefined && body !== null && !isNativeBody && typeof body !== 'string' && isPlainObject) {
        if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
        body = JSON.stringify(body);
      } else if (body !== undefined && body !== null && !isNativeBody && typeof body !== 'string') {
        throw new ApiError('Unsupported request body type.', { code: 'INVALID_BODY' });
      }
      if (options.idempotencyKey) headers.set('Idempotency-Key', String(options.idempotencyKey).slice(0, 200));

      try {
        const response = await fetchImpl(url.toString(), {
          method,
          headers,
          body: ['GET', 'HEAD'].includes(method) ? undefined : body,
          credentials,
          cache: 'no-store',
          redirect: 'error',
          referrerPolicy: 'same-origin',
          signal: controller.signal
        });
        const contentType = response.headers.get('content-type') || '';
        let payload = null;
        if (response.status !== 204 && response.status !== 304 && method !== 'HEAD') {
          if (/json/i.test(contentType)) payload = await response.json().catch(() => null);
          else payload = await response.text().catch(() => '');
        }
        const requestId = response.headers.get('x-request-id') || payload?.requestId || payload?.request_id || null;
        if (response.status === 401 && typeof config.onUnauthorized === 'function') {
          try { config.onUnauthorized({ requestId }); } catch (_) { /* auth hooks must not mask the HTTP response */ }
        }
        if (!response.ok) {
          // FastAPI's HTTPException shape is { detail: { code, message } },
          // while validation errors use { detail: [{ loc, msg, type }, ... ] }.
          // Also retain compatibility with RFC 9457/problem+json and simple APIs.
          const detail = payload && typeof payload === 'object' ? payload.detail : null;
          const errorBody = detail && typeof detail === 'object' && !Array.isArray(detail)
            ? detail
            : payload;
          const validationMessages = Array.isArray(detail)
            ? detail.map(item => typeof item?.msg === 'string' ? item.msg : null).filter(Boolean)
            : [];
          const message = errorBody && typeof errorBody === 'object'
            ? (errorBody.message || errorBody.title || errorBody.error ||
              (typeof detail === 'string' ? detail : null) ||
              (validationMessages.length ? validationMessages.join('; ') : null))
            : (typeof payload === 'string' && payload ? payload :
              typeof detail === 'string' ? detail : null);
          throw new ApiError(message || `Request failed (${response.status}).`, {
            status: response.status,
            code: errorBody?.code || payload?.code || errorBody?.type || payload?.type || 'HTTP_ERROR',
            requestId: errorBody?.requestId || errorBody?.request_id || requestId,
            details: errorBody?.details || errorBody?.errors || payload?.details || payload?.errors ||
              (validationMessages.length ? detail : null),
            retryAfter: response.headers.get('retry-after') || null
          });
        }
        return payload;
      } catch (error) {
        if (error instanceof ApiError) throw error;
        if (controller.signal.aborted) {
          throw new ApiError(timedOut ? 'The request timed out.' : 'The request was cancelled.', {
            code: timedOut ? 'REQUEST_TIMEOUT' : 'REQUEST_ABORTED'
          });
        }
        throw new ApiError(error?.message || 'Network request failed.', { code: 'NETWORK_ERROR' });
      } finally {
        global.clearTimeout(timeout);
        if (externalSignal) externalSignal.removeEventListener('abort', abortFromExternal);
      }
    }

    return Object.freeze({
      request,
      url: (path, query) => buildUrl(path, query).toString(),
      get: (path, options = {}) => request(path, { ...options, method: 'GET' }),
      post: (path, body, options = {}) => request(path, { ...options, method: 'POST', body }),
      patch: (path, body, options = {}) => request(path, { ...options, method: 'PATCH', body }),
      put: (path, body, options = {}) => request(path, { ...options, method: 'PUT', body }),
      delete: (path, options = {}) => request(path, { ...options, method: 'DELETE' })
    });
  }

  global.BrandUpApi = Object.freeze({ createClient, ApiError });
})(window);
