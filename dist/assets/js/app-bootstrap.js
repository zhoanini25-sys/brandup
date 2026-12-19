/* First-party boot policy for browser and native desktop editions. */
(function (global) {
  'use strict';

  const authKey = 'brandup-demo-auth';
  const params = new URLSearchParams(global.location.search);
  const cameFromDemoLogin = params.get('demoSession') === 'brandup-demo';
  const protocol = global.location?.protocol;
  const hostname = global.location?.hostname || '';
  const isLoopbackHttp = protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  const hostedWeb = ['http:', 'https:'].includes(protocol) && !isLoopbackHttp;
  const desktop = global.BrandUpDesktop?.isAvailable === true;
  const packagedDesktop = !!global.document?.querySelector('meta[name="brandup-desktop-build"][content="offline"]');

  if (packagedDesktop && !desktop) {
    global.BRANDUP_CONFIG = Object.assign({}, global.BRANDUP_CONFIG || {}, {
      runtimeTarget: 'desktop-native-shell-missing',
      backendSessionReady: false,
      agentMode: 'disabled',
      externalIntegrationsEnabled: false
    });
    return;
  }

  if (desktop) {
    global.BRANDUP_CONFIG = Object.assign({}, global.BRANDUP_CONFIG || {}, {
      runtimeTarget: 'desktop-offline',
      backendSessionReady: false,
      agentMode: 'offline',
      externalIntegrationsEnabled: false
    });
    return;
  }

  let backendSession = false;
  try {
    backendSession = global.sessionStorage.getItem('brandup-backend-session') === '1'
      && !!global.sessionStorage.getItem('brandup-backend-csrf');
  } catch (_) {}

  // A hosted Web deployment must never accept the browser-only demo flag as
  // authentication. The cookie is HttpOnly; this session marker only signals
  // that the login page successfully established a backend session in this tab.
  if (hostedWeb && !backendSession) {
    try { global.localStorage.removeItem(authKey); } catch (_) {}
    try { global.sessionStorage.removeItem(authKey); } catch (_) {}
    global.location.replace('auth/login.html');
    return;
  }

  let storedAuth = false;
  try { storedAuth = global.localStorage.getItem(authKey) === 'demo-user'; } catch (_) {}
  try { storedAuth = storedAuth || global.sessionStorage.getItem(authKey) === 'demo-user'; } catch (_) {}
  if (cameFromDemoLogin) {
    try { storedAuth = storedAuth || global.localStorage.getItem(authKey) === 'demo-user'; } catch (_) {}
    try { storedAuth = storedAuth || global.sessionStorage.getItem(authKey) === 'demo-user'; } catch (_) {}
    if (storedAuth) {
      try { global.history.replaceState(null, '', global.location.pathname + global.location.hash); } catch (_) {}
    }
  }
  if (!storedAuth && !cameFromDemoLogin) {
    global.location.replace('auth/login.html');
    return;
  }

  global.BRANDUP_CONFIG = Object.assign({}, global.BRANDUP_CONFIG || {}, {
    backendSessionReady: backendSession,
    agentMode: backendSession ? 'backend' : 'local-demo'
  });
})(window);
