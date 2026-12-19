(() => {
  'use strict';

  const DEMO_USERNAME = '';
  const DEMO_PASSWORD = '';
  const AUTH_KEY = 'brandup-demo-auth';
  const LANGUAGE_KEY = 'brandup-language';
  const page = document.body.dataset.authPage || 'login';
  const isLoopbackHttp = window.location.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  const isHosted = ['http:', 'https:'].includes(window.location.protocol) && !isLoopbackHttp;
  const stage = document.querySelector('.auth-stage');
  const form = document.querySelector('[data-auth-form]');
  const status = document.querySelector('[data-auth-status]');

  const copy = {
    en: {
      language: 'Language', login: 'Sign in', register: 'Create account', forgot: 'Forgot password', reset: 'Reset password',
      loginKicker: 'WELCOME BACK', loginTitle: 'Your next idea starts here.', loginSub: 'Sign in to open your BrandUp workspace.',
      registerKicker: 'MAKE IT HAPPEN', registerTitle: 'Give your idea a place to grow.', registerSub: 'Create your demo profile and explore the BrandUp experience.',
      forgotKicker: 'ACCOUNT RECOVERY', forgotTitle: 'Let’s get you back in.', forgotSub: 'Enter your email address to start the password recovery demo.',
      resetKicker: 'NEW CREDENTIALS', resetTitle: 'Choose a new password.', resetSub: 'This is a visual reset flow. No account data is changed in this demo.',
      username: 'Username', password: 'Password', fullName: 'Full name', email: 'Email address', confirmPassword: 'Confirm password',
      usernamePlaceholder: 'Enter your username', passwordPlaceholder: 'Enter your password', fullNamePlaceholder: 'Your name', emailPlaceholder: 'name@example.com', confirmPlaceholder: 'Enter it again',
      remember: 'Remember me', forgotLink: 'Forgot password?', noAccount: 'New to BrandUp?', haveAccount: 'Already have an account?', createAccount: 'Create an account', goLogin: 'Sign in',
      demo: 'Demo access', demoDetail: 'Username: <strong>user</strong> &nbsp;·&nbsp; Password: <strong>[local demo credential removed from hosted release]</strong>',
      loginButton: 'Sign in to BrandUp', registerButton: 'Create demo profile', sendReset: 'Continue', savePassword: 'Save new password',
      registrationNote: 'Registration is a front-end preview only. No account is stored. Use the demo login credentials to enter.',
      forgotNote: 'No email will be sent. This flow demonstrates the recovery screens only.',
      resetNote: 'The demo password remains <strong>[local demo credential removed from hosted release]</strong>. This form does not change stored credentials.',
      badLogin: 'That demo login does not match. Use username <strong>user</strong> and password <strong>[local demo credential removed from hosted release]</strong>.',
      goodLogin: 'Welcome to BrandUp. Opening your workspace…',
      registerDone: 'Registration preview complete. No account was saved. Continue to sign in with the demo credentials.',
      forgotDone: 'Recovery request preview complete. No email was sent. Continue to the reset screen.',
      resetDone: 'Password reset preview complete. Your demo password is still <strong>[local demo credential removed from hosted release]</strong>. Return to sign in.',
      passwordMismatch: 'Your passwords do not match.', badEmail: 'Enter a valid email address.',
      reduceMotion: 'Continue',
      hostedLoginSub: 'Sign in with the email address provided by your workspace administrator.',
      hostedRegistrationUnavailable: 'Accounts are invitation-only. Ask your workspace owner for an invitation link.',
      hostedRecoveryUnavailable: 'Password recovery is not enabled for this deployment. Contact your workspace administrator.',
      hostedResetUnavailable: 'Password-reset links are not configured for this deployment. Contact your workspace administrator.',
    },
    fr: {
      language: 'Langue', login: 'Connexion', register: 'Créer un compte', forgot: 'Mot de passe oublié', reset: 'Réinitialiser le mot de passe',
      loginKicker: 'RAVI DE VOUS REVOIR', loginTitle: 'Votre prochaine idée commence ici.', loginSub: 'Connectez-vous pour ouvrir votre espace BrandUp.',
      registerKicker: 'DONNEZ VIE À VOS IDÉES', registerTitle: 'Offrez un espace à votre idée.', registerSub: 'Créez votre profil de démonstration et découvrez BrandUp.',
      forgotKicker: 'RÉCUPÉRATION DU COMPTE', forgotTitle: 'Retrouvons votre accès.', forgotSub: 'Saisissez votre e-mail pour lancer la démonstration de récupération.',
      resetKicker: 'NOUVEAUX IDENTIFIANTS', resetTitle: 'Choisissez un nouveau mot de passe.', resetSub: 'Il s’agit d’un parcours de démonstration. Aucune donnée de compte ne sera modifiée.',
      username: 'Nom d’utilisateur', password: 'Mot de passe', fullName: 'Nom complet', email: 'Adresse e-mail', confirmPassword: 'Confirmer le mot de passe',
      usernamePlaceholder: 'Saisissez votre nom d’utilisateur', passwordPlaceholder: 'Saisissez votre mot de passe', fullNamePlaceholder: 'Votre nom', emailPlaceholder: 'nom@exemple.com', confirmPlaceholder: 'Saisissez-le à nouveau',
      remember: 'Se souvenir de moi', forgotLink: 'Mot de passe oublié ?', noAccount: 'Nouveau sur BrandUp ?', haveAccount: 'Vous avez déjà un compte ?', createAccount: 'Créer un compte', goLogin: 'Se connecter',
      demo: 'Accès de démonstration', demoDetail: 'Identifiant : <strong>user</strong> &nbsp;·&nbsp; Mot de passe : <strong>[local demo credential removed from hosted release]</strong>',
      loginButton: 'Se connecter à BrandUp', registerButton: 'Créer un profil démo', sendReset: 'Continuer', savePassword: 'Enregistrer le mot de passe',
      registrationNote: 'Inscription en aperçu uniquement. Aucun compte n’est enregistré. Utilisez les identifiants de démonstration pour entrer.',
      forgotNote: 'Aucun e-mail ne sera envoyé. Ce parcours présente uniquement les écrans de récupération.',
      resetNote: 'Le mot de passe démo reste <strong>[local demo credential removed from hosted release]</strong>. Ce formulaire ne modifie aucun identifiant.',
      badLogin: 'Ces identifiants ne correspondent pas. Utilisez <strong>user</strong> et <strong>[local demo credential removed from hosted release]</strong>.',
      goodLogin: 'Bienvenue sur BrandUp. Ouverture de votre espace…',
      registerDone: 'Aperçu de l’inscription terminé. Aucun compte enregistré. Connectez-vous avec les identifiants démo.',
      forgotDone: 'Aperçu de récupération terminé. Aucun e-mail envoyé. Passez à la réinitialisation.',
      resetDone: 'Aperçu de réinitialisation terminé. Le mot de passe démo reste <strong>[local demo credential removed from hosted release]</strong>. Revenez à la connexion.',
      passwordMismatch: 'Les mots de passe ne correspondent pas.', badEmail: 'Saisissez une adresse e-mail valide.', reduceMotion: 'Continuer',
      hostedLoginSub: 'Connectez-vous avec l’adresse e-mail fournie par le responsable de votre espace.',
      hostedRegistrationUnavailable: 'Les comptes sont créés sur invitation. Demandez un lien d’invitation au responsable de votre espace.',
      hostedRecoveryUnavailable: 'La récupération du mot de passe n’est pas activée sur ce déploiement. Contactez le responsable de votre espace.',
      hostedResetUnavailable: 'Les liens de réinitialisation ne sont pas configurés sur ce déploiement. Contactez le responsable de votre espace.',
    },
    ar: {
      language: 'اللغة', login: 'تسجيل الدخول', register: 'إنشاء حساب', forgot: 'نسيت كلمة المرور', reset: 'إعادة تعيين كلمة المرور',
      loginKicker: 'مرحباً بعودتك', loginTitle: 'فكرتك القادمة تبدأ من هنا.', loginSub: 'سجّل الدخول للوصول إلى مساحة عملك في BrandUp.',
      registerKicker: 'ابدأ بتحويل فكرتك إلى واقع', registerTitle: 'امنح فكرتك مساحة للنمو.', registerSub: 'أنشئ ملفاً تجريبياً واستكشف إمكانات BrandUp.',
      forgotKicker: 'استعادة الحساب', forgotTitle: 'استعد إمكانية الدخول إلى حسابك.', forgotSub: 'أدخل بريدك الإلكتروني لعرض خطوات استعادة كلمة المرور.',
      resetKicker: 'بيانات دخول جديدة', resetTitle: 'اختر كلمة مرور جديدة.', resetSub: 'هذه واجهة تجريبية فقط؛ لن يتم تغيير بيانات حسابك.',
      username: 'اسم المستخدم', password: 'كلمة المرور', fullName: 'الاسم الكامل', email: 'البريد الإلكتروني', confirmPassword: 'تأكيد كلمة المرور',
      usernamePlaceholder: 'أدخل اسم المستخدم', passwordPlaceholder: 'أدخل كلمة المرور', fullNamePlaceholder: 'اسمك', emailPlaceholder: 'name@example.com', confirmPlaceholder: 'أعد إدخالها',
      remember: 'تذكر بيانات دخولي', forgotLink: 'نسيت كلمة المرور؟', noAccount: 'جديد على BrandUp؟', haveAccount: 'لديك حساب بالفعل؟', createAccount: 'أنشئ حساباً', goLogin: 'تسجيل الدخول',
      demo: 'بيانات الدخول التجريبية', demoDetail: 'اسم المستخدم: <strong>user</strong> &nbsp;·&nbsp; كلمة المرور: <strong>[local demo credential removed from hosted release]</strong>',
      loginButton: 'تسجيل الدخول إلى BrandUp', registerButton: 'إنشاء حساب تجريبي', sendReset: 'متابعة', savePassword: 'حفظ كلمة المرور الجديدة',
      registrationNote: 'هذا التسجيل للعرض التجريبي فقط؛ لن يُنشأ حساب فعلي ولن تُحفظ بياناته. استخدم بيانات الدخول التجريبية لتسجيل الدخول.',
      forgotNote: 'لن يتم إرسال أي رسالة بريد إلكتروني. تعرض هذه الخطوات واجهة استعادة كلمة المرور فقط.',
      resetNote: 'تبقى كلمة المرور التجريبية <strong>[local demo credential removed from hosted release]</strong>. لن يغيّر هذا النموذج بيانات الدخول.',
      badLogin: 'بيانات الدخول غير صحيحة. استخدم اسم المستخدم <strong>user</strong> وكلمة المرور <strong>[local demo credential removed from hosted release]</strong>.',
      goodLogin: 'مرحباً بك في BrandUp. جارٍ فتح مساحة عملك…',
      registerDone: 'اكتملت معاينة التسجيل. لم يتم إنشاء حساب أو حفظ بيانات. يمكنك الآن تسجيل الدخول باستخدام البيانات التجريبية.',
      forgotDone: 'اكتملت معاينة استعادة كلمة المرور. لم يتم إرسال أي بريد إلكتروني. انتقل إلى شاشة إعادة التعيين.',
      resetDone: 'اكتملت معاينة إعادة التعيين. ما زالت كلمة المرور التجريبية <strong>[local demo credential removed from hosted release]</strong>. عُد إلى صفحة تسجيل الدخول.',
      passwordMismatch: 'كلمتا المرور غير متطابقتين.', badEmail: 'أدخل عنوان بريد إلكتروني صحيحاً.', reduceMotion: 'متابعة',
      hostedLoginSub: 'سجّل الدخول باستخدام البريد الإلكتروني الذي زوّدك به مسؤول مساحة العمل.',
      hostedRegistrationUnavailable: 'إنشاء الحسابات متاح عبر الدعوات فقط. اطلب رابط دعوة من مسؤول مساحة العمل.',
      hostedRecoveryUnavailable: 'استعادة كلمة المرور غير مفعّلة في هذا النشر. تواصل مع مسؤول مساحة العمل.',
      hostedResetUnavailable: 'روابط إعادة تعيين كلمة المرور غير مُعدّة في هذا النشر. تواصل مع مسؤول مساحة العمل.',
    }
  };

  let language = 'en';
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (['en', 'fr', 'ar'].includes(saved)) language = saved;
  } catch (_) { /* Local file and private-mode fallback */ }

  function t(key) { return (copy[language] && copy[language][key]) || copy.en[key] || key; }
  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (copy[language][key]) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (copy[language][key]) el.innerHTML = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    const select = document.querySelector('[data-auth-language]');
    if (select) select.value = language;
    document.title = `BrandUp — ${t(page)}`;
  }
  function setStatus(message, kind = 'success', html = false) {
    if (!status) return;
    status.className = `auth-status visible${kind === 'error' ? ' error' : ''}`;
    if (html) status.innerHTML = message; else status.textContent = message;
  }
  function navigateWithTransition(href) {
    if (!stage) { window.location.href = href; return; }
    stage.classList.add('is-leaving');
    window.setTimeout(() => { window.location.href = href; }, 190);
  }
  function saveLanguage(next) {
    if (!['en', 'fr', 'ar'].includes(next)) return;
    language = next;
    try { localStorage.setItem(LANGUAGE_KEY, next); } catch (_) { /* graceful fallback */ }
    applyLanguage();
    applyHostedAccessPolicy();
  }
  function applyHostedAccessPolicy() {
    if (!isHosted) return;
    const demoNote = document.querySelector('.auth-demo-note');
    const loginLabel = document.querySelector('label[for="username"]');
    const loginInput = document.getElementById('username');
    const forgotLink = document.querySelector('a[href="forgot-password.html"]');
    const registerLink = document.querySelector('a[href="register.html"]');
    const formFields = form?.querySelector('.auth-fields');
    const submitButton = form?.querySelector('[type="submit"]');

    if (page === 'login') {
      if (demoNote) demoNote.hidden = true;
      if (loginLabel) loginLabel.textContent = t('email');
      if (loginInput) {
        loginInput.type = 'email';
        loginInput.autocomplete = 'username';
        loginInput.placeholder = t('emailPlaceholder');
      }
      const subtitle = document.querySelector('[data-i18n="loginSub"]');
      if (subtitle) subtitle.textContent = t('hostedLoginSub');
      if (forgotLink) forgotLink.hidden = true;
      if (registerLink) registerLink.hidden = true;
      const rememberRow = document.querySelector('.auth-row');
      if (rememberRow) rememberRow.hidden = true;
    } else if (['register', 'forgot', 'reset'].includes(page)) {
      if (formFields) formFields.hidden = true;
      if (submitButton) submitButton.hidden = true;
      if (form) {
        form.querySelectorAll('input, button[type="submit"]').forEach(control => { control.disabled = true; });
      }
      if (demoNote) demoNote.hidden = true;
      const messageKey = page === 'register' ? 'hostedRegistrationUnavailable'
        : page === 'forgot' ? 'hostedRecoveryUnavailable' : 'hostedResetUnavailable';
      setStatus(t(messageKey));
      if (registerLink) registerLink.hidden = true;
      if (forgotLink) forgotLink.hidden = true;
      const createLink = document.querySelector('a[href="register.html"]');
      if (createLink) createLink.hidden = true;
    }
  }

  function alreadySignedIn() {
    // Hosted sessions are established by the HttpOnly backend cookie. A local
    // demo flag must never redirect a hosted login page or create a redirect loop.
    if (isHosted) return false;
    let signedIn = false;
    try { signedIn = localStorage.getItem(AUTH_KEY) === 'demo-user'; } catch (_) {}
    try { signedIn = signedIn || sessionStorage.getItem(AUTH_KEY) === 'demo-user'; } catch (_) {}
    return signedIn;
  }

  let hostedRestoreController = null;
  async function restoreHostedSession() {
    if (!isHosted || page !== 'login' || typeof fetch !== 'function') return;
    const controller = new AbortController();
    hostedRestoreController = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch('../api/v1/session', {
        method: 'GET', credentials: 'same-origin', signal: controller.signal,
        headers: { 'Accept': 'application/json' }, cache: 'no-store'
      });
      if (!response.ok) return;
      const payload = await response.json();
      if (controller.signal.aborted) return;
      if (!payload?.authenticated || typeof payload.csrfToken !== 'string' || !payload.csrfToken) return;
      // The server cookie proves identity. These tab-local markers only let the
      // synchronous app bootstrap know that this tab has recovered its own CSRF token.
      sessionStorage.setItem('brandup-backend-csrf', payload.csrfToken);
      sessionStorage.setItem('brandup-backend-session', '1');
      sessionStorage.setItem(AUTH_KEY, 'demo-user');
      localStorage.removeItem(AUTH_KEY);
      window.location.replace('../index.html');
    } catch (_) {
      // A network/storage failure leaves the login form usable; it never grants access.
    } finally {
      window.clearTimeout(timeoutId);
      if (hostedRestoreController === controller) hostedRestoreController = null;
    }
  }

  if (alreadySignedIn() && page !== 'reset') {
    window.location.replace('../index.html');
    return;
  }

  document.querySelector('[data-auth-language]')?.addEventListener('change', e => saveLanguage(e.target.value));
  document.querySelectorAll('[data-auth-transition]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      navigateWithTransition(link.getAttribute('href'));
    });
  });
  document.querySelectorAll('[data-show-password]').forEach(button => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.showPassword);
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
      button.textContent = input.type === 'password' ? (language === 'fr' ? 'Voir' : language === 'ar' ? 'عرض' : 'Show') : (language === 'fr' ? 'Masquer' : language === 'ar' ? 'إخفاء' : 'Hide');
    });
  });

  function enterDashboard() {
    const remember = !!form?.elements?.remember?.checked;
    try { localStorage.removeItem(AUTH_KEY); } catch (_) {}
    try { sessionStorage.removeItem(AUTH_KEY); } catch (_) {}
    if (remember) {
      try { localStorage.setItem(AUTH_KEY, 'demo-user'); } catch (_) { /* Query token below is the no-storage fallback */ }
    } else {
      try { sessionStorage.setItem(AUTH_KEY, 'demo-user'); } catch (_) { /* Query token below is the no-storage fallback */ }
    }
    setStatus(t('goodLogin'));
    window.setTimeout(() => { window.location.replace('../index.html?demoSession=brandup-demo'); }, 240);
  }

  async function enterBackendDashboard(username, password) {
    const normalized = String(username || '').trim();
    const email = isLoopbackHttp && normalized.toLowerCase() === DEMO_USERNAME ? '[local demo account disabled in hosted release]' : normalized;
    setStatus('Connecting to the BrandUp backend…');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('../api/v1/auth/login', {
        method: 'POST', credentials: 'same-origin', signal: controller.signal,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      let payload = {};
      try { payload = await response.json(); } catch (_) {}
      if (!response.ok) {
        const message = payload?.detail?.message || payload?.message ||
          (response.status === 404 ? 'The BrandUp sign-in service is unavailable. Please contact your workspace administrator.' : 'Sign-in failed. Check your email and password.');
        throw new Error(message);
      }
      if (!payload.authenticated || !payload.csrfToken) throw new Error('The backend returned an incomplete session response.');
      try {
        sessionStorage.setItem('brandup-backend-csrf', payload.csrfToken);
        sessionStorage.setItem(AUTH_KEY, 'demo-user');
        sessionStorage.setItem('brandup-backend-session', '1');
        localStorage.removeItem(AUTH_KEY);
      } catch (_) { throw new Error('This browser could not keep the session state. Enable session storage and try again.'); }
      setStatus(t('goodLogin'));
      window.setTimeout(() => { window.location.replace('../index.html?demoSession=brandup-demo&backend=1'); }, 180);
    } catch (error) {
      const message = error?.name === 'AbortError'
        ? 'BrandUp sign-in timed out. Check that the local backend is running, then try again.'
        : (error?.message || 'Backend sign-in failed. Please try again.');
      setStatus(message, 'error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      // Do not let a background session restore race a deliberate fresh sign-in
      // and overwrite its newer CSRF token in this tab.
      hostedRestoreController?.abort();
      if (isHosted && ['register', 'forgot', 'reset'].includes(page)) return;
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      if (page === 'login') {
        const username = String(data.get('username') || '').trim().toLowerCase();
        const password = String(data.get('password') || '');
        if (window.location.protocol !== 'file:') {
          void enterBackendDashboard(username, password);
        } else if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
          enterDashboard();
        } else {
          setStatus(t('badLogin'), 'error', true);
          form.querySelectorAll('input').forEach(input => input.setAttribute('aria-invalid', input.type !== 'checkbox' && !input.value ? 'true' : 'false'));
        }
        return;
      }
      if (page === 'register') {
        const password = String(data.get('password') || '');
        const confirm = String(data.get('confirmPassword') || '');
        if (password !== confirm) { setStatus(t('passwordMismatch'), 'error'); return; }
        setStatus(t('registerDone'));
        return;
      }
      if (page === 'forgot') {
        const email = String(data.get('email') || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus(t('badEmail'), 'error'); return; }
        setStatus(t('forgotDone'));
        window.setTimeout(() => navigateWithTransition('reset-password.html?demo=1'), 650);
        return;
      }
      if (page === 'reset') {
        const password = String(data.get('password') || '');
        const confirm = String(data.get('confirmPassword') || '');
        if (password !== confirm) { setStatus(t('passwordMismatch'), 'error'); return; }
        setStatus(t('resetDone'), 'success', true);
      }
    });
  }

  document.querySelector('[data-reset-return]')?.addEventListener('click', event => {
    event.preventDefault();
    navigateWithTransition('login.html');
  });

  applyLanguage();
  applyHostedAccessPolicy();
  void restoreHostedSession();
})();
