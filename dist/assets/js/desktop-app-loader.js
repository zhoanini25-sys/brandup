/* Ensure native database initialization and state hydration finish before app.js reads state. */
(function (global) {
  'use strict';

  function showFailure(error) {
    const content = global.document.getElementById('content') || global.document.body;
    content.innerHTML = '';
    const panel = global.document.createElement('section');
    panel.className = 'panel desktop-startup-error';
    const title = global.document.createElement('h1');
    title.textContent = 'BrandUp could not unlock its local workspace';
    const detail = global.document.createElement('p');
    detail.textContent = error?.message || 'The encrypted local database could not be opened.';
    const note = global.document.createElement('p');
    note.textContent = 'Your local data was not replaced or reset. Close BrandUp and contact support before attempting recovery.';
    panel.append(title, detail, note);
    content.appendChild(panel);
  }

  function loadApplication() {
    const script = global.document.createElement('script');
    script.src = 'assets/js/app.js';
    script.onerror = () => showFailure(new Error('The local application interface could not be loaded.'));
    global.document.body.appendChild(script);
  }

  const packagedDesktop = !!global.document.querySelector('meta[name="brandup-desktop-build"][content="offline"]');
  if (packagedDesktop && !global.BrandUpDesktop?.isAvailable) {
    showFailure(new Error('The native BrandUp desktop runtime is missing. Reinstall the signed Windows desktop package; browser fallback is disabled.'));
  } else if (global.BrandUpDesktop?.isAvailable) {
    global.BrandUpDesktop.ready.then(loadApplication).catch(showFailure);
  } else {
    loadApplication();
  }
})(window);
