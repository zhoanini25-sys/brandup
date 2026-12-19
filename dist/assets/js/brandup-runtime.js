/*
 * Optional BrandUp runtime bootstrap.
 * This creates the API/service facade in hosted deployments without making a request.
 * The static file:// demo remains fully functional without a backend.
 */
(function (global) {
  'use strict';

  let state = 'not-initialized';
  let api = null;
  let services = null;
  let errorCode = null;

  function readCsrfToken() {
    const node = global.document?.querySelector('meta[name="csrf-token"]');
    if (node?.content) return node.content;
    try { return global.sessionStorage?.getItem('brandup-backend-csrf') || null; } catch (_) { return null; }
  }

  function initialize() {
    const protocol = global.location?.protocol;
    if (global.BrandUpDesktop?.isAvailable === true) {
      state = 'desktop-offline';
      return null;
    }
    if (!['http:', 'https:'].includes(protocol)) {
      state = 'demo-file-mode';
      return null;
    }
    if (api && services) return services;

    try {
      const config = global.BRANDUP_CONFIG && typeof global.BRANDUP_CONFIG === 'object'
        ? global.BRANDUP_CONFIG
        : {};
      const apiConfig = {
        baseUrl: typeof config.apiBase === 'string' ? config.apiBase : (global.document?.querySelector('meta[name="brandup-api-base"]')?.content || '/api/v1'),
        timeoutMs: Number.isFinite(config.apiTimeoutMs) ? config.apiTimeoutMs : 30000,
        credentials: config.allowCrossOriginApi === true && config.credentials === 'include' ? 'include' : 'same-origin',
        getCsrfToken: readCsrfToken,
        onUnauthorized: () => {
          if (config.backendSessionReady !== true) return;
          try { ['brandup-demo-auth', 'brandup-backend-csrf', 'brandup-backend-session'].forEach(key => global.sessionStorage?.removeItem(key)); } catch (_) {}
          config.backendSessionReady = false;
          config.agentMode = 'local-demo';
          if (!global.__brandupAuthRedirected) {
            global.__brandupAuthRedirected = true;
            global.location.replace('auth/login.html?expired=1');
          }
        }
      };
      // Cross-origin API deployments must be explicitly enabled by trusted server
      // configuration; never source this allowlist from localStorage or user input.
      if (config.allowCrossOriginApi === true && Array.isArray(config.apiAllowedOrigins)) {
        apiConfig.allowCrossOrigin = true;
        apiConfig.allowedOrigins = config.apiAllowedOrigins.filter(value => typeof value === 'string').slice(0, 10);
      }
      api = global.BrandUpApi.createClient(apiConfig);
      services = global.BrandUpServices.createServices(api);
      state = 'ready';
      errorCode = null;
      return services;
    } catch (error) {
      api = null;
      services = null;
      state = 'unavailable';
      errorCode = error?.code || error?.name || 'INITIALIZATION_FAILED';
      return null;
    }
  }

  initialize();
  global.BrandUpRuntime = Object.freeze({
    initialize,
    get status() { return state; },
    get api() { return api; },
    get services() { return services; },
    get errorCode() { return errorCode; }
  });
})(window);
