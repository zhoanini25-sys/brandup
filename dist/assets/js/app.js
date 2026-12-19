const icons = {
      menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>',
      radar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2"/><path d="M12 4.5V12l5.4 5.4M4.5 12H12"/></svg>',
      feed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 5h14v14H5zM8 9h8M8 12h8M8 15h5"/></svg>',
      market: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19V9M12 19V5M19 19v-7"/><path d="M3 19h18"/></svg>',
      brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/><path d="m19 3 .7 1.8L21.5 5.5l-1.8.7L19 8l-.7-1.8-1.8-.7 1.8-.7L19 3Z"/></svg>',
      content: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h14v16H5zM8 8h8M8 12h6M8 16h4"/></svg>',
      inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 15.5v-9Z"/><path d="m5 7 7 5 7-5"/></svg>',
      report: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h9l3 3v15H6z"/><path d="M15 3v4h4M9 12h6M9 16h6"/></svg>',
      activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17 9 12l3 3 7-8"/><path d="M4 20h16"/></svg>',
      settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z"/></svg>',
      bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>',
      plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 7v5m6-5v5M7 12h10v2a5 5 0 0 1-5 5v2m0-7V4"/><path d="M5 7h4m6 0h4"/></svg>',
      help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M9.7 9a2.4 2.4 0 1 1 4.1 1.7c-.9.8-1.8 1.2-1.8 2.6M12 16.8h.01"/></svg>',
      sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
      moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/></svg>',
      plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
      arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
      spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/></svg>',
      search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/></svg>',
      check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 12 4 4 8-9"/></svg>',
      clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
      trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 16 9 11l3 3 7-8"/><path d="M15 6h4v4"/></svg>',
      close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 6 12 12M18 6 6 18"/></svg>',
      download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v11M8 11l4 4 4-4M5 19h14"/></svg>',
      refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 8a7.5 7.5 0 0 0-13.8-1L4 9M5 5v4h4M5 16a7.5 7.5 0 0 0 13.8 1L20 15m-1 4v-4h-4"/></svg>',
      building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V6.5L12 3l8 3.5V20M2.5 20h19M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M10 20v-4h4v4"/></svg>',
      user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
      users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.5"/></svg>',
      pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
      shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 20 6v5c0 5-3.4 8.1-8 10-4.6-1.9-8-5-8-10V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>',
      file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/></svg>',
      play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m8 5 11 7-11 7V5Z"/></svg>',
      pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 5h3v14H8zM15 5h3v14h-3z"/></svg>'
    };
    const icon = (name, size = 16) => `<span style="width:${size}px;height:${size}px;display:inline-grid;place-items:center">${icons[name] || icons.grid}</span>`;
    const nav = [
      { id:'overview', label:'Overview', icon:'grid', group:'Workspaces' },
      { id:'agent', label:'AI Agent', icon:'spark', group:'Workspaces' },
      { id:'radar', label:'Competitor radar', icon:'radar', group:'Workspaces' },
      { id:'feed', label:'Competition feed', icon:'feed', group:'Workspaces' },
      { id:'market', label:'Market research', icon:'market', group:'Workspaces' },
      { id:'brand', label:'Brander Studio', icon:'brand', group:'Create' },
      { id:'inbox', label:'Customer inbox', icon:'inbox', group:'Operate' },
      { id:'notifications', label:'Notifications', icon:'bell', group:'Operate' },
      { id:'reports', label:'Reports & automation', icon:'report', group:'Operate' },
      { id:'business', label:'Business & account', icon:'building', group:'Manage' },
      { id:'integrations', label:'Integrations', icon:'plug', group:'Manage' },
      { id:'settings', label:'Settings', icon:'settings', group:'Preferences' }
    ];
    const desktopOffline = window.BrandUpDesktop?.isAvailable === true;
    let storageFailureNoticeShown = false;
    const storageReadFailures = new Set();
    const notifyLocalStorageFailure = () => {
      if (storageFailureNoticeShown) return;
      storageFailureNoticeShown = true;
      showToast(desktopOffline
        ? 'A local storage limit prevented this change. Free space or remove older drafts, then try again.'
        : 'Browser storage is unavailable or full. This change may not persist after you leave or reload this page.');
    };
    const localStateStorage = {
      getItem: key => {
        if (window.BrandUpDesktop?.isAvailable) return window.BrandUpDesktop.getItem(key);
        try { return localStorage.getItem(key); }
        catch (_) { storageReadFailures.add(String(key)); return null; }
      },
      setItem: (key, value) => {
        if (storageReadFailures.has(String(key))) {
          showToast('BrandUp could not read this saved setting and is preserving its original record. Reload or recover storage before replacing it.');
          throw new Error('Saved setting is quarantined after a storage read failure.');
        }
        if (window.BrandUpDesktop?.isAvailable) {
          try { window.BrandUpDesktop.setItem(key, value); storageFailureNoticeShown = false; }
          catch (error) { notifyLocalStorageFailure(); throw error; }
        } else { try { localStorage.setItem(key, value); storageFailureNoticeShown = false; } catch (error) { notifyLocalStorageFailure(); throw error; } }
      },
      removeItem: key => {
        if (storageReadFailures.has(String(key))) throw new Error('Saved setting is quarantined after a storage read failure.');
        if (window.BrandUpDesktop?.isAvailable) window.BrandUpDesktop.removeItem(key);
        else localStorage.removeItem(key);
      }
    };
    const savedLanguage = localStateStorage.getItem('brandup-language');
    const savedTheme = localStateStorage.getItem('brandup-theme');
    const savedDisplayMode = localStateStorage.getItem('brandup-display-mode');
    const legacyDarkThemes = ['brand-dark','ocean-dark','forest-dark'];
    const initialDisplayMode = ['light','dark'].includes(savedDisplayMode) ? savedDisplayMode : (legacyDarkThemes.includes(savedTheme) ? 'dark' : 'light');
    // Keep unreadable persisted records intact. Falling back to defaults is useful
    // for availability, but writing those defaults over damaged data would turn a
    // recoverable read problem into permanent data loss.
    const MAX_PERSISTED_UI_COLLECTION_ITEMS = 200;
    const MAX_PERSISTED_UI_VALUE_BYTES = 1_048_576;
    const MAX_PERSISTED_UI_BATCH_BYTES = 16 * 1_048_576;
    const persistedUiByteLength = value => {
      if (typeof TextEncoder !== 'function') throw new Error('Safe UTF-8 storage accounting is unavailable.');
      return new TextEncoder().encode(value).byteLength;
    };
    const unreadableStateKeys = new Set();
    const notifiedUnreadableStateKeys = new Set();
    const readDemoStore = (key, fallback) => {
      let raw;
      try { raw = localStateStorage.getItem(key); }
      catch (_) { unreadableStateKeys.add(key); return fallback; }
      if (storageReadFailures.has(key)) { unreadableStateKeys.add(key); return fallback; }
      if (raw === null) return fallback;
      try {
        if (persistedUiByteLength(raw) > MAX_PERSISTED_UI_VALUE_BYTES) {
          unreadableStateKeys.add(key);
          return fallback;
        }
        return JSON.parse(raw);
      }
      catch (_) { unreadableStateKeys.add(key); return fallback; }
    };
    const writeDemoStore = (key, value) => {
      if (unreadableStateKeys.has(key)) {
        if (!notifiedUnreadableStateKeys.has(key)) {
          notifiedUnreadableStateKeys.add(key);
          showToast('BrandUp found unreadable saved data for this section and preserved the original. Changes here are temporary until the data is recovered.');
        }
        return false;
      }
      try {
        const serialized = JSON.stringify(value);
        if (typeof serialized !== 'string' || persistedUiByteLength(serialized) > MAX_PERSISTED_UI_VALUE_BYTES) {
          showToast('This section is too large to save safely. Reduce the amount of saved history and try again.');
          return false;
        }
        localStateStorage.setItem(key, serialized);
        return true;
      } catch (_) { notifyLocalStorageFailure(); return false; }
    };
    // Persist related records as one logical unit. Browser storage is synchronous,
    // so use compensating rollback if any member fails. Desktop uses a single
    // SQLite transaction through the native bridge.
    const writeDemoStores = entries => {
      if (!Array.isArray(entries) || entries.length === 0) return true;
      const seen = new Set();
      const prepared = [];
      let batchBytes = 0;
      try {
        for (const entry of entries) {
          if (!entry || typeof entry.key !== 'string' || seen.has(entry.key)) return false;
          seen.add(entry.key);
          if (unreadableStateKeys.has(entry.key)) {
            if (!notifiedUnreadableStateKeys.has(entry.key)) {
              notifiedUnreadableStateKeys.add(entry.key);
              showToast('BrandUp found unreadable saved data for this section and preserved the original. Changes here are temporary until the data is recovered.');
            }
            return false;
          }
          const serialized = JSON.stringify(entry.value);
          if (typeof serialized !== 'string') return false;
          const byteLength = persistedUiByteLength(serialized);
          if (byteLength > MAX_PERSISTED_UI_VALUE_BYTES) {
            showToast('This section is too large to save safely. Reduce the amount of saved history and try again.');
            return false;
          }
          batchBytes += byteLength;
          if (batchBytes > MAX_PERSISTED_UI_BATCH_BYTES) {
            showToast('This change exceeds BrandUp’s local save limit. Reduce the amount of saved history and try again.');
            return false;
          }
          prepared.push({key:entry.key, value:serialized});
        }
        if (desktopOffline && typeof window.BrandUpDesktop?.setItems === 'function') {
          window.BrandUpDesktop.setItems(prepared);
          return true;
        }
        const before = prepared.map(({key}) => ({key, value:localStateStorage.getItem(key)}));
        const committed = [];
        try {
          for (const item of prepared) {
            localStateStorage.setItem(item.key, item.value);
            committed.push(item.key);
          }
          return true;
        } catch (writeError) {
          let rollbackComplete = true;
          for (const prior of before.filter(item => committed.includes(item.key)).reverse()) {
            try {
              if (prior.value === null) localStateStorage.removeItem(prior.key);
              else localStateStorage.setItem(prior.key, prior.value);
            } catch (_) { rollbackComplete = false; }
          }
          if (!rollbackComplete) {
            committed.forEach(key => unreadableStateKeys.add(key));
            showToast('A storage failure interrupted a multi-part save and rollback was incomplete. Some local data may be inconsistent; do not overwrite this section until it is recovered.');
          }
          throw writeError;
        }
      } catch (_) {
        notifyLocalStorageFailure();
        return false;
      }
    };
    const readDemoArray = (key, fallback=[]) => {
      const value = readDemoStore(key, fallback);
      if (!Array.isArray(value)) {
        unreadableStateKeys.add(key);
        return fallback;
      }
      if (value.length > MAX_PERSISTED_UI_COLLECTION_ITEMS
        || value.some(item => !item || typeof item !== 'object' || Array.isArray(item))) {
        // Keep the UI responsive without truncating or overwriting the original
        // record. The affected collection stays read-only until recovery.
        unreadableStateKeys.add(key);
        return value.slice(0, MAX_PERSISTED_UI_COLLECTION_ITEMS)
          .filter(item => item && typeof item === 'object' && !Array.isArray(item));
      }
      return value;
    };
    const readDemoObject = (key, fallback={}) => {
      const value = readDemoStore(key, fallback);
      if (value && typeof value === 'object' && !Array.isArray(value)) return {...fallback,...value};
      unreadableStateKeys.add(key);
      return {...fallback};
    };
    const readDemoString = (key, fallback='') => {
      const value = readDemoStore(key, fallback);
      if (typeof value === 'string' && value.length > 0 && value.length <= 512) return value;
      if (value !== fallback) unreadableStateKeys.add(key);
      return fallback;
    };
    const normalizeApiProfiles = (value, { ensureDefault = true } = {}) => {
      const cleaned = (Array.isArray(value) ? value : []).filter(profile =>
      profile && typeof profile === 'object' && !Array.isArray(profile) &&
      typeof profile.id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(profile.id) &&
      typeof profile.name === 'string' && typeof profile.provider === 'string' &&
      typeof profile.baseUrl === 'string' && typeof profile.model === 'string'
      ).slice(0, 20).map(profile => ({
        id: profile.id, name: profile.name.slice(0, 60), provider: profile.provider.slice(0, 80),
        baseUrl: profile.baseUrl.slice(0, 500), model: profile.model.slice(0, 120),
        isDefault: profile.isDefault === true, credentialConfigured: profile.credentialConfigured === true,
        enabled: profile.enabled !== false, updatedAt: typeof profile.updatedAt === 'string' ? profile.updatedAt.slice(0, 40) : ''
      }));
      let defaultChosen = false;
      cleaned.forEach(profile => { if (profile.isDefault && !defaultChosen) defaultChosen = true; else profile.isDefault = false; });
      // Local demo profiles need a usable initial selection; the backend remains authoritative
      // and may intentionally persist a workspace with no default provider selected.
      if (ensureDefault && cleaned.length && !defaultChosen) cleaned[0].isDefault = true;
      return cleaned;
    };
    const demoBusinessSeed = { name:'Local Growth Studio', category:'Food & beverage', website:'https://example.com', description:'A neighbourhood business focused on thoughtful service and repeat customers.', email:'hello@example.com', phone:'+213 555 010 204', country:'Algeria', city:'Algiers', address:'Centre district', timezone:'Africa/Algiers' };
    const demoBranchSeed = [
      { id:'loc-1', name:'Centre district', address:'Main Street, Centre district', city:'Algiers', status:'Main location' },
      { id:'loc-2', name:'University quarter', address:'University Avenue', city:'Algiers', status:'Active branch' }
    ];
    const demoWorkspaceSeed = [{id:'ws-1',name:'Local growth team',subtitle:'Algiers · Main workspace'},{id:'ws-2',name:'BrandUp Demo Store',subtitle:'Retail · Demo workspace'},{id:'ws-3',name:'Northside Studio',subtitle:'Services · Demo workspace'}];
    const demoTeamSeed = [
      { id:'team-1', name:'Sidahmed Maverick', email:'sidahmed@example.com', role:'Owner', status:'Active', initials:'SM' },
      { id:'team-2', name:'Lina Benali', email:'lina@example.com', role:'Marketing manager', status:'Active', initials:'LB' },
      { id:'team-3', name:'Yacine Amrani', email:'yacine@example.com', role:'Analyst', status:'Invited', initials:'YA' }
    ];
    const defaultIntegrationCatalog = window.BrandUpIntegrationCatalog.DEFAULTS;
    const mergeIntegrationCatalog = window.BrandUpIntegrationCatalog.merge;
    const defaultBrandProfile = () => window.BrandUpBrandStudio ? window.BrandUpBrandStudio.normalizeProfile(readDemoObject('brandup-brand-profile', window.BrandUpBrandStudio.DEFAULT_PROFILE)) : {};
    let activeLeafletMap = null;
    const state = {
      view:'overview', feedFilter:'All activity', radarRadius:'5 km', inboxThread:0, brandTab:'foundation', brandProfile:defaultBrandProfile(),
      language:['en','fr','ar'].includes(savedLanguage) ? savedLanguage : 'en',
      theme:['light','brand-dark','ocean-light','ocean-dark','grove-light','forest-dark'].includes(savedTheme) ? savedTheme : 'light',
      appearanceMode:initialDisplayMode,
      businessTab:'business', agentTab:'overview', settingsTab:'appearance', apiEditingId:null, apiProfiles:(desktopOffline||window.BRANDUP_CONFIG?.backendSessionReady)?[]:normalizeApiProfiles(readDemoArray('brandup-ai-api-profiles',[])), onboardingDone:readDemoObject('brandup-onboarding-done',desktopOffline?{profile:false,location:false,team:false,context:false}:{profile:true,location:false,team:false,context:false}),
      business:readDemoObject('brandup-demo-business',desktopOffline?{name:'',category:'Other',website:'',description:'',email:'',phone:'',country:'',city:'',address:'',timezone:'Africa/Algiers'}:demoBusinessSeed),
      branches:desktopOffline?readDemoArray('brandup-demo-branches',[]):readDemoArray('brandup-demo-branches',demoBranchSeed),
      team:desktopOffline?readDemoArray('brandup-demo-team',[]):readDemoArray('brandup-demo-team',demoTeamSeed),
      workspaces:desktopOffline?[{id:window.BrandUpDesktop?.status?.localWorkspaceId||'local-workspace',name:'My Local Workspace',subtitle:'Stored on this device'}]:(()=>{const saved=readDemoArray('brandup-demo-workspaces',demoWorkspaceSeed);return saved.length?saved:demoWorkspaceSeed;})(),
      activeWorkspace:desktopOffline?(window.BrandUpDesktop?.status?.localWorkspaceId||'local-workspace'):readDemoString('brandup-active-workspace','ws-1'),
      accountProfile:readDemoObject('brandup-demo-account',desktopOffline?{name:'Local owner',email:'',language:['en','fr','ar'].includes(savedLanguage)?savedLanguage:'en'}:{name:'Sidahmed Maverick',email:'sidahmed@example.com',language:['en','fr','ar'].includes(savedLanguage)?savedLanguage:'en'}),
      accountSessions:[],
      agentDraft:'',
      agentRuns:desktopOffline?readDemoArray('brandup-agent-runs',[]).filter(run=>typeof run?.draftId==='string'&&run.summary==='Native Rust offline planner · deterministic rules · no network'):window.BRANDUP_CONFIG?.backendSessionReady?[]:readDemoArray('brandup-agent-runs',[
        {id:'run-1042',title:'Weekly competitor scan',status:'Completed',progress:100,when:'18 min ago',summary:'24 businesses reviewed · 3 useful signals',steps:['Read competitor watchlist','Checked public business pages','Compared offer and activity changes','Prepared three recommendations'],tools:['Competitor watchlist','Public page monitor','Market signal analyzer'],deliverable:'Weekly competitor brief'},
        {id:'run-1041',title:'Draft weekday morning campaign',status:'Running',progress:55,when:'Now',summary:'Campaign draft is being prepared for review',steps:['Read business context','Compare nearby demand signals','Draft campaign with one clear promise','Return draft for approval'],tools:['Business context','Market research','Campaign writer'],deliverable:'Weekday morning campaign'},
        {id:'run-1040',title:'Market pricing update',status:'Queued',progress:0,when:'Queued 6 min ago',summary:'Waiting for an available demo execution slot',steps:['Read price benchmarks','Compare offer ranges','Summarize pricing position'],tools:['Pricing benchmark','Market analyzer'],deliverable:'Pricing snapshot'},
        {id:'run-1039',title:'Review social activity references',status:'Failed',progress:35,when:'Yesterday',summary:'A public reference was unavailable. Retry is available.',steps:['Read the monitoring list','Open public references','Summarize recent activity'],tools:['Reference monitor','Activity summarizer'],deliverable:'Social activity note'}
      ]),
      approvals:desktopOffline?[]:readDemoArray('brandup-agent-approvals',[
        {id:'ap-1',title:'Weekday morning campaign',kind:'Campaign draft',requested:'2 captions · 3 language variants',status:'Pending',owner:'BrandUp Agent'},
        {id:'ap-2',title:'Suggested reply to Instagram DM',kind:'Customer response',requested:'Price and opening-hours question',status:'Pending',owner:'Inbox assistant'},
        {id:'ap-3',title:'Competitor response angle',kind:'Marketing recommendation',requested:'Respond to Café Atlas weekday offer',status:'Approved',owner:'BrandUp Agent'}
      ]),
      memories:readDemoArray('brandup-agent-memory',desktopOffline?[]:[{id:'mem-1',text:'Prioritize local offers over broad discounting',source:'Feedback applied yesterday'},{id:'mem-2',text:'Always ask before sending messages',source:'Approval preference'},{id:'mem-3',text:'Prepare content in Darija, French and English',source:'Language preference'}]),
      conversations:readDemoArray('brandup-agent-conversations',desktopOffline?[]:[{id:'conv-1',title:'Weekday morning opportunity',preview:'Find the clearest opportunity for weekday mornings…',when:'Today',saved:true},{id:'conv-2',title:'Competitor pricing review',preview:'Compare our brunch offer with nearby competitors…',when:'Yesterday',saved:true},{id:'conv-3',title:'Brand voice directions',preview:'Build a consistent voice for local campaigns…',when:'12 Dec',saved:false}]),
      deliverables:desktopOffline?readDemoArray('brandup-agent-deliverables',[]).filter(item=>typeof item?.draftId==='string'):readDemoArray('brandup-agent-deliverables',[{id:'del-1',name:'Weekly competitor brief',type:'Research report',date:'Today',size:'PDF · Demo'},{id:'del-2',name:'Weekday morning campaign',type:'Campaign draft',date:'Today',size:'DOC · Demo'},{id:'del-3',name:'Market pricing snapshot',type:'Market analysis',date:'Yesterday',size:'CSV · Demo'}]),
      notificationFilter:'All',
      notifications:desktopOffline?[]:readDemoArray('brandup-ops-notifications',[
        {id:'nt-1',type:'Approval',title:'Campaign draft needs your approval',message:'Two captions and three language variants are ready for review.',time:'4 min ago',unread:true,action:'approvals'},
        {id:'nt-2',type:'Competitor',title:'Café Atlas launched a weekday offer',message:'A new fixed-price brunch promotion was added to the competition feed.',time:'18 min ago',unread:true,action:'feed'},
        {id:'nt-3',type:'Agent',title:'Weekly competitor brief is ready',message:'The Agent completed its review and saved a report to Deliverables.',time:'42 min ago',unread:true,action:'deliverables'},
        {id:'nt-4',type:'Integration',title:'Instagram connection is available',message:'Connect a demo account to preview the future social publishing workflow.',time:'1 hour ago',unread:true,action:'integrations'},
        {id:'nt-5',type:'System',title:'Monthly intelligence usage is at 63%',message:'You have 14 of 22 demo intelligence runs remaining this month.',time:'Today · 09:10',unread:false,action:'settings'},
        {id:'nt-6',type:'Competitor',title:'New review pattern detected',message:'Kawa Studio is receiving more mentions of fast service in sample reviews.',time:'Yesterday',unread:false,action:'radar'}
      ]),
      notificationPreferences:readDemoObject('brandup-ops-notification-prefs',{agent:true,approvals:true,competitors:true,integrations:true,weekly:true}),
      integrationTab:'All',
      integrationSearch:'',
      integrations:mergeIntegrationCatalog(desktopOffline?[]:readDemoArray('brandup-demo-integrations',defaultIntegrationCatalog))
    };
    writeDemoStore('brandup-demo-integrations',state.integrations);
    if (unreadableStateKeys.size || storageReadFailures.size) {
      queueMicrotask(() => showToast('Some saved BrandUp data could not be read. The original records were preserved; affected sections may be temporarily read-only until recovery.'));
    }
    const backendAgentOutputs = new Map();
    const translations = {
      fr: {"Workspace connections":"Connexions de l’espace de travail","Active":"Actif","Email and push":"E-mail et notifications push","In-app delivery is active for this demo. Email and push delivery will be configured when the backend is connected.":"Les notifications dans l’application sont actives pour cette démo. Les notifications par e-mail et push seront configurées lors de la connexion du backend.","Choose how this connector should appear in your workspace. This is a front-end preview. OAuth, API tokens and real messaging are not active.":"Choisissez comment ce connecteur apparaîtra dans votre espace de travail. Ceci est un aperçu front-end. OAuth, les jetons API et la messagerie réelle ne sont pas actifs.","Allow this connector to appear as a notification destination in the demo.":"Autoriser ce connecteur comme destination de notification dans la démo.","Preview how reports and approved files could be routed.":"Prévisualiser l’acheminement des rapports et fichiers validés.","Demo setup":"Configuration de démonstration","Remove notification":"Supprimer la notification","No notifications yet":"Aucune notification pour le moment","Active workspace":"Espace de travail actif","Connection status":"État de la connexion","Today":"Aujourd’hui","Across your workspaces":"Dans tous vos espaces de travail","Recent activity items":"Éléments d’activité récents","Stored in this browser":"Enregistré dans ce navigateur","Clear read":"Effacer les éléments lus","Saved locally":"Enregistré localement","When a task starts or finishes":"Lorsqu’une tâche démarre ou se termine","When something needs your review":"Lorsqu’un élément doit être validé","New offers and public activity signals":"Nouvelles offres et signaux publics","Connection changes and sync status":"Changements de connexion et état de synchronisation","A summary of important market activity":"Un résumé des activités importantes du marché","Delivery channels":"Canaux de notification","Manage where BrandUp can reach you.":"Gérez les canaux par lesquels BrandUp peut vous contacter.","Active in this browser":"Actif dans ce navigateur","Available after backend setup":"Disponible après la mise en place du backend","Later":"Plus tard","Front-end demonstration only.":"Démonstration front-end uniquement.","Connect and configure actions save local demo states. No external account is contacted, no OAuth window opens and no messages are sent.":"Les actions de connexion et de configuration enregistrent un état de démonstration local. Aucun compte externe n’est contacté, aucune fenêtre OAuth ne s’ouvre et aucun message n’est envoyé.","Settings are saved locally in this browser":"Les paramètres sont enregistrés localement dans ce navigateur","Messaging, social, Google and more":"Messagerie, réseaux sociaux, Google et plus encore","Available to configure":"Prêt à être configuré","Campaign draft needs your approval":"Le brouillon de campagne attend votre validation","Two captions and three language variants are ready for review.":"Deux légendes et trois variantes linguistiques sont prêtes à être examinées.","Café Atlas launched a weekday offer":"Café Atlas a lancé une offre en semaine","A new fixed-price brunch promotion was added to the competition feed.":"Une nouvelle promotion de brunch à prix fixe a été ajoutée au fil concurrentiel.","Weekly competitor brief is ready":"Le rapport concurrentiel hebdomadaire est prêt","The Agent completed its review and saved a report to Deliverables.":"L’agent a terminé son analyse et enregistré un rapport dans les livrables.","Instagram connection is available":"La connexion Instagram est disponible","Connect a demo account to preview the future social publishing workflow.":"Connectez un compte de démonstration pour prévisualiser le futur processus de publication sociale.","Monthly intelligence usage is at 63%":"L’utilisation mensuelle de veille atteint 63 %","You have 14 of 22 demo intelligence runs remaining this month.":"Il vous reste 14 analyses de démonstration sur 22 pour ce mois.","New review pattern detected":"Une nouvelle tendance d’avis a été détectée","Kawa Studio is receiving more mentions of fast service in sample reviews.":"Les avis d’exemple mentionnent de plus en plus le service rapide de Kawa Studio.","Instagram is connected for the demo":"Instagram est connecté pour la démo","The local demo connection is ready in this workspace. No external service was contacted.":"La connexion de démonstration locale est prête dans cet espace de travail. Aucun service externe n’a été contacté.","Connected for this demo":"Connecté pour cette démo","Updated just now":"Mis à jour à l’instant","Disconnected just now":"Déconnecté à l’instant","Telegram":"Telegram","WhatsApp Business":"WhatsApp Business","Facebook Pages":"Pages Facebook","Google Business Profile":"Profil d’établissement Google","Google Drive":"Google Drive","Google Calendar":"Google Agenda","Webhooks":"Webhooks","Send Agent alerts, reports and approval requests to your Telegram workspace.":"Envoyez les alertes de l’agent, les rapports et les demandes de validation vers votre espace Telegram.","Preview customer messaging workflows and approved response delivery.":"Prévisualisez les échanges clients et l’envoi de réponses approuvées.","Prepare social activity monitoring and content publishing workflows.":"Préparez le suivi de l’activité sociale et la publication de contenu.","Organize page activity, campaign handoffs and public engagement workflows.":"Organisez l’activité des pages, le suivi des campagnes et les interactions publiques.","Keep business profile insights and location context together.":"Centralisez les statistiques du profil d’établissement et le contexte local.","Keep generated reports and brand deliverables organized in one place.":"Organisez les rapports générés et les livrables de marque au même endroit.","Prepare email follow-ups and customer communication handoffs.":"Préparez les suivis par e-mail et les échanges avec les clients.","Preview campaign calendars, scheduled reviews and task reminders.":"Prévisualisez les calendriers de campagne, les revues planifiées et les rappels de tâches.","Explore future event delivery to tools maintained by your team.":"Explorez l’envoi futur d’événements vers les outils de votre équipe.","No integrations found":"Aucune intégration trouvée","No read notifications to clear":"Aucune notification lue à effacer","No external service will be contacted. This only saves a local demo state.":"Aucun service externe ne sera contacté. Seul un état de démonstration local sera enregistré.","This connector is only simulated. No provider login window will open.":"Ce connecteur est simulé. Aucune fenêtre de connexion du fournisseur ne s’ouvrira.","Connection label":"Nom de la connexion","Connect for demo":"Connecter pour la démo","Save connection":"Enregistrer la connexion","Configure":"Configurer","Manage":"Gérer","Disconnect":"Déconnecter","Integration disconnected":"Intégration déconnectée","Connection saved for this demo":"Connexion enregistrée pour cette démo","Integration settings saved":"Paramètres de l’intégration enregistrés","Approvals":"Validations","Notifications":"Notifications","Integrations":"Intégrations","Your activity":"Votre activité","Stay on top of important updates across BrandUp.":"Suivez les mises à jour importantes dans BrandUp.","Mark all as read":"Tout marquer comme lu","All notifications":"Toutes les notifications","All":"Tout","Unread":"Non lus","Agent":"Agent","Competitors":"Concurrents","System":"Système","No notifications match this filter.":"Aucune notification ne correspond à ce filtre.","Open":"Ouvrir","Mark read":"Marquer comme lu","Clear read notifications":"Effacer les notifications lues","Notification preferences":"Préférences de notification","Choose which events appear in your activity center.":"Choisissez les événements affichés dans votre centre d’activité.","Agent task updates":"Mises à jour des tâches de l’agent","Approval requests":"Demandes de validation","Competitor activity":"Activité concurrentielle","Integration status":"État des intégrations","Weekly intelligence summary":"Résumé hebdomadaire de veille","In-app delivery":"Notifications dans l’application","Email and push delivery will be configured when the backend is connected.":"Les notifications par e-mail et push seront configurées lors de la connexion du backend.","Notification opened":"Notification ouverte","All notifications marked as read":"Toutes les notifications ont été marquées comme lues","Read notifications cleared":"Les notifications lues ont été effacées","Approval":"Validation","Competitor":"Concurrent","Integration":"Intégration","No unread notifications":"Aucune notification non lue","Integration hub":"Centre des intégrations","Connect BrandUp to the channels and services your team uses.":"Connectez BrandUp aux canaux et services utilisés par votre équipe.","Demo connectors":"Connecteurs de démonstration","Connected":"Connecté","Demo connected":"Connecté en mode démo","Not connected":"Non connecté","Available":"Disponible","Configure":"Configurer","Connect":"Connecter","Disconnect":"Déconnecter","Search integrations":"Rechercher des intégrations","Filter by category or search for a service.":"Filtrez par catégorie ou recherchez un service.","Messaging":"Messagerie","Social":"Réseaux sociaux","Google":"Google","Other":"Autre","Connection overview":"Aperçu des connexions","Demo connections":"Connexions de démonstration","Available connectors":"Connecteurs disponibles","Connection details":"Détails de connexion","Connection label":"Nom de la connexion","Choose how this connector should appear in your workspace.":"Choisissez comment ce connecteur apparaîtra dans votre espace de travail.","Send activity alerts":"Envoyer des alertes d’activité","Sync approved deliverables":"Synchroniser les livrables validés","Save connection":"Enregistrer la connexion","Connect for demo":"Connecter pour la démo","No external service will be contacted. This only saves a local demo state.":"Aucun service externe ne sera contacté. Cette action enregistre uniquement un état de démonstration local.","Connection saved for this demo":"Connexion enregistrée pour cette démo","Integration disconnected":"Intégration déconnectée","Integration settings saved":"Paramètres d’intégration enregistrés","No integrations found":"Aucune intégration trouvée","Connected in this browser only":"Connecté dans ce navigateur uniquement","Manage":"Gérer","Connected account":"Compte connecté","Last updated":"Dernière mise à jour","Workspace access":"Accès à l’espace de travail","Review permissions":"Vérifier les autorisations","This is a front-end preview. OAuth, API tokens and real messaging are not active.":"Ceci est un aperçu front-end. OAuth, les jetons API et la messagerie réelle ne sont pas actifs.","Activity center":"Centre d’activité","Unread notifications":"Notifications non lues","Today":"Aujourd’hui","Notification settings saved":"Préférences de notification enregistrées","Unsubscribe":"Désactiver","No notifications yet":"Aucune notification pour le moment","Connection status":"État de la connexion","Sample workspace":"Espace de démonstration","Telegram alerts":"Alertes Telegram","Google Drive files":"Fichiers Google Drive","A safer connection flow will be added with the backend.":"Un processus de connexion sécurisé sera ajouté avec le backend.","Use demo connection":"Utiliser la connexion de démonstration","This connector is only simulated. No provider login window will open.":"Ce connecteur est simulé. Aucune fenêtre de connexion du fournisseur ne s’ouvrira.","Sign out":"Se déconnecter","Demo session":"Session de démonstration","Signed in with the local demonstration account. No server or database is connected.":"Connecté avec le compte de démonstration local. Aucun serveur ni base de données n’est connecté.","Classic Light":"Classique clair","BrandUp Signature":"Signature BrandUp","Ocean Air":"Brise océanique","Ocean Night":"Nuit océanique","Fresh Grove":"Verdure fraîche","Forest Canopy":"Canopée forestière","The original white canvas, deep blue rail and bright yellow accents.":"Le canevas blanc d’origine, une barre bleu profond et des accents jaune vif.","Deep BrandUp blue pages, golden sidebar and crisp white text.":"Des pages bleu BrandUp profond, une barre dorée et un texte blanc net.","Cool coastal blues, pale surfaces and a warm golden accent.":"Des bleus côtiers, des surfaces claires et une touche dorée chaleureuse.","Deep marine-blue pages with a golden sidebar and soft blue panels.":"Des pages bleu marin profond, une barre dorée et des panneaux bleu doux.","Fresh green sidebar, warm white canvas and gentle yellow accents.":"Une barre vert frais, un canevas blanc chaleureux et des touches de jaune doux.","Rich forest-green pages, golden rail and bright readable text.":"Des pages vert forêt profondes, une barre dorée et un texte clair et lisible.","Choose a colour palette for your BrandUp workspace.":"Choisissez une palette de couleurs pour votre espace BrandUp.","Six coordinated palettes across light and dark modes. Your selection is saved on this device.":"Six palettes harmonisées en modes clair et sombre. Votre choix est enregistré sur cet appareil.","Workspaces":"Espaces de travail","Create":"Créer","Operate":"Gérer","Overview":"Vue d’ensemble","AI Agent":"Agent IA","Competitor radar":"Radar concurrentiel","Competition feed":"Fil de veille concurrentielle","Market research":"Étude de marché","Brander Studio":"Atelier de marque","Content creator":"Créateur de contenu","Customer inbox":"Boîte de réception client","Reports & automation":"Rapports et automatisations","Pro plan":"Offre Pro","63% used":"63 % utilisés","14 of 22 monthly intelligence runs remaining.":"Il reste 14 analyses sur 22 pour ce mois.","Workspace owner":"Propriétaire de l’espace","Demo workspace":"Espace de démonstration","Local growth team":"Équipe de croissance locale","Command center":"Centre de commande","Centre district":"Quartier Centre","Demo workspace / Local growth team":"Espace de démonstration / Équipe de croissance locale","Run scan":"Lancer l’analyse","Opportunity score":"Score d’opportunité","↑ 12 points vs last week":"↑ 12 points par rapport à la semaine dernière","Competitors monitored":"Concurrents suivis","5 high-activity businesses":"5 entreprises très actives","Review with you":"À examiner","2 recommendations · 1 reply":"2 recommandations · 1 réponse","Ask the BrandUp Agent":"Demander à l’agent BrandUp","Describe the outcome. BrandUp plans the research, uses the right tools and brings the decision back to you.":"Décrivez le résultat attendu. BrandUp planifie la recherche, utilise les bons outils et vous soumet une décision.","Ready":"Prêt","What should I understand or create today?":"Que souhaitez-vous analyser ou créer aujourd’hui ?","Run":"Lancer","3 recommendations are ready":"3 recommandations sont prêtes","2 sources checked · waiting for your review":"2 sources vérifiées · en attente de votre validation","Open Agent workspace":"Ouvrir l’espace Agent","Market pulse":"Tendances du marché","The three signals worth acting on first":"Les trois signaux à traiter en priorité","Late-morning demand":"Demande en fin de matinée","Strongest intent cluster · 10:00–12:00":"Pic d’intention le plus fort · 10 h–12 h","Weekday brunch pricing":"Prix des brunchs en semaine","3 competitors changed offers":"3 concurrents ont modifié leurs offres","New visual hook":"Nouveau concept visuel","Café Atlas is leading with a fixed-price board":"Café Atlas mise sur une offre à prix fixe","New":"Nouveau","Real map context · sample pins are demo data.":"Contexte cartographique réel · les repères affichés sont des données de démonstration.","Open market research":"Ouvrir l’étude de marché","Open":"Ouvrir","Your operating partner":"Votre partenaire opérationnel","A dedicated workspace for planning, research, tool use, approvals and follow-through.":"Un espace dédié à la planification, à la recherche, à l’utilisation des outils, aux validations et au suivi.","Demo agent":"Agent de démonstration","View history":"Voir l’historique","What should BrandUp work on?":"Sur quoi BrandUp doit-il travailler ?","Give the Agent a goal, not a feature. It will turn the request into clear steps and keep you in control.":"Donnez un objectif à l’agent, pas une fonctionnalité. Il transformera votre demande en étapes claires et vous garderez le contrôle.","Run task":"Exécuter la tâche","e.g. Compare our brunch offer with nearby competitors and draft a response…":"Ex. : compare notre offre brunch à celle des concurrents voisins et prépare une réponse…","I’m ready to research the market, compare competitors, create a campaign, localize it into Darija, French and English, or prepare a report. I’ll show my steps before anything is sent.":"Je peux étudier le marché, comparer les concurrents, créer une campagne, l’adapter en darija, en français et en anglais, ou préparer un rapport. Je vous montrerai les étapes avant tout envoi.","Find the clearest opportunity for weekday mornings and turn it into a campaign.":"Trouve la meilleure opportunité pour les matinées en semaine et transforme-la en campagne.","Suggested plan · ready for review":"Plan proposé · prêt à être examiné","4 steps · public sources only · no messages will be sent automatically":"4 étapes · sources publiques uniquement · aucun message ne sera envoyé automatiquement","Read your market brief and operating context":"Lire votre étude de marché et le contexte opérationnel","Compared nearby offers and demand signals":"Comparer les offres voisines et les signaux de demande","Draft a campaign with one clear promise":"Préparer une campagne avec une promesse claire","Bring back the draft for approval":"Présenter le brouillon pour validation","Compare competitor offers":"Comparer les offres concurrentes","Pricing, positioning, objections and response angles.":"Prix, positionnement, objections et angles de réponse.","Find a local opportunity":"Trouver une opportunité locale","Demand, segments, pricing and a testable next move.":"Demande, segments, prix et prochaine action à tester.","Shape the brand":"Définir la marque","Names, positioning, personas, palette and voice.":"Noms, positionnement, profils cibles, palette et ton.","Create a campaign":"Créer une campagne","Brief, captions, email and localized variants.":"Brief, légendes, e-mail et versions adaptées aux langues.","Agent memory":"Mémoire de l’agent","What your feedback has changed.":"Ce que vos retours ont fait évoluer.","Prioritize local offers":"Prioriser les offres locales","Feedback applied yesterday":"Retour appliqué hier","Learned":"Appris","Keep approvals explicit":"Toujours demander validation","Always ask before sending":"Toujours demander avant l’envoi","On":"Activé","Use three languages":"Utiliser trois langues","Darija · French · English":"Darija · Français · Anglais","Recent runs":"Exécutions récentes","Auditable, not magical.":"Traçable, pas magique.","Weekly competitor scan":"Veille concurrentielle hebdomadaire","3 recommendations ready":"3 recommandations prêtes","Market pricing update":"Mise à jour des prix du marché","24 businesses compared":"24 entreprises comparées","Competitive landscape":"Paysage concurrentiel","A real map view of nearby businesses, activity density and the signals worth investigating.":"Une carte des commerces voisins, de la densité d’activité et des signaux à examiner.","Add competitor":"Ajouter un concurrent","Scan now":"Analyser maintenant","Centre district ·":"Quartier Centre ·","radius":"de rayon","OpenStreetMap context with demo locations. Choose a radius to change the monitored area.":"Contexte OpenStreetMap avec des emplacements de démonstration. Choisissez un rayon pour modifier la zone surveillée.","Tracked competitors":"Concurrents suivis","Change is compared with the previous 7 days.":"Les changements sont comparés aux 7 jours précédents.","Business":"Entreprise","Category":"Catégorie","Latest signal":"Dernier signal","7d change":"Évolution sur 7 j","Status":"Statut","High activity":"Activité élevée","Watching":"Surveillance","Low activity":"Faible activité","What changed nearby":"Nouveautés à proximité","A compact read of competitor posts, offers, profile changes and the visual hooks behind them.":"Un aperçu des publications, offres, changements de profil et accroches visuelles des concurrents.","Refresh feed":"Actualiser le fil","All activity":"Toute l’activité","Offer":"Offre","Creative":"Création","Positioning":"Positionnement","Customer need":"Besoin client","signals":"signaux","Promotion":"Promotion","Visual hook":"Accroche visuelle","Profile change":"Modification du profil","Review signal":"Signal d’avis","New post":"Nouvelle publication","28 min ago":"Il y a 28 min","2 hours ago":"Il y a 2 heures","Yesterday":"Hier","2 days ago":"Il y a 2 jours","3 days ago":"Il y a 3 jours","Analyze":"Analyser","Counter-marketing angle":"Angle de contre-marketing","BrandUp turns activity into an opportunity—not a copycat brief.":"BrandUp transforme l’activité concurrentielle en opportunité, sans copier les autres.","Create response":"Créer une réponse","What the market is rewarding":"Ce que le marché valorise","Simple, named offers.":"Des offres simples et clairement nommées.","Fast service promises.":"Des promesses de service rapide.","Specific moments of use.":"Des moments d’utilisation précis.","Where competitors are leaving room":"Les espaces laissés libres par les concurrents","Few offers speak to regulars.":"Peu d’offres s’adressent aux habitués.","Most visuals are product-only.":"La plupart des visuels montrent uniquement les produits.","Late mornings feel under-served.":"La fin de matinée reste peu exploitée.","Demand signals":"Signaux de demande","A working view of demand, segments, price and local opportunity.":"Une vue opérationnelle de la demande, des segments, des prix et des opportunités locales.","New market report":"Nouveau rapport de marché","Market opportunity":"Opportunité de marché","↑ 9 points this month":"↑ 9 points ce mois-ci","Avg. ticket":"Panier moyen","↑ 6% across 24 businesses":"↑ 6 % sur 24 entreprises","Peak demand":"Pic de demande","Late-morning intent cluster":"Pic d’intention en fin de matinée","Underserved segment":"Segment sous-desservi","Students":"Étudiants","High repeat potential":"Fort potentiel de fidélisation","Pricing benchmark":"Référence des prix","Illustrative Centre district snapshot · DZD":"Aperçu indicatif du quartier Centre · DZD","Export":"Exporter","Offer type":"Type d’offre","Market low":"Prix minimum du marché","Market median":"Prix médian du marché","Your price":"Votre prix","Position":"Position","Espresso + pastry":"Espresso + pâtisserie","Competitive":"Compétitif","Brunch plate":"Assiette brunch","Strong":"Solide","Cold brew":"Café infusé à froid","Premium":"Haut de gamme","Workday combo":"Formule journée","Opportunity":"Opportunité","Customer segments":"Segments de clientèle","Weighted by intent and repeat value":"Pondérés selon l’intention et la fidélisation","Students & early-career":"Étudiants et jeunes actifs","Price-aware · repeat potential":"Sensibles au prix · potentiel de fidélisation","share":"part","Remote workers":"Télétravailleurs","Stay duration · weekday need":"Durée de présence · besoin en semaine","Weekend social":"Sorties du week-end","Visual discovery · group visits":"Découverte visuelle · visites en groupe","Recommended opportunity":"Opportunité recommandée","A clear test with a measurable reason to exist.":"Un test clair, avec une raison mesurable de le lancer.","Turn into campaign":"Transformer en campagne","High-confidence test":"Test à forte confiance","Own the late morning.":"Faites de la fin de matinée votre moment.","Package a workday combo from 10:00 to 12:00 with one clear promise: useful fuel, ready in five minutes.":"Proposez une formule de 10 h à 12 h avec une promesse claire : une pause utile, prête en cinq minutes.","Expected impact: repeat weekday visits":"Impact attendu : visites récurrentes en semaine","Test for 14 days":"Tester pendant 14 jours","From idea to identity":"De l’idée à l’identité","Build a coherent brand system before you build the next campaign.":"Construisez une identité de marque cohérente avant votre prochaine campagne.","Export brand book":"Exporter le guide de marque","Name ideas":"Idées de noms","Palette":"Palette","Personas":"Personas","Brand assets":"Éléments de marque","Brand position":"Positionnement de marque","A warm, capable neighbourhood coffee brand for people who want a better pause in the middle of a busy day.":"Une marque de café de quartier chaleureuse et fiable, pour celles et ceux qui souhaitent faire une vraie pause au milieu d’une journée chargée.","Make the everyday stop feel considered.":"Faites de chaque pause un moment qui compte.","Name directions":"Pistes de noms","Short, memorable and easy to say in Darija, French and English.":"Des noms courts, mémorables et faciles à prononcer en darija, en français et en anglais.","Working palette":"Palette de travail","A grounded palette that feels local, warm and easy to extend across social creative.":"Une palette ancrée localement, chaleureuse et facile à décliner sur les réseaux sociaux.","Primary persona":"Persona principal","The focused regular: 24–34, works or studies nearby, values speed but notices detail.":"L’habitué concentré : 24–34 ans, travaille ou étudie à proximité, apprécie la rapidité et soigne les détails.","Asset checklist":"Liste des éléments","Logo, profile avatar, social templates and a one-page brand guide are ready to generate.":"Logo, avatar de profil, modèles pour les réseaux sociaux et guide de marque d’une page prêts à être générés.","Needs":"Besoins","Fast ordering.":"Commande rapide.","A place to focus.":"Un endroit pour se concentrer.","Something worth sharing.":"Une expérience qui mérite d’être partagée.","Objections":"Objections","“It takes too long.”":"« Cela prend trop de temps. »","“It is too expensive.”":"« C’est trop cher. »","“It feels generic.”":"« Cela manque de personnalité. »","Brand line":"Signature de marque","Confidence 86%":"Confiance : 86 %","Generate another":"Générer une autre version","Campaign workspace":"Espace de campagne","Turn a market signal into a campaign your team can review, localize and ship.":"Transformez un signal du marché en campagne que votre équipe peut examiner, adapter et diffuser.","Localize":"Adapter les langues","New campaign":"Nouvelle campagne","Late morning campaign":"Campagne de fin de matinée","Built from the opportunity BrandUp found in Market research.":"Créée à partir de l’opportunité identifiée par BrandUp dans l’étude de marché.","Draft":"Brouillon","Campaign concept · English":"Concept de campagne · anglais","A useful pause, ready when you are. Try our weekday combo from 10:00 to 12:00—espresso, warm pastry and a quiet table in five minutes.":"Une pause utile, au bon moment. Découvrez notre formule en semaine de 10 h à 12 h : espresso, viennoiserie chaude et table au calme en cinq minutes.","Instagram caption · 112 words":"Légende Instagram · 112 mots","Copy draft":"Copier le brouillon","Workflow":"Flux de travail","One campaign, three review steps.":"Une campagne, trois étapes de validation.","Brief generated":"Brief généré","Market signal attached":"Signal du marché associé","Localize content":"Adapter le contenu","Approve and schedule":"Valider et programmer","Requires your review":"Votre validation est requise","Review localized versions":"Examiner les versions adaptées","Content variants":"Variantes de contenu","One idea, adapted for the way people actually read.":"Une idée, adaptée aux habitudes de lecture de chacun.","French · professionnel":"Français · professionnel","Darija · Arabizi":"Darija · Arabizi","Customer conversations":"Conversations clients","Classify the message, check the FAQ and prepare a reply before anything is sent.":"Classez le message, consultez la FAQ et préparez une réponse avant tout envoi.","Export to CRM":"Exporter vers le CRM","Positive":"Positif","Neutral":"Neutre","Mixed":"Mitigé","Reservation":"Réservation","Feedback":"Retour client","Do you have oat milk and a quiet table?":"Avez-vous du lait d’avoine et une table au calme ?","Can I reserve the back table for Thursday?":"Puis-je réserver la table du fond pour jeudi ?","The brunch was lovely, but the wait was long.":"Le brunch était excellent, mais l’attente était longue.","Instagram DM · classified":"DM Instagram · classé","Hi ":"Bonjour ","yes—we have oat milk and a few quiet tables near the back. I can hold one for you today if you share your arrival time.":"oui, nous avons du lait d’avoine et quelques tables au calme au fond. Je peux vous en réserver une aujourd’hui si vous m’indiquez votre heure d’arrivée.","Suggested reply · FAQ matched":"Réponse suggérée · FAQ correspondante","Context checked: opening hours, dairy alternatives and table availability. No inventory conflict detected.":"Contexte vérifié : horaires, alternatives aux produits laitiers et disponibilité des tables. Aucun conflit de stock détecté.","Approve & send":"Valider et envoyer","Regenerate":"Régénérer","Keep the work moving":"Gardez le travail en mouvement","Deliver the right update on the right cadence, with approval gates where they matter.":"Recevez la bonne mise à jour au bon moment, avec validation aux étapes nécessaires.","New automation":"Nouvelle automatisation","Generate report":"Générer un rapport","Recent deliverables":"Livrables récents","Ready to review, download or share.":"Prêts à être examinés, téléchargés ou partagés.","Competitor intelligence · December":"Veille concurrentielle · décembre","PDF · 18 pages · generated today":"PDF · 18 pages · généré aujourd’hui","Centre district market study":"Étude de marché du quartier Centre","CSV + charts · generated yesterday":"CSV + graphiques · généré hier","Brand book · working draft":"Guide de marque · brouillon","PDF · 9 pages · awaiting approval":"PDF · 9 pages · en attente de validation","Review":"Examiner","Active automations":"Automatisations actives","Recurring work with an explicit checkpoint.":"Tâches récurrentes avec un point de validation clair.","Every Monday · 08:00 · next in 5 days":"Chaque lundi · 08:00 · prochaine dans 5 jours","Monthly market brief":"Synthèse mensuelle du marché","1st of month · email + Telegram":"Le 1er du mois · e-mail + Telegram","New activity alerts":"Alertes de nouvelle activité","Immediate · approval before send":"Immédiat · validation avant envoi","Delivery channels":"Canaux de diffusion","Connect the places where your team already makes decisions.":"Connectez les outils où votre équipe prend déjà ses décisions.","Alerts, report delivery and approve actions from your phone.":"Alertes, envoi de rapports et validations depuis votre téléphone.","Review suggested replies and campaign checkpoints.":"Examen des réponses suggérées et des étapes de campagne.","Send scheduled reports to your team and clients.":"Envoyez des rapports programmés à votre équipe et à vos clients.","Trust layer":"Couche de confiance","Activity & plan":"Activité et forfait","See what BrandUp did, what it learned from your feedback and how much room is left.":"Consultez les actions de BrandUp, ce qu’il a appris de vos retours et votre consommation restante.","Export history":"Exporter l’historique","Audit history":"Historique des actions","Every agent action has a source, outcome and timestamp.":"Chaque action de l’agent possède une source, un résultat et un horodatage.","All":"Tout","Agent":"Agent","You":"Vous","Approved “Market report: Centre district”":"« Étude de marché : quartier Centre » approuvée","You · decision recorded and report marked ready":"Vous · décision enregistrée et rapport marqué comme prêt","Checked 24 competitor profiles":"24 profils concurrents vérifiés","Agent · public pages and review signals":"Agent · pages publiques et signaux d’avis","Feedback applied: prioritize local offers":"Retour appliqué : prioriser les offres locales","Learning history · confidence updated":"Historique d’apprentissage · confiance mise à jour","Generated “late morning” campaign":"Campagne « fin de matinée » générée","Agent · 3 language variants created":"Agent · 3 variantes linguistiques créées","Pro plan usage":"Utilisation du forfait Pro","Resets on 1 January 2027.":"Réinitialisation le 1er janvier 2027.","intelligence runs used":"analyses utilisées","14 left":"14 restantes","Competitor limit":"Limite de concurrents","24 of 50 tracked":"24 sur 50 suivis","Automations":"Automatisations","3 of 10 active":"3 sur 10 actives","Compare plans":"Comparer les forfaits","Notifications":"Notifications","Help":"Aide","Open navigation":"Ouvrir la navigation","Close navigation":"Fermer la navigation","Platform language":"Langue de la plateforme","Competitor scan started. New activity will appear here when ready.":"Analyse concurrentielle lancée. Les nouvelles activités apparaîtront ici dès qu’elles seront prêtes.","Add competitor flow opened for this demo.":"Le formulaire d’ajout de concurrent est ouvert pour cette démonstration.","Competitor scan refreshed — 2 new signals found.":"Veille concurrentielle actualisée — 2 nouveaux signaux détectés.","A fresh version is being drafted.":"Une nouvelle version est en préparation.","Map centred on your business.":"La carte est centrée sur votre entreprise.","Help centre opened for the BrandUp demo.":"Le centre d’aide de BrandUp est ouvert.","3 review checkpoints need your attention.":"3 validations nécessitent votre attention.","Workspace selector opened for this demo.":"Le sélecteur d’espace de travail est ouvert pour cette démonstration.","Task added to the Agent composer.":"Tâche ajoutée au champ de l’agent.","Action completed.":"Action terminée.","Agent queued:":"Agent ajouté à la file :","Monitoring radius updated to":"Rayon de surveillance mis à jour :","Tuesday, 15 December 2026":"Mardi 15 décembre 2026","A clearer view of your market.":"Une vision plus claire de votre marché.","Start with the signal that matters, ask the Agent to do the work, then review the next move.":"Commencez par le signal important, confiez le travail à l’agent, puis examinez la prochaine action.","Your business":"Votre entreprise","Your location · Centre district":"Votre emplacement · Quartier Centre","High activity · +8% this week":"Activité élevée · +8 % cette semaine","Profile change · 6 new photos":"Modification du profil · 6 nouvelles photos","Positive movement · +2% this week":"Évolution positive · +2 % cette semaine","Quiet week · no new activity":"Semaine calme · aucune nouvelle activité","Coffee & brunch":"Café et brunch","Bakery & coffee":"Boulangerie et café","Specialty coffee":"Café de spécialité","Coffee shop":"Café","New promotion":"Nouvelle promotion","New review pattern":"Nouvelle tendance dans les avis","Quiet week":"Semaine calme","20% off weekday brunch":"-20 % sur le brunch en semaine","Added 6 new photos":"6 nouvelles photos ajoutées","Praise for fast service":"Avis positifs sur la rapidité du service","No new activity detected":"Aucune nouvelle activité détectée","Café Atlas leads with a simple fixed-price board":"Café Atlas mise sur une carte simple à prix fixe","A bold 20% weekday brunch offer is getting repeated in stories and local shares.":"Une offre brunch de -20 % en semaine est largement reprise dans les stories et les partages locaux.","Le Jardin shifted to people-first product photography":"Le Jardin privilégie des photos de produits centrées sur les personnes","New images focus on the hands, the pour and the first bite—not the room.":"Les nouvelles images montrent les gestes, le service et la première bouchée plutôt que le décor.","Kawa Studio updated its service promise":"Kawa Studio a actualisé sa promesse de service","“Ready in 5 minutes” now appears in the profile bio and pinned post.":"« Prêt en 5 minutes » apparaît désormais dans la bio et la publication épinglée.","Moka House is collecting praise for quiet seating":"Moka House reçoit des avis positifs pour ses espaces calmes","Recent reviews mention laptop-friendly tables four times this week.":"Cette semaine, les avis mentionnent quatre fois les tables adaptées au travail sur ordinateur.","Café Atlas is testing a late-morning combo":"Café Atlas teste une formule de fin de matinée","A new visual hook pairs cold brew with a small pastry at a clean price point.":"Une nouvelle accroche visuelle associe un café cold brew à une petite pâtisserie à prix clair.","Le Jardin added delivery availability":"Le Jardin propose désormais la livraison","The service area expanded to two adjacent neighbourhoods.":"La zone de livraison couvre désormais deux quartiers voisins.","Use as a signal":"À utiliser comme signal","Compare the offer with your own margin.":"Comparez cette offre à votre propre marge.","Check whether the audience overlaps.":"Vérifiez si les audiences se recoupent.","Watch next":"À surveiller ensuite","Repeat activity over 7 days.":"Répétition de l’activité sur 7 jours.","Review new customer language.":"Analysez le nouveau vocabulaire des clients.","Build counter-campaign":"Créer une contre-campagne","BrandUp has enough signal to recommend a response, but not enough to claim causality. This demo keeps the reasoning visible so your team can decide.":"BrandUp dispose de suffisamment d’indices pour recommander une réponse, mais pas pour affirmer un lien de causalité. Cette démonstration rend le raisonnement visible afin que votre équipe puisse décider.","Hi":"Bonjour","Item opened for review.":"Élément ouvert pour examen.","Item approved and recorded in activity history.":"Élément approuvé et enregistré dans l’historique.","Analysis started for this signal.":"L’analyse de ce signal a commencé.","Counter-campaign brief prepared in the Agent composer.":"Brief de contre-campagne créé dans le créateur de contenu.","Report generation started. You will get a review checkpoint when it is ready.":"La génération du rapport a commencé. Vous pourrez le vérifier dès qu’il sera prêt.","Demo export prepared as CSV.":"Export de démonstration préparé au format CSV.","Brand book export prepared as PDF.":"Guide de marque préparé au format PDF.","Localized versions queued: Darija, French and English.":"Versions adaptées mises en file : darija, français et anglais.","New campaign brief created.":"Nouveau brief de campagne créé.","Draft copied to clipboard.":"Brouillon copié dans le presse-papiers.","Download prepared for this demo file.":"Téléchargement préparé pour ce fichier de démonstration.","Automation setup opened for this demo.":"Configuration de l’automatisation ouverte pour cette démonstration.","Channel connection flow opened.":"Procédure de connexion du canal ouverte.","Activity filter applied to the map.":"Filtre d’activité appliqué à la carte.","Audit history export prepared.":"Export de l’historique des actions préparé.","Plan comparison opened.":"Comparaison des forfaits ouverte.","Agent history opened.":"Historique de l’agent ouvert.","2h":"2 h","18m":"18 min","9m":"9 min","8m":"8 min","24m":"24 min","1h":"1 h","2 km":"2 km","5 km":"5 km","10 km":"10 km","OpenStreetMap contributors":"Contributeurs OpenStreetMap","Competitor detail":"Détail du concurrent","Task added to the review queue":"Tâche ajoutée à la file de validation","Your location":"Votre emplacement","This week":"Cette semaine","Close":"Fermer","English":"Anglais","Preferences":"Préférences","Settings":"Paramètres","Choose how BrandUp looks on this device.":"Choisissez l’apparence de BrandUp sur cet appareil.","Appearance":"Apparence","Switch between the original light workspace and the BrandUp blue-and-yellow theme.":"Basculez entre l’apparence claire d’origine et le thème BrandUp bleu et jaune.","Saved on this device":"Enregistré sur cet appareil","Light mode":"Mode clair","Original bright BrandUp appearance.":"Apparence claire originale de BrandUp.","BrandUp dark mode":"Mode sombre BrandUp","Deep navy pages with a yellow sidebar and white text.":"Pages bleu marine profond, barre latérale jaune et texte blanc."},
      ar: {"Workspace connections":"اتصالات مساحة العمل","Active":"نشط","Email and push":"البريد الإلكتروني والإشعارات الفورية","In-app delivery is active for this demo. Email and push delivery will be configured when the backend is connected.":"الإشعارات داخل المنصة مفعلة لهذه التجربة. سيتم إعداد إشعارات البريد الإلكتروني والفورية عند ربط الخلفية البرمجية.","Choose how this connector should appear in your workspace. This is a front-end preview. OAuth, API tokens and real messaging are not active.":"اختر كيف سيظهر هذا التكامل في مساحة عملك. هذا عرض للواجهة فقط. تسجيل OAuth ورموز API والمراسلة الحقيقية غير مفعلة.","Allow this connector to appear as a notification destination in the demo.":"السماح باستخدام هذا التكامل كوجهة للإشعارات في التجربة.","Preview how reports and approved files could be routed.":"عاين كيفية توجيه التقارير والملفات المعتمدة.","Demo setup":"إعداد تجريبي","Remove notification":"إزالة الإشعار","No notifications yet":"لا توجد إشعارات حالياً","Active workspace":"مساحة العمل النشطة","Connection status":"حالة الاتصال","Today":"اليوم","Across your workspaces":"في جميع مساحات العمل","Recent activity items":"عناصر النشاط الأخيرة","Stored in this browser":"محفوظ في هذا المتصفح","Clear read":"مسح المقروء","Saved locally":"محفوظ محلياً","When a task starts or finishes":"عند بدء مهمة أو اكتمالها","When something needs your review":"عندما يحتاج شيء إلى مراجعتك","New offers and public activity signals":"العروض الجديدة وإشارات النشاط العامة","Connection changes and sync status":"تغييرات الاتصال وحالة المزامنة","A summary of important market activity":"ملخص لأهم أنشطة السوق","Delivery channels":"قنوات الإشعارات","Manage where BrandUp can reach you.":"تحكم في القنوات التي يمكن لـ BrandUp التواصل معك من خلالها.","Active in this browser":"نشط في هذا المتصفح","Available after backend setup":"متاح بعد إعداد الخلفية البرمجية","Later":"لاحقاً","Front-end demonstration only.":"عرض تجريبي للواجهة فقط.","Connect and configure actions save local demo states. No external account is contacted, no OAuth window opens and no messages are sent.":"إجراءات الاتصال والإعداد تحفظ حالات تجريبية محلية فقط. لا يتم الاتصال بأي حساب خارجي، ولا تفتح نافذة OAuth، ولا يتم إرسال أي رسائل.","Settings are saved locally in this browser":"يتم حفظ الإعدادات محلياً في هذا المتصفح","Messaging, social, Google and more":"المراسلة والتواصل الاجتماعي وGoogle والمزيد","Available to configure":"متاح للإعداد","Campaign draft needs your approval":"مسودة الحملة بانتظار موافقتك","Two captions and three language variants are ready for review.":"تعليقان وثلاث نسخ لغوية جاهزة للمراجعة.","Café Atlas launched a weekday offer":"أطلق Café Atlas عرضاً خلال أيام الأسبوع","A new fixed-price brunch promotion was added to the competition feed.":"تمت إضافة عرض برنش جديد بسعر ثابت إلى موجز المنافسة.","Weekly competitor brief is ready":"التقرير الأسبوعي عن المنافسين جاهز","The Agent completed its review and saved a report to Deliverables.":"أكمل الوكيل مراجعته وحفظ تقريراً في الملفات الناتجة.","Instagram connection is available":"اتصال Instagram متاح","Connect a demo account to preview the future social publishing workflow.":"اربط حساباً تجريبياً لمعاينة آلية النشر الاجتماعي مستقبلاً.","Monthly intelligence usage is at 63%":"استخدام التحليلات الشهري عند 63٪","You have 14 of 22 demo intelligence runs remaining this month.":"تبقى لديك 14 عملية تحليل تجريبية من أصل 22 لهذا الشهر.","New review pattern detected":"تم رصد نمط جديد في التقييمات","Kawa Studio is receiving more mentions of fast service in sample reviews.":"تتكرر الإشارة إلى سرعة الخدمة أكثر في التقييمات التجريبية لـ Kawa Studio.","Instagram is connected for the demo":"تم ربط Instagram في الوضع التجريبي","The local demo connection is ready in this workspace. No external service was contacted.":"الاتصال التجريبي المحلي جاهز في مساحة العمل هذه. لم يتم الاتصال بأي خدمة خارجية.","Connected for this demo":"متصل لهذه التجربة","Updated just now":"تم التحديث الآن","Disconnected just now":"تم قطع الاتصال الآن","Telegram":"Telegram","WhatsApp Business":"WhatsApp Business","Facebook Pages":"صفحات Facebook","Google Business Profile":"الملف التجاري على Google","Google Drive":"Google Drive","Google Calendar":"تقويم Google","Webhooks":"Webhooks","Send Agent alerts, reports and approval requests to your Telegram workspace.":"أرسل تنبيهات الوكيل والتقارير وطلبات الموافقة إلى مساحة Telegram الخاصة بك.","Preview customer messaging workflows and approved response delivery.":"عاين سير رسائل العملاء وإرسال الردود المعتمدة.","Prepare social activity monitoring and content publishing workflows.":"جهّز مراقبة النشاط الاجتماعي وسير نشر المحتوى.","Organize page activity, campaign handoffs and public engagement workflows.":"نظّم نشاط الصفحات وتسليم الحملات والتفاعل العام.","Keep business profile insights and location context together.":"اجمع إحصاءات الملف التجاري وسياق الموقع في مكان واحد.","Keep generated reports and brand deliverables organized in one place.":"نظّم التقارير المُنشأة وملفات الهوية في مكان واحد.","Prepare email follow-ups and customer communication handoffs.":"جهّز متابعة رسائل البريد وتسليم محادثات العملاء.","Preview campaign calendars, scheduled reviews and task reminders.":"عاين جداول الحملات والمراجعات المجدولة وتذكيرات المهام.","Explore future event delivery to tools maintained by your team.":"استكشف إرسال الأحداث مستقبلاً إلى الأدوات التي يديرها فريقك.","No integrations found":"لم يتم العثور على تكاملات","No read notifications to clear":"لا توجد إشعارات مقروءة لمسحها","No external service will be contacted. This only saves a local demo state.":"لن يتم الاتصال بأي خدمة خارجية. سيتم حفظ حالة تجريبية محلية فقط.","This connector is only simulated. No provider login window will open.":"هذا التكامل محاكاة فقط. لن تفتح نافذة تسجيل دخول لمزود الخدمة.","Connection label":"اسم الاتصال","Connect for demo":"اتصال تجريبي","Save connection":"حفظ الاتصال","Configure":"إعداد","Manage":"إدارة","Disconnect":"قطع الاتصال","Integration disconnected":"تم فصل التكامل","Connection saved for this demo":"تم حفظ الاتصال لهذه التجربة","Integration settings saved":"تم حفظ إعدادات التكامل","Approvals":"الموافقات","Notifications":"الإشعارات","Integrations":"التكاملات","Your activity":"نشاطك","Stay on top of important updates across BrandUp.":"تابع التحديثات المهمة في جميع أنحاء BrandUp.","Mark all as read":"تحديد الكل كمقروء","All notifications":"كل الإشعارات","All":"الكل","Unread":"غير المقروءة","Agent":"الوكيل","Competitors":"المنافسون","System":"النظام","No notifications match this filter.":"لا توجد إشعارات تطابق هذا التصفية.","Open":"فتح","Mark read":"تحديد كمقروء","Clear read notifications":"مسح الإشعارات المقروءة","Notification preferences":"تفضيلات الإشعارات","Choose which events appear in your activity center.":"اختر الأحداث التي تظهر في مركز النشاط.","Agent task updates":"تحديثات مهام الوكيل","Approval requests":"طلبات الموافقة","Competitor activity":"نشاط المنافسين","Integration status":"حالة التكاملات","Weekly intelligence summary":"ملخص استخبارات أسبوعي","In-app delivery":"إشعارات داخل المنصة","Email and push delivery will be configured when the backend is connected.":"سيتم إعداد إشعارات البريد الإلكتروني والدفع عند ربط الخلفية البرمجية.","Notification opened":"تم فتح الإشعار","All notifications marked as read":"تم تحديد جميع الإشعارات كمقروءة","Read notifications cleared":"تم مسح الإشعارات المقروءة","Approval":"موافقة","Competitor":"منافس","Integration":"تكامل","No unread notifications":"لا توجد إشعارات غير مقروءة","Integration hub":"مركز التكاملات","Connect BrandUp to the channels and services your team uses.":"اربط BrandUp بالقنوات والخدمات التي يستخدمها فريقك.","Demo connectors":"تكاملات تجريبية","Connected":"متصل","Demo connected":"متصل تجريبياً","Not connected":"غير متصل","Available":"متاح","Configure":"إعداد","Connect":"اتصال","Disconnect":"قطع الاتصال","Search integrations":"البحث عن التكاملات","Filter by category or search for a service.":"صفِّ حسب الفئة أو ابحث عن خدمة.","Messaging":"المراسلة","Social":"التواصل الاجتماعي","Google":"Google","Other":"أخرى","Connection overview":"نظرة عامة على الاتصالات","Demo connections":"اتصالات تجريبية","Available connectors":"التكاملات المتاحة","Connection details":"تفاصيل الاتصال","Connection label":"اسم الاتصال","Choose how this connector should appear in your workspace.":"اختر كيف سيظهر هذا التكامل في مساحة عملك.","Send activity alerts":"إرسال تنبيهات النشاط","Sync approved deliverables":"مزامنة الملفات المعتمدة","Save connection":"حفظ الاتصال","Connect for demo":"الاتصال للتجربة","No external service will be contacted. This only saves a local demo state.":"لن يتم الاتصال بأي خدمة خارجية. سيتم حفظ حالة تجريبية محلية فقط.","Connection saved for this demo":"تم حفظ الاتصال لهذه التجربة","Integration disconnected":"تم قطع الاتصال بالتكامل","Integration settings saved":"تم حفظ إعدادات التكامل","No integrations found":"لم يتم العثور على تكاملات","Connected in this browser only":"متصل في هذا المتصفح فقط","Manage":"إدارة","Connected account":"الحساب المتصل","Last updated":"آخر تحديث","Workspace access":"الوصول إلى مساحة العمل","Review permissions":"مراجعة الأذونات","This is a front-end preview. OAuth, API tokens and real messaging are not active.":"هذا عرض للواجهة فقط. تسجيل OAuth ورموز API والمراسلة الحقيقية غير مفعلة.","Activity center":"مركز النشاط","Unread notifications":"الإشعارات غير المقروءة","Today":"اليوم","Notification settings saved":"تم حفظ تفضيلات الإشعارات","Unsubscribe":"إلغاء التفعيل","No notifications yet":"لا توجد إشعارات حالياً","Connection status":"حالة الاتصال","Sample workspace":"مساحة عمل تجريبية","Telegram alerts":"تنبيهات Telegram","Google Drive files":"ملفات Google Drive","A safer connection flow will be added with the backend.":"ستتم إضافة عملية اتصال آمنة عند بناء الخلفية البرمجية.","Use demo connection":"استخدام اتصال تجريبي","This connector is only simulated. No provider login window will open.":"هذا التكامل محاكاة فقط. لن تفتح نافذة تسجيل دخول لمزود الخدمة.","Sign out":"تسجيل الخروج","Demo session":"جلسة تجريبية","Signed in with the local demonstration account. No server or database is connected.":"تم تسجيل الدخول باستخدام الحساب التجريبي المحلي. لا يوجد خادم أو قاعدة بيانات متصلة.","Classic Light":"الكلاسيكي الفاتح","BrandUp Signature":"هوية براند أب","Ocean Air":"نسيم المحيط","Ocean Night":"ليل المحيط","Fresh Grove":"الخضرة المنعشة","Forest Canopy":"مظلة الغابة","The original white canvas, deep blue rail and bright yellow accents.":"الخلفية البيضاء الأصلية مع شريط أزرق عميق ولمسات صفراء زاهية.","Deep BrandUp blue pages, golden sidebar and crisp white text.":"صفحات زرقاء عميقة، وشريط جانبي ذهبي، ونص أبيض واضح.","Cool coastal blues, pale surfaces and a warm golden accent.":"درجات أزرق ساحلية هادئة، ومساحات فاتحة، ولمسة ذهبية دافئة.","Deep marine-blue pages with a golden sidebar and soft blue panels.":"صفحات زرقاء بحرية داكنة مع شريط ذهبي ولوحات زرقاء هادئة.","Fresh green sidebar, warm white canvas and gentle yellow accents.":"شريط جانبي أخضر منعش وخلفية بيضاء دافئة ولمسات صفراء ناعمة.","Rich forest-green pages, golden rail and bright readable text.":"صفحات خضراء غابية عميقة وشريط ذهبي ونص واضح ومشرق.","Choose a colour palette for your BrandUp workspace.":"اختر لوحة ألوان لمساحة عمل براند أب.","Six coordinated palettes across light and dark modes. Your selection is saved on this device.":"ست لوحات ألوان متناسقة للوضعين الفاتح والداكن. يتم حفظ اختيارك على هذا الجهاز.","Workspaces":"مساحات العمل","Create":"إنشاء","Operate":"إدارة","Overview":"نظرة عامة","AI Agent":"وكيل الذكاء الاصطناعي","Competitor radar":"رادار المنافسين","Competition feed":"موجز المنافسة","Market research":"أبحاث السوق","Brander Studio":"استوديو العلامة التجارية","Content creator":"منشئ المحتوى","Customer inbox":"صندوق رسائل العملاء","Reports & automation":"التقارير والأتمتة","Pro plan":"خطة برو","63% used":"تم استخدام 63٪","14 of 22 monthly intelligence runs remaining.":"تبقّت 14 عملية تحليل من أصل 22 لهذا الشهر.","Workspace owner":"مالك مساحة العمل","Demo workspace":"مساحة عمل تجريبية","Local growth team":"فريق النمو المحلي","Command center":"مركز التحكم","Centre district":"منطقة الوسط","Demo workspace / Local growth team":"مساحة عمل تجريبية / فريق النمو المحلي","Run scan":"بدء التحليل","Opportunity score":"مؤشر الفرص","↑ 12 points vs last week":"↑ 12 نقطة مقارنة بالأسبوع الماضي","Competitors monitored":"المنافسون قيد المتابعة","5 high-activity businesses":"5 مؤسسات ذات نشاط مرتفع","Review with you":"بانتظار مراجعتك","2 recommendations · 1 reply":"توصيتان · رد واحد","Ask the BrandUp Agent":"اسأل وكيل BrandUp","Describe the outcome. BrandUp plans the research, uses the right tools and brings the decision back to you.":"صف النتيجة التي تريدها. يخطط BrandUp للبحث ويستخدم الأدوات المناسبة ثم يعرض عليك القرار.","Ready":"جاهز","What should I understand or create today?":"ما الذي تريد مني تحليله أو إنشاؤه اليوم؟","Run":"تشغيل","3 recommendations are ready":"3 توصيات جاهزة","2 sources checked · waiting for your review":"تم التحقق من مصدرين · بانتظار مراجعتك","Open Agent workspace":"فتح مساحة عمل الوكيل","Market pulse":"نبض السوق","The three signals worth acting on first":"أهم ثلاثة مؤشرات تستحق اتخاذ إجراء بشأنها","Late-morning demand":"الطلب في أواخر الصباح","Strongest intent cluster · 10:00–12:00":"أقوى فترة اهتمام · 10:00–12:00","Weekday brunch pricing":"أسعار البرنش خلال أيام الأسبوع","3 competitors changed offers":"3 منافسين غيّروا عروضهم","New visual hook":"فكرة بصرية جديدة","Café Atlas is leading with a fixed-price board":"يتصدر Café Atlas بعرض ذي سعر ثابت","New":"جديد","Real map context · sample pins are demo data.":"خريطة فعلية · العلامات المعروضة بيانات تجريبية.","Open market research":"فتح أبحاث السوق","Open":"فتح","Your operating partner":"شريكك التشغيلي","A dedicated workspace for planning, research, tool use, approvals and follow-through.":"مساحة مخصصة للتخطيط والبحث واستخدام الأدوات والموافقات ومتابعة التنفيذ.","Demo agent":"وكيل تجريبي","View history":"عرض السجل","What should BrandUp work on?":"ما المهمة التي تريد من BrandUp تنفيذها؟","Give the Agent a goal, not a feature. It will turn the request into clear steps and keep you in control.":"امنح الوكيل هدفاً لا مجرد ميزة. سيحوّل طلبك إلى خطوات واضحة مع إبقاء التحكم بيدك.","Run task":"تنفيذ المهمة","e.g. Compare our brunch offer with nearby competitors and draft a response…":"مثال: قارن عرض البرنش لدينا بعروض المنافسين القريبين واكتب رداً مناسباً…","I’m ready to research the market, compare competitors, create a campaign, localize it into Darija, French and English, or prepare a report. I’ll show my steps before anything is sent.":"أنا جاهز لدراسة السوق ومقارنة المنافسين وإنشاء حملة وتكييفها بالدارجة والفرنسية والإنجليزية أو إعداد تقرير. سأعرض الخطوات قبل إرسال أي شيء.","Find the clearest opportunity for weekday mornings and turn it into a campaign.":"اعثر على أوضح فرصة لصباح أيام الأسبوع وحوّلها إلى حملة تسويقية.","Suggested plan · ready for review":"الخطة المقترحة · جاهزة للمراجعة","4 steps · public sources only · no messages will be sent automatically":"4 خطوات · مصادر عامة فقط · لن يتم إرسال أي رسائل تلقائياً","Read your market brief and operating context":"قراءة موجز السوق وسياق العمل","Compared nearby offers and demand signals":"مقارنة العروض القريبة ومؤشرات الطلب","Draft a campaign with one clear promise":"إعداد حملة بوعد واضح ومحدد","Bring back the draft for approval":"عرض المسودة للحصول على الموافقة","Compare competitor offers":"مقارنة عروض المنافسين","Pricing, positioning, objections and response angles.":"الأسعار والتموضع والاعتراضات وزوايا الرد.","Find a local opportunity":"اكتشاف فرصة محلية","Demand, segments, pricing and a testable next move.":"الطلب والشرائح والأسعار والخطوة التالية القابلة للاختبار.","Shape the brand":"تشكيل هوية العلامة","Names, positioning, personas, palette and voice.":"الأسماء والتموضع وشخصيات العملاء والألوان ونبرة التواصل.","Create a campaign":"إنشاء حملة","Brief, captions, email and localized variants.":"موجز ونصوص منشورات وبريد إلكتروني ونسخ ملائمة للغات.","Agent memory":"ذاكرة الوكيل","What your feedback has changed.":"ما الذي غيّرته ملاحظاتك.","Prioritize local offers":"إعطاء الأولوية للعروض المحلية","Feedback applied yesterday":"تم تطبيق الملاحظة أمس","Learned":"تم التعلّم","Keep approvals explicit":"إبقاء الموافقات واضحة","Always ask before sending":"طلب الموافقة دائماً قبل الإرسال","On":"مفعّل","Use three languages":"استخدام ثلاث لغات","Darija · French · English":"الدارجة · الفرنسية · الإنجليزية","Recent runs":"عمليات التنفيذ الأخيرة","Auditable, not magical.":"قابلة للتدقيق وليست سحراً.","Weekly competitor scan":"متابعة أسبوعية للمنافسين","3 recommendations ready":"3 توصيات جاهزة","Market pricing update":"تحديث أسعار السوق","24 businesses compared":"تمت مقارنة 24 مؤسسة","Competitive landscape":"المشهد التنافسي","A real map view of nearby businesses, activity density and the signals worth investigating.":"خريطة للمؤسسات القريبة وكثافة النشاط والمؤشرات التي تستحق المتابعة.","Add competitor":"إضافة منافس","Scan now":"تحليل الآن","Centre district ·":"منطقة الوسط ·","radius":"نطاق","OpenStreetMap context with demo locations. Choose a radius to change the monitored area.":"خريطة OpenStreetMap مع مواقع تجريبية. اختر النطاق لتغيير المنطقة التي تتم متابعتها.","Tracked competitors":"المنافسون الذين تتم متابعتهم","Change is compared with the previous 7 days.":"تتم مقارنة التغييرات بالأيام السبعة السابقة.","Business":"المؤسسة","Category":"الفئة","Latest signal":"أحدث مؤشر","7d change":"التغيير خلال 7 أيام","Status":"الحالة","High activity":"نشاط مرتفع","Watching":"قيد المراقبة","Low activity":"نشاط منخفض","What changed nearby":"ما الذي تغيّر بالقرب منك","A compact read of competitor posts, offers, profile changes and the visual hooks behind them.":"ملخص لمنشورات المنافسين وعروضهم وتغييرات ملفاتهم الشخصية والأفكار البصرية التي يستخدمونها.","Refresh feed":"تحديث الموجز","All activity":"كل الأنشطة","Offer":"عرض","Creative":"إبداع بصري","Positioning":"التموضع","Customer need":"احتياج العميل","signals":"مؤشرات","Promotion":"ترويج","Visual hook":"جاذبية بصرية","Profile change":"تغيير في الملف الشخصي","Review signal":"مؤشر من التقييمات","New post":"منشور جديد","28 min ago":"قبل 28 دقيقة","2 hours ago":"قبل ساعتين","Yesterday":"أمس","2 days ago":"قبل يومين","3 days ago":"قبل 3 أيام","Analyze":"تحليل","Counter-marketing angle":"زاوية تسويقية مضادة","BrandUp turns activity into an opportunity—not a copycat brief.":"يحوّل BrandUp نشاط المنافسين إلى فرصة، بدلاً من مجرد تقليدهم.","Create response":"إنشاء رد","What the market is rewarding":"ما الذي يقدّره السوق","Simple, named offers.":"عروض بسيطة وواضحة الاسم.","Fast service promises.":"وعود بسرعة الخدمة.","Specific moments of use.":"مواقف استخدام محددة.","Where competitors are leaving room":"المساحات التي يتركها المنافسون","Few offers speak to regulars.":"قلة من العروض تستهدف الزبائن الدائمين.","Most visuals are product-only.":"معظم التصاميم تركز على المنتج فقط.","Late mornings feel under-served.":"فترة أواخر الصباح لا تحظى بخدمة كافية.","Demand signals":"مؤشرات الطلب","A working view of demand, segments, price and local opportunity.":"نظرة عملية إلى الطلب والشرائح والأسعار والفرص المحلية.","New market report":"تقرير سوق جديد","Market opportunity":"فرصة السوق","↑ 9 points this month":"↑ 9 نقاط هذا الشهر","Avg. ticket":"متوسط الفاتورة","↑ 6% across 24 businesses":"↑ 6٪ لدى 24 مؤسسة","Peak demand":"ذروة الطلب","Late-morning intent cluster":"فترة الاهتمام في أواخر الصباح","Underserved segment":"شريحة غير مخدومة بما يكفي","Students":"الطلاب","High repeat potential":"احتمال مرتفع لتكرار الزيارة","Pricing benchmark":"مقارنة الأسعار","Illustrative Centre district snapshot · DZD":"لقطة توضيحية لمنطقة الوسط · دج","Export":"تصدير","Offer type":"نوع العرض","Market low":"أقل سعر في السوق","Market median":"متوسط السعر في السوق","Your price":"سعرك","Position":"الموقع التنافسي","Espresso + pastry":"إسبريسو مع معجنات","Competitive":"تنافسي","Brunch plate":"طبق برنش","Strong":"قوي","Cold brew":"قهوة كولد برو","Premium":"فاخر","Workday combo":"وجبة يوم العمل","Opportunity":"فرصة","Customer segments":"شرائح العملاء","Weighted by intent and repeat value":"حسب الاهتمام واحتمال تكرار الشراء","Students & early-career":"الطلاب والمهنيون في بداية مسيرتهم","Price-aware · repeat potential":"حساسون للسعر · قابلية لتكرار الزيارة","share":"النسبة","Remote workers":"العاملون عن بُعد","Stay duration · weekday need":"مدة البقاء · احتياج أيام الأسبوع","Weekend social":"الزيارات الاجتماعية في عطلة الأسبوع","Visual discovery · group visits":"اكتشاف بصري · زيارات جماعية","Recommended opportunity":"الفرصة الموصى بها","A clear test with a measurable reason to exist.":"اختبار واضح لهدف يمكن قياسه.","Turn into campaign":"تحويل إلى حملة","High-confidence test":"اختبار بدرجة ثقة عالية","Own the late morning.":"اجعل أواخر الصباح وقتك المميز.","Package a workday combo from 10:00 to 12:00 with one clear promise: useful fuel, ready in five minutes.":"قدّم وجبة عمل من 10:00 إلى 12:00 بوعد واضح: استراحة مفيدة وجاهزة خلال خمس دقائق.","Expected impact: repeat weekday visits":"الأثر المتوقع: زيارات متكررة خلال أيام الأسبوع","Test for 14 days":"اختبار لمدة 14 يوماً","From idea to identity":"من الفكرة إلى الهوية","Build a coherent brand system before you build the next campaign.":"أنشئ نظاماً متكاملاً لهوية العلامة قبل إعداد حملتك التالية.","Export brand book":"تصدير دليل العلامة","Name ideas":"أفكار الأسماء","Palette":"لوحة الألوان","Personas":"شخصيات العملاء","Brand assets":"عناصر العلامة","Brand position":"تموضع العلامة","A warm, capable neighbourhood coffee brand for people who want a better pause in the middle of a busy day.":"علامة مقهى محلية ودودة وموثوقة للأشخاص الذين يبحثون عن استراحة أفضل وسط يوم مزدحم.","Make the everyday stop feel considered.":"اجعل الاستراحة اليومية لحظة تستحق الاهتمام.","Name directions":"اتجاهات الأسماء","Short, memorable and easy to say in Darija, French and English.":"أسماء قصيرة وسهلة التذكر والنطق بالدارجة والفرنسية والإنجليزية.","Working palette":"لوحة الألوان المقترحة","A grounded palette that feels local, warm and easy to extend across social creative.":"لوحة ألوان متوازنة بطابع محلي ودافئ وسهلة الاستخدام في تصاميم التواصل الاجتماعي.","Primary persona":"شخصية العميل الأساسية","The focused regular: 24–34, works or studies nearby, values speed but notices detail.":"الزبون المنتظم المهتم بالتفاصيل: عمره 24–34 عاماً، يعمل أو يدرس بالقرب، ويقدّر السرعة والجودة.","Asset checklist":"قائمة عناصر الهوية","Logo, profile avatar, social templates and a one-page brand guide are ready to generate.":"الشعار وصورة الحساب وقوالب التواصل الاجتماعي ودليل العلامة من صفحة واحدة جاهزة للإنشاء.","Needs":"الاحتياجات","Fast ordering.":"طلب سريع.","A place to focus.":"مكان مناسب للتركيز.","Something worth sharing.":"تجربة تستحق المشاركة.","Objections":"الاعتراضات","“It takes too long.”":"«يستغرق وقتاً طويلاً.»","“It is too expensive.”":"«سعره مرتفع جداً.»","“It feels generic.”":"«يفتقر إلى التميّز.»","Brand line":"عبارة العلامة","Confidence 86%":"مستوى الثقة: 86٪","Generate another":"إنشاء نسخة أخرى","Campaign workspace":"مساحة الحملات","Turn a market signal into a campaign your team can review, localize and ship.":"حوّل مؤشراً من السوق إلى حملة يمكن لفريقك مراجعتها وتكييفها ونشرها.","Localize":"تكييف اللغة","New campaign":"حملة جديدة","Late morning campaign":"حملة أواخر الصباح","Built from the opportunity BrandUp found in Market research.":"تم إعدادها بناءً على الفرصة التي اكتشفها BrandUp في أبحاث السوق.","Draft":"مسودة","Campaign concept · English":"فكرة الحملة · الإنجليزية","A useful pause, ready when you are. Try our weekday combo from 10:00 to 12:00—espresso, warm pastry and a quiet table in five minutes.":"استراحة مفيدة في الوقت المناسب. جرّب وجبتنا خلال أيام الأسبوع من 10:00 إلى 12:00: إسبريسو ومعجنات ساخنة وطاولة هادئة خلال خمس دقائق.","Instagram caption · 112 words":"نص منشور إنستغرام · 112 كلمة","Copy draft":"نسخ المسودة","Workflow":"سير العمل","One campaign, three review steps.":"حملة واحدة وثلاث خطوات للمراجعة.","Brief generated":"تم إنشاء الموجز","Market signal attached":"تم إرفاق مؤشر السوق","Localize content":"تكييف المحتوى","Approve and schedule":"الموافقة والجدولة","Requires your review":"يتطلب مراجعتك","Review localized versions":"مراجعة النسخ المكيّفة","Content variants":"نسخ المحتوى","One idea, adapted for the way people actually read.":"فكرة واحدة مكيّفة مع طريقة قراءة الجمهور.","French · professionnel":"الفرنسية · أسلوب مهني","Darija · Arabizi":"الدارجة · أرابيزية","Customer conversations":"محادثات العملاء","Classify the message, check the FAQ and prepare a reply before anything is sent.":"صنّف الرسالة وراجع الأسئلة الشائعة وجهّز الرد قبل إرسال أي شيء.","Export to CRM":"تصدير إلى نظام العملاء","Positive":"إيجابي","Neutral":"محايد","Mixed":"مختلط","Reservation":"حجز","Feedback":"ملاحظات","Do you have oat milk and a quiet table?":"هل لديكم حليب الشوفان وطاولة هادئة؟","Can I reserve the back table for Thursday?":"هل يمكنني حجز الطاولة الخلفية ليوم الخميس؟","The brunch was lovely, but the wait was long.":"كان البرنش رائعاً، لكن الانتظار كان طويلاً.","Instagram DM · classified":"رسالة إنستغرام · مصنّفة","Hi ":"مرحباً ","yes—we have oat milk and a few quiet tables near the back. I can hold one for you today if you share your arrival time.":"نعم، لدينا حليب الشوفان وبعض الطاولات الهادئة في الخلف. يمكنني حجز واحدة لك اليوم إذا أخبرتني بوقت وصولك.","Suggested reply · FAQ matched":"رد مقترح · مطابق للأسئلة الشائعة","Context checked: opening hours, dairy alternatives and table availability. No inventory conflict detected.":"تم التحقق من ساعات العمل وبدائل الحليب وتوفر الطاولات. لم يتم رصد أي تعارض في المخزون.","Approve & send":"موافقة وإرسال","Regenerate":"إعادة الإنشاء","Keep the work moving":"واصل سير العمل","Deliver the right update on the right cadence, with approval gates where they matter.":"احصل على التحديث المناسب في الوقت المناسب، مع طلب الموافقة عند الحاجة.","New automation":"أتمتة جديدة","Generate report":"إنشاء تقرير","Recent deliverables":"الملفات المنجزة مؤخراً","Ready to review, download or share.":"جاهزة للمراجعة أو التنزيل أو المشاركة.","Competitor intelligence · December":"تحليل المنافسين · ديسمبر","PDF · 18 pages · generated today":"PDF · 18 صفحة · أُنشئ اليوم","Centre district market study":"دراسة سوق منطقة الوسط","CSV + charts · generated yesterday":"CSV + رسوم بيانية · أُنشئت أمس","Brand book · working draft":"دليل العلامة · مسودة عمل","PDF · 9 pages · awaiting approval":"PDF · 9 صفحات · بانتظار الموافقة","Review":"مراجعة","Active automations":"عمليات الأتمتة النشطة","Recurring work with an explicit checkpoint.":"مهام متكررة مع نقطة مراجعة واضحة.","Every Monday · 08:00 · next in 5 days":"كل يوم اثنين · 08:00 · التالية بعد 5 أيام","Monthly market brief":"موجز السوق الشهري","1st of month · email + Telegram":"أول الشهر · البريد الإلكتروني + Telegram","New activity alerts":"تنبيهات النشاط الجديد","Immediate · approval before send":"فوري · موافقة قبل الإرسال","Delivery channels":"قنوات الإرسال","Connect the places where your team already makes decisions.":"اربط الأدوات التي يستخدمها فريقك لاتخاذ القرارات.","Alerts, report delivery and approve actions from your phone.":"تنبيهات وإرسال تقارير وموافقات من هاتفك.","Review suggested replies and campaign checkpoints.":"مراجعة الردود المقترحة ومراحل اعتماد الحملات.","Send scheduled reports to your team and clients.":"إرسال التقارير المجدولة إلى فريقك وعملائك.","Trust layer":"طبقة الثقة","Activity & plan":"النشاط والخطة","See what BrandUp did, what it learned from your feedback and how much room is left.":"اطّلع على ما نفّذه BrandUp وما تعلّمه من ملاحظاتك والرصيد المتبقي لك.","Export history":"تصدير السجل","Audit history":"سجل التدقيق","Every agent action has a source, outcome and timestamp.":"لكل إجراء ينفذه الوكيل مصدر ونتيجة وطابع زمني.","All":"الكل","Agent":"الوكيل","You":"أنت","Approved “Market report: Centre district”":"تمت الموافقة على «تقرير السوق: منطقة الوسط»","You · decision recorded and report marked ready":"أنت · تم تسجيل القرار ووضع علامة الجاهزية على التقرير","Checked 24 competitor profiles":"تم فحص 24 ملفاً للمنافسين","Agent · public pages and review signals":"الوكيل · صفحات عامة ومؤشرات التقييمات","Feedback applied: prioritize local offers":"تم تطبيق الملاحظة: إعطاء الأولوية للعروض المحلية","Learning history · confidence updated":"سجل التعلم · تم تحديث مستوى الثقة","Generated “late morning” campaign":"تم إنشاء حملة «أواخر الصباح»","Agent · 3 language variants created":"الوكيل · تم إنشاء 3 نسخ لغوية","Pro plan usage":"استخدام خطة برو","Resets on 1 January 2027.":"تُجدّد في 1 يناير 2027.","intelligence runs used":"عمليات تحليل مستخدمة","14 left":"المتبقي 14","Competitor limit":"حد المنافسين","24 of 50 tracked":"تمت متابعة 24 من أصل 50","Automations":"عمليات الأتمتة","3 of 10 active":"3 من أصل 10 نشطة","Compare plans":"مقارنة الخطط","Notifications":"الإشعارات","Help":"المساعدة","Open navigation":"فتح قائمة التنقل","Close navigation":"إغلاق قائمة التنقل","Platform language":"لغة المنصة","Competitor scan started. New activity will appear here when ready.":"بدأ تحليل المنافسين. ستظهر الأنشطة الجديدة هنا عند جهوزها.","Add competitor flow opened for this demo.":"تم فتح نموذج إضافة منافس لهذه التجربة.","Competitor scan refreshed — 2 new signals found.":"تم تحديث تحليل المنافسين — رُصد مؤشّران جديدان.","A fresh version is being drafted.":"يجري إعداد نسخة جديدة.","Map centred on your business.":"تم توسيط الخريطة على موقع مؤسستك.","Help centre opened for the BrandUp demo.":"تم فتح مركز المساعدة الخاص بتجربة BrandUp.","3 review checkpoints need your attention.":"هناك 3 نقاط مراجعة تحتاج إلى انتباهك.","Workspace selector opened for this demo.":"تم فتح محدد مساحة العمل لهذه التجربة.","Task added to the Agent composer.":"تمت إضافة المهمة إلى محرر الوكيل.","Action completed.":"اكتمل الإجراء.","Agent queued:":"تمت إضافة طلب الوكيل إلى قائمة الانتظار:","Monitoring radius updated to":"تم تحديث نطاق المراقبة إلى","Tuesday, 15 December 2026":"الثلاثاء 15 ديسمبر 2026","A clearer view of your market.":"رؤية أوضح لسوقك.","Start with the signal that matters, ask the Agent to do the work, then review the next move.":"ابدأ بالمؤشر الأهم، ودع الوكيل ينفّذ العمل، ثم راجع الخطوة التالية.","Your business":"مؤسستك","Your location · Centre district":"موقعك · منطقة الوسط","High activity · +8% this week":"نشاط مرتفع · +8٪ هذا الأسبوع","Profile change · 6 new photos":"تغيير في الملف الشخصي · 6 صور جديدة","Positive movement · +2% this week":"تطور إيجابي · +2٪ هذا الأسبوع","Quiet week · no new activity":"أسبوع هادئ · لم يتم رصد نشاط جديد","Coffee & brunch":"مقهى وبرنش","Bakery & coffee":"مخبوزات وقهوة","Specialty coffee":"قهوة مختصة","Coffee shop":"مقهى","New promotion":"عرض ترويجي جديد","New review pattern":"نمط جديد من التقييمات","Quiet week":"أسبوع هادئ","20% off weekday brunch":"خصم 20٪ على البرنش خلال أيام الأسبوع","Added 6 new photos":"تمت إضافة 6 صور جديدة","Praise for fast service":"إشادات بسرعة الخدمة","No new activity detected":"لم يتم رصد نشاط جديد","Café Atlas leads with a simple fixed-price board":"يتصدر Café Atlas بعرض بسيط ذي سعر ثابت","A bold 20% weekday brunch offer is getting repeated in stories and local shares.":"يحظى عرض البرنش بخصم 20٪ خلال أيام الأسبوع بتداول متكرر في القصص والمشاركات المحلية.","Le Jardin shifted to people-first product photography":"انتقل Le Jardin إلى تصوير المنتجات مع التركيز على الأشخاص","New images focus on the hands, the pour and the first bite—not the room.":"تركز الصور الجديدة على الأيدي وطريقة التقديم واللقمة الأولى، لا على المكان.","Kawa Studio updated its service promise":"حدّث Kawa Studio وعد الخدمة الذي يقدمه","“Ready in 5 minutes” now appears in the profile bio and pinned post.":"أصبحت عبارة «جاهز خلال 5 دقائق» تظهر في نبذة الحساب والمنشور المثبت.","Moka House is collecting praise for quiet seating":"يحصل Moka House على إشادات بمقاعده الهادئة","Recent reviews mention laptop-friendly tables four times this week.":"ذكرت التقييمات الحديثة الطاولات المناسبة للعمل بالحاسوب أربع مرات هذا الأسبوع.","Café Atlas is testing a late-morning combo":"يختبر Café Atlas وجبة في أواخر الصباح","A new visual hook pairs cold brew with a small pastry at a clean price point.":"تجمع فكرة بصرية جديدة بين قهوة كولد برو ومعجنات صغيرة بسعر واضح.","Le Jardin added delivery availability":"أضاف Le Jardin خدمة التوصيل","The service area expanded to two adjacent neighbourhoods.":"توسعت منطقة الخدمة لتشمل حيين متجاورين.","Use as a signal":"استخدمه كمؤشر","Compare the offer with your own margin.":"قارن العرض بهامش الربح لديك.","Check whether the audience overlaps.":"تحقق مما إذا كان الجمهور المستهدف متداخلاً.","Watch next":"ما يجب متابعته","Repeat activity over 7 days.":"تكرار النشاط خلال 7 أيام.","Review new customer language.":"راجع العبارات الجديدة التي يستخدمها العملاء.","Build counter-campaign":"إنشاء حملة مضادة","BrandUp has enough signal to recommend a response, but not enough to claim causality. This demo keeps the reasoning visible so your team can decide.":"لدى BrandUp مؤشرات كافية لاقتراح رد، لكنها لا تكفي لإثبات علاقة سببية. تعرض هذه التجربة مسار التفكير بوضوح كي يتمكن فريقك من اتخاذ القرار.","Hi":"مرحباً","Item opened for review.":"تم فتح العنصر للمراجعة.","Item approved and recorded in activity history.":"تمت الموافقة على العنصر وتسجيله في سجل النشاط.","Analysis started for this signal.":"بدأ تحليل هذا المؤشر.","Counter-campaign brief prepared in the Agent composer.":"تم إعداد موجز الحملة المضادة في محرر الوكيل.","Report generation started. You will get a review checkpoint when it is ready.":"بدأ إعداد التقرير. ستتمكن من مراجعته عند اكتماله.","Demo export prepared as CSV.":"تم تجهيز ملف التصدير التجريبي بصيغة CSV.","Brand book export prepared as PDF.":"تم تجهيز دليل العلامة بصيغة PDF.","Localized versions queued: Darija, French and English.":"تمت إضافة النسخ المكيّفة بالدارجة والفرنسية والإنجليزية إلى قائمة الانتظار.","New campaign brief created.":"تم إنشاء موجز حملة جديد.","Draft copied to clipboard.":"تم نسخ المسودة إلى الحافظة.","Download prepared for this demo file.":"تم تجهيز تنزيل ملف التجربة هذا.","Automation setup opened for this demo.":"تم فتح إعداد الأتمتة لهذه التجربة.","Channel connection flow opened.":"تم فتح إجراء ربط القناة.","Activity filter applied to the map.":"تم تطبيق مرشح النشاط على الخريطة.","Audit history export prepared.":"تم تجهيز تصدير سجل التدقيق.","Plan comparison opened.":"تم فتح مقارنة الخطط.","Agent history opened.":"تم فتح سجل الوكيل.","2h":"ساعتان","18m":"18 دقيقة","9m":"9 دقائق","8m":"8 دقائق","24m":"24 دقيقة","1h":"ساعة","OpenStreetMap contributors":"مساهمو OpenStreetMap","Competitor detail":"تفاصيل المنافس","Task added to the review queue":"تمت إضافة المهمة إلى قائمة المراجعة","Your location":"موقعك","This week":"هذا الأسبوع","Preferences":"التفضيلات","Settings":"الإعدادات","Choose how BrandUp looks on this device.":"اختر مظهر BrandUp على هذا الجهاز.","Appearance":"المظهر","Switch between the original light workspace and the BrandUp blue-and-yellow theme.":"بدّل بين المظهر الفاتح الأصلي وسمة BrandUp الزرقاء والصفراء.","Saved on this device":"محفوظ على هذا الجهاز","Light mode":"الوضع الفاتح","Original bright BrandUp appearance.":"مظهر BrandUp الفاتح الأصلي.","BrandUp dark mode":"الوضع الداكن لـ BrandUp","Deep navy pages with a yellow sidebar and white text.":"صفحات بأزرق داكن عميق مع شريط جانبي أصفر ونص أبيض."}
    };
    Object.assign(translations.fr, {"Switch to light mode":"Passer en mode clair","Switch to dark mode":"Passer en mode sombre", 
      
      'Manage':'Gérer','Business & account':'Entreprise et compte','Business & account':'Entreprise et compte','Business profile':'Profil de l’entreprise','Locations':'Emplacements','Team':'Équipe','Account':'Compte','Onboarding':'Configuration initiale','Complete your workspace setup':'Terminez la configuration de votre espace','Set up the business context BrandUp uses across research, campaigns and reports.':'Configurez le contexte de votre entreprise utilisé par BrandUp pour les recherches, campagnes et rapports.','Setup progress':'Progression de la configuration','Business details':'Informations sur l’entreprise','Save business profile':'Enregistrer le profil','Business name':'Nom de l’entreprise','Category':'Catégorie','Website':'Site web','Description':'Description','Business email':'E-mail professionnel','Phone':'Téléphone','Country':'Pays','City':'Ville','Address':'Adresse','Time zone':'Fuseau horaire','Locations & branches':'Sites et succursales','Manage the places connected to this business.':'Gérez les lieux associés à cette entreprise.','Add location':'Ajouter un emplacement','Main location':'Emplacement principal','Active branch':'Succursale active','Team members':'Membres de l’équipe','Invite colleagues and assign clear access levels.':'Invitez des collègues et attribuez des niveaux d’accès clairs.','Invite member':'Inviter un membre','Full name':'Nom complet','Work email':'E-mail professionnel','Role':'Rôle','Owner':'Propriétaire','Marketing manager':'Responsable marketing','Analyst':'Analyste','Editor':'Éditeur','Viewer':'Lecteur','Pending invite':'Invitation en attente','Profile & security':'Profil et sécurité','Personal details and account access for this demo workspace.':'Informations personnelles et accès au compte de démonstration.','Save account details':'Enregistrer les informations','Active sessions':'Sessions actives','This browser':'Ce navigateur','Current session':'Session actuelle','Recent sign-ins':'Connexions récentes','No real authentication provider is connected.':'Aucun fournisseur d’authentification réel n’est connecté.','Complete':'Terminé','Continue setup':'Continuer la configuration','Business context':'Contexte de l’entreprise','Add your first location':'Ajoutez votre premier emplacement','Invite your team':'Invitez votre équipe','Review agent context':'Vérifiez le contexte de l’agent','Business profile saved':'Profil de l’entreprise enregistré','Location added':'Emplacement ajouté','Invitation added to demo team':'Invitation ajoutée à l’équipe de démonstration','Workspace':'Espace de travail','Switch workspace':'Changer d’espace de travail','Current workspace':'Espace de travail actuel','Select a workspace':'Sélectionner un espace de travail','Agent Command Center':'Centre de commande Agent','Overview':'Vue d’ensemble','Runs & queue':'Exécutions et file','Approvals':'Validations','Memory':'Mémoire','Conversations':'Conversations','Deliverables':'Livrables','Execution history, approvals and reusable context — all in one place.':'Historique des exécutions, validations et contexte réutilisable au même endroit.','New task':'Nouvelle tâche','Task queue':'File des tâches','Execution timeline':'Chronologie d’exécution','Run details':'Détails de l’exécution','Queued':'En attente','Running':'En cours','Completed':'Terminé','Cancelled':'Annulé','Failed':'Échec','Start':'Démarrer','Advance demo':'Faire avancer la démo','Cancel':'Annuler','Retry':'Réessayer','Details':'Détails','Tool execution':'Exécution des outils','Tool trace':'Trace des outils','Sources checked':'Sources vérifiées','Review queue':'File de validation','Pending':'En attente','Approved':'Approuvé','Rejected':'Refusé','Review':'Examiner','Approve':'Approuver','Reject':'Refuser','Agent memory':'Mémoire de l’agent','Add memory':'Ajouter à la mémoire','Remove':'Supprimer','Saved conversations':'Conversations enregistrées','Open conversation':'Ouvrir la conversation','Save current conversation':'Enregistrer la conversation actuelle','Generated deliverables':'Livrables générés','Preview':'Aperçu','Download demo file':'Télécharger le fichier de démonstration','Task title':'Titre de la tâche','Task status':'État de la tâche','Progress':'Progression','Execution steps':'Étapes d’exécution','Approval recorded':'Validation enregistrée','Task cancelled':'Tâche annulée','Task restarted':'Tâche relancée','Task added to queue':'Tâche ajoutée à la file','Memory saved':'Mémoire enregistrée','Conversation opened':'Conversation ouverte','Demo export generated':'Export de démonstration généré','Password & access':'Mot de passe et accès','Current password':'Mot de passe actuel','New password':'Nouveau mot de passe','Confirm new password':'Confirmer le nouveau mot de passe','Update password':'Mettre à jour le mot de passe','Preview the password update flow. The demo sign-in password is not changed.':'Prévisualisez le changement de mot de passe. Le mot de passe de démonstration ne sera pas modifié.','Password updates are simulated until authentication is connected.':'Le changement de mot de passe est simulé jusqu’à la connexion du système d’authentification.','Password update preview completed. Demo credentials remain unchanged.':'La prévisualisation du changement est terminée. Les identifiants de démonstration restent inchangés.','New passwords do not match.':'Les nouveaux mots de passe ne correspondent pas.','Use at least 8 characters for the new password.':'Utilisez au moins 8 caractères pour le nouveau mot de passe.','Add a note BrandUp should remember':'Ajoutez une note que BrandUp doit retenir','Create a task to see it appear in the queue.':'Créez une tâche pour la voir apparaître dans la file.','All changes are stored locally for this demonstration.':'Toutes les modifications sont enregistrées localement pour cette démonstration.'
    });
    Object.assign(translations.ar, {"Switch to light mode":"التبديل إلى الوضع الفاتح","Switch to dark mode":"التبديل إلى الوضع الداكن", 
      
      'Manage':'الإدارة','Business & account':'الأعمال والحساب','Business profile':'ملف النشاط التجاري','Locations':'المواقع','Team':'الفريق','Account':'الحساب','Onboarding':'الإعداد الأولي','Complete your workspace setup':'أكمل إعداد مساحة العمل','Set up the business context BrandUp uses across research, campaigns and reports.':'أعد سياق نشاطك التجاري الذي يستخدمه BrandUp في الأبحاث والحملات والتقارير.','Setup progress':'تقدم الإعداد','Business details':'تفاصيل النشاط التجاري','Save business profile':'حفظ ملف النشاط','Business name':'اسم النشاط التجاري','Category':'الفئة','Website':'الموقع الإلكتروني','Description':'الوصف','Business email':'البريد الإلكتروني للنشاط','Phone':'الهاتف','Country':'البلد','City':'المدينة','Address':'العنوان','Time zone':'المنطقة الزمنية','Locations & branches':'المواقع والفروع','Manage the places connected to this business.':'أدر المواقع المرتبطة بهذا النشاط التجاري.','Add location':'إضافة موقع','Main location':'الموقع الرئيسي','Active branch':'فرع نشط','Team members':'أعضاء الفريق','Invite colleagues and assign clear access levels.':'ادعُ زملاءك وحدد مستويات وصول واضحة.','Invite member':'دعوة عضو','Full name':'الاسم الكامل','Work email':'البريد الإلكتروني للعمل','Role':'الدور','Owner':'المالك','Marketing manager':'مدير التسويق','Analyst':'محلل','Editor':'محرر','Viewer':'مشاهد','Pending invite':'دعوة معلقة','Profile & security':'الملف الشخصي والأمان','Personal details and account access for this demo workspace.':'البيانات الشخصية والوصول إلى حساب مساحة العمل التجريبية.','Save account details':'حفظ بيانات الحساب','Active sessions':'الجلسات النشطة','This browser':'هذا المتصفح','Current session':'الجلسة الحالية','Recent sign-ins':'عمليات تسجيل الدخول الأخيرة','No real authentication provider is connected.':'لا يوجد مزود مصادقة حقيقي متصل.','Complete':'مكتمل','Continue setup':'متابعة الإعداد','Business context':'سياق النشاط التجاري','Add your first location':'أضف موقعك الأول','Invite your team':'ادعُ فريقك','Review agent context':'راجع سياق الوكيل','Business profile saved':'تم حفظ ملف النشاط التجاري','Location added':'تمت إضافة الموقع','Invitation added to demo team':'تمت إضافة الدعوة إلى الفريق التجريبي','Workspace':'مساحة العمل','Switch workspace':'تبديل مساحة العمل','Current workspace':'مساحة العمل الحالية','Select a workspace':'اختر مساحة عمل','Agent Command Center':'مركز تحكم الوكيل','Runs & queue':'التنفيذات وقائمة الانتظار','Approvals':'الموافقات','Memory':'الذاكرة','Conversations':'المحادثات','Deliverables':'المخرجات','Execution history, approvals and reusable context — all in one place.':'سجل التنفيذ والموافقات والسياق القابل لإعادة الاستخدام في مكان واحد.','New task':'مهمة جديدة','Task queue':'قائمة المهام','Execution timeline':'الجدول الزمني للتنفيذ','Run details':'تفاصيل التنفيذ','Queued':'قيد الانتظار','Running':'قيد التنفيذ','Completed':'مكتمل','Cancelled':'ملغى','Failed':'فشل','Start':'بدء','Advance demo':'تقدم التجربة','Cancel':'إلغاء','Retry':'إعادة المحاولة','Details':'التفاصيل','Tool execution':'تنفيذ الأدوات','Tool trace':'سجل الأدوات','Sources checked':'المصادر التي تم فحصها','Review queue':'قائمة المراجعة','Pending':'معلق','Approved':'تمت الموافقة','Rejected':'مرفوض','Review':'مراجعة','Approve':'موافقة','Reject':'رفض','Agent memory':'ذاكرة الوكيل','Add memory':'إضافة إلى الذاكرة','Remove':'حذف','Saved conversations':'المحادثات المحفوظة','Open conversation':'فتح المحادثة','Save current conversation':'حفظ المحادثة الحالية','Generated deliverables':'المخرجات التي تم إنشاؤها','Preview':'معاينة','Download demo file':'تنزيل ملف تجريبي','Task title':'عنوان المهمة','Task status':'حالة المهمة','Progress':'التقدم','Execution steps':'خطوات التنفيذ','Approval recorded':'تم تسجيل الموافقة','Task cancelled':'تم إلغاء المهمة','Task restarted':'تمت إعادة تشغيل المهمة','Task added to queue':'تمت إضافة المهمة إلى القائمة','Memory saved':'تم حفظ الذاكرة','Conversation opened':'تم فتح المحادثة','Demo export generated':'تم إنشاء ملف تجريبي','Password & access':'كلمة المرور والوصول','Current password':'كلمة المرور الحالية','New password':'كلمة المرور الجديدة','Confirm new password':'تأكيد كلمة المرور الجديدة','Update password':'تحديث كلمة المرور','Preview the password update flow. The demo sign-in password is not changed.':'معاينة إجراء تغيير كلمة المرور. لن يتم تغيير كلمة مرور الدخول التجريبية.','Password updates are simulated until authentication is connected.':'تغيير كلمة المرور تجريبي إلى حين ربط نظام المصادقة.','Password update preview completed. Demo credentials remain unchanged.':'اكتملت معاينة تغيير كلمة المرور. بيانات الدخول التجريبية لم تتغير.','New passwords do not match.':'كلمتا المرور الجديدتان غير متطابقتين.','Use at least 8 characters for the new password.':'استخدم 8 أحرف على الأقل لكلمة المرور الجديدة.','Add a note BrandUp should remember':'أضف ملاحظة ينبغي أن يتذكرها BrandUp','Create a task to see it appear in the queue.':'أنشئ مهمة لتظهر في قائمة الانتظار.','All changes are stored locally for this demonstration.':'يتم حفظ جميع التغييرات محلياً لأغراض العرض فقط.'
    });


    Object.assign(translations.fr, {"Workspace preferences": "Préférences de l’espace de travail", "Manage your appearance, AI provider profiles and account access.": "Gérez votre apparence, vos profils de fournisseurs IA et l’accès au compte.", "Appearance": "Apparence", "AI providers & API": "Fournisseurs IA et API", "Account & security": "Compte et sécurité", "Provider profiles": "Profils de fournisseurs", "Store non-secret connection details for future backend setup.": "Enregistrez les détails non sensibles pour la future configuration du backend.", "Add provider profile": "Ajouter un profil fournisseur", "Edit provider profile": "Modifier le profil fournisseur", "These settings are local metadata only. No connection is made.": "Ces paramètres sont uniquement des métadonnées locales. Aucune connexion n’est établie.", "Profile name": "Nom du profil", "Provider": "Fournisseur", "Base URL": "URL de base", "Model identifier": "Identifiant du modèle", "API key": "Clé API", "Optional preview field · never saved": "Champ facultatif · jamais enregistré", "Use as default profile": "Utiliser comme profil par défaut", "Credential safety:": "Sécurité des identifiants :", "This demo deliberately discards the API key. In production, provider secrets must be sent to an authenticated backend over HTTPS and stored server-side in a secret manager or encrypted vault. Never put API keys in browser storage.": "Cette démo supprime volontairement la clé API. En production, les secrets doivent être transmis au backend authentifié via HTTPS et stockés côté serveur dans un coffre-fort sécurisé. Ne stockez jamais de clés API dans le navigateur.", "Local configuration only · no live provider test": "Configuration locale uniquement · aucun test de connexion", "Save profile": "Enregistrer le profil", "Save changes": "Enregistrer les modifications", "Cancel": "Annuler", "No provider profiles yet": "Aucun profil fournisseur", "Add a provider endpoint to prepare BrandUp for its server-side AI gateway.": "Ajoutez un point de terminaison pour préparer la passerelle IA côté serveur de BrandUp.", "Default": "Par défaut", "Make default": "Définir par défaut", "Remove": "Supprimer", "Recommended connection path": "Parcours de connexion recommandé", "Browser → BrandUp API → LiteLLM gateway → Gemini / Qwen / other approved providers.": "Navigateur → API BrandUp → passerelle LiteLLM → Gemini / Qwen / autres fournisseurs autorisés.", "Backend required": "Backend requis", "The browser should submit a provider profile ID and task request. The backend owns credentials, routing, quotas, retries, tracing and provider access.": "Le navigateur transmet un identifiant de profil et une demande. Le backend gère les identifiants, le routage, les quotas, les nouvelles tentatives, le suivi et l’accès aux fournisseurs.", "On": "Activé", "Off": "Désactivé", "Use HTTPS for provider endpoints (HTTP is allowed only for localhost).": "Utilisez HTTPS pour les fournisseurs (HTTP est autorisé uniquement sur localhost).", "Enter a valid provider URL.": "Saisissez une URL de fournisseur valide.", "Complete the profile name and model identifier.": "Renseignez le nom du profil et l’identifiant du modèle.", "Provider profile saved. API key was discarded and no connection was made.": "Profil enregistré. La clé API a été supprimée et aucune connexion n’a été établie.", "Default provider profile updated locally": "Profil fournisseur par défaut mis à jour localement", "Provider profile removed": "Profil fournisseur supprimé", "The current demo password is incorrect.": "Le mot de passe de démonstration actuel est incorrect."});
    Object.assign(translations.ar, {"Workspace preferences": "تفضيلات مساحة العمل", "Manage your appearance, AI provider profiles and account access.": "أدر المظهر وملفات مزودي الذكاء الاصطناعي وإمكانية الوصول إلى الحساب.", "Appearance": "المظهر", "AI providers & API": "مزودو الذكاء الاصطناعي وواجهة API", "Account & security": "الحساب والأمان", "Provider profiles": "ملفات مزودي الخدمة", "Store non-secret connection details for future backend setup.": "احفظ تفاصيل الاتصال غير السرية استعداداً لإعداد الخادم لاحقاً.", "Add provider profile": "إضافة ملف مزود", "Edit provider profile": "تعديل ملف المزود", "These settings are local metadata only. No connection is made.": "هذه بيانات محلية فقط. لا يتم إنشاء أي اتصال.", "Profile name": "اسم الملف", "Provider": "المزود", "Base URL": "الرابط الأساسي", "Model identifier": "معرّف النموذج", "API key": "مفتاح API", "Optional preview field · never saved": "حقل اختياري للمعاينة · لا يتم حفظه", "Use as default profile": "استخدامه كملف افتراضي", "Credential safety:": "أمان بيانات الاعتماد:", "This demo deliberately discards the API key. In production, provider secrets must be sent to an authenticated backend over HTTPS and stored server-side in a secret manager or encrypted vault. Never put API keys in browser storage.": "يتجاهل هذا العرض مفتاح API عمداً. في الإنتاج يجب إرسال الأسرار إلى خادم موثّق عبر HTTPS وتخزينها بأمان على الخادم. لا تضع مفاتيح API في تخزين المتصفح.", "Local configuration only · no live provider test": "إعداد محلي فقط · لا يوجد اختبار اتصال مباشر", "Save profile": "حفظ الملف", "Save changes": "حفظ التغييرات", "Cancel": "إلغاء", "No provider profiles yet": "لا توجد ملفات مزودين بعد", "Add a provider endpoint to prepare BrandUp for its server-side AI gateway.": "أضف عنوان مزود لإعداد بوابة الذكاء الاصطناعي على الخادم لاحقاً.", "Default": "افتراضي", "Make default": "تعيين كافتراضي", "Remove": "حذف", "Recommended connection path": "مسار الاتصال المقترح", "Browser → BrandUp API → LiteLLM gateway → Gemini / Qwen / other approved providers.": "المتصفح ← واجهة BrandUp ← بوابة LiteLLM ← Gemini / Qwen / مزودون معتمدون آخرون.", "Backend required": "يتطلب الخادم", "The browser should submit a provider profile ID and task request. The backend owns credentials, routing, quotas, retries, tracing and provider access.": "يرسل المتصفح معرّف ملف المزود والطلب فقط. ويتولى الخادم بيانات الاعتماد والتوجيه والحصص وإعادة المحاولة والتتبع والاتصال بالمزودين.", "On": "مفعّل", "Off": "متوقف", "Use HTTPS for provider endpoints (HTTP is allowed only for localhost).": "استخدم HTTPS لعناوين المزودين (يسمح بـ HTTP على localhost فقط).", "Enter a valid provider URL.": "أدخل رابط مزود صالحاً.", "Complete the profile name and model identifier.": "أكمل اسم الملف ومعرّف النموذج.", "Provider profile saved. API key was discarded and no connection was made.": "تم حفظ الملف. تم تجاهل مفتاح API ولم يتم إنشاء اتصال.", "Default provider profile updated locally": "تم تحديث المزود الافتراضي محلياً", "Provider profile removed": "تم حذف ملف المزود", "The current demo password is incorrect.": "كلمة مرور العرض الحالية غير صحيحة."});

    // Clear, consistent Arabic terminology for Algerian business, commerce and marketing workflows.
    Object.assign(translations.ar, {
  ". BrandUp has enough signal to recommend a response, but not enough to claim causality. This demo keeps the reasoning visible so your team can decide.": "تتوفر لدى BrandUp مؤشرات تساعد على اقتراح استجابة تسويقية، لكنها لا تكفي لإثبات علاقة سببية. تعرض هذه النسخة التجريبية مبررات الاقتراح ليتمكن فريقك من اتخاذ القرار.",
  "· API key is never stored in this demo": "· لا يُحفظ مفتاح API في هذه النسخة التجريبية",
  "· Centre district": "· وسط المدينة",
  "1 active": "جلسة نشطة واحدة",
  "10 km": "10 كم",
  "2 km": "2 كم",
  "5 km": "5 كم",
  "A safer connection flow will be added with the backend. These demo connectors are not live service connections.": "سيُضاف مسار ربط آمن عند تجهيز الخادم. الاتصالات المعروضة هنا تجريبية وليست اتصالات فعلية بالخدمات.",
  "Active sessions": "جلسات الدخول النشطة",
  "Active task queue": "قائمة المهام النشطة",
  "Add a provider endpoint to prepare BrandUp for its server-side AI gateway.": "أضف عنوان خدمة مزود الذكاء الاصطناعي لتهيئة بوابة BrandUp على الخادم.",
  "Add location": "إضافة موقع",
  "Add memory": "إضافة معلومة إلى الذاكرة",
  "Saved to this workspace.": "تم الحفظ في مساحة العمل.",
  "Advance demo": "تحديث حالة المهمة التجريبية",
  "Alibaba Qwen": "Alibaba Qwen",
  "All changes are stored locally for this demonstration.": "تُحفظ جميع التغييرات محلياً في هذا المتصفح لأغراض العرض فقط.",
  "API key": "مفتاح API",
  "Approval first": "الاعتماد أولاً",
  "Approval queue": "قائمة طلبات الاعتماد",
  "Approval required before messages or external publishing": "يلزم اعتمادك قبل إرسال الرسائل أو النشر على أي منصة خارجية.",
  "Backend required": "يتطلب ربط الخادم",
  "Base URL": "عنوان الخدمة الأساسي (URL)",
  "Browser → BrandUp API → LiteLLM gateway → Gemini / Qwen / other approved providers.": "المتصفح ← واجهة برمجة تطبيقات BrandUp ← بوابة LiteLLM ← Gemini / Qwen / مزودون آخرون معتمدون.",
  "Business details": "بيانات المؤسسة",
  "Business email": "البريد الإلكتروني للمؤسسة",
  "Business name": "اسم المؤسسة",
  "Campaign writer · localization · report builder": "كاتب الحملات · تكييف المحتوى · إعداد التقارير",
  "Centre district · radius": "وسط المدينة · نطاق جغرافي",
  "Choose a task above to inspect tool traces and manage its state.": "اختر مهمة من القائمة لعرض سجل الأدوات ومتابعة حالتها.",
  "Competitor watchlist · public-page monitor · market analyzer": "قائمة متابعة المنافسين · مراقبة الصفحات العامة · محلل السوق",
  "Complete your workspace setup": "أكمل إعداد مساحة العمل",
  "Confirm new password": "تأكيد كلمة المرور الجديدة",
  "Context the Agent should respect.": "السياق والتعليمات التي يجب أن يلتزم بها الوكيل الذكي.",
  "Conversation history": "سجل المحادثات",
  "Create and edit brand and campaign content.": "إنشاء محتوى الهوية التجارية والحملات التسويقية وتحريره.",
  "Create campaigns, review insights and approve content.": "إنشاء الحملات التسويقية ومراجعة المؤشرات واعتماد المحتوى.",
  "Creation tools": "أدوات إنشاء المحتوى",
  "Credential safety:": "حماية بيانات الاعتماد:",
  "Current password": "كلمة المرور الحالية",
  "Current session · just now": "الجلسة الحالية · الآن",
  "Current workspace": "مساحة العمل الحالية",
  "Custom REST API": "واجهة REST مخصصة",
  "Darija, French and Standard Arabic / English.": "الدارجة الجزائرية والفرنسية والعربية الفصحى والإنجليزية.",
  "Demo invitation only. No email is sent.": "دعوة تجريبية فقط؛ لن يتم إرسال أي بريد إلكتروني.",
  "Demo login": "تسجيل دخول تجريبي",
  "Demo session overview.": "ملخص الجلسة التجريبية.",
  "Demo trace · structured result recorded": "سجل تجريبي · تم تسجيل النتيجة المنظّمة",
  "Execution controls": "أدوات التحكم في التنفيذ",
  "Execution steps": "مراحل التنفيذ",
  "Execution timeline": "الخط الزمني للتنفيذ",
  "Export CSV": "تصدير ملف CSV",
  "Files created during demo Agent runs. Downloads contain sample content.": "ملفات أُنشئت خلال تشغيل المهام التجريبية للوكيل الذكي. تحتوي الملفات المنزّلة على بيانات نموذجية.",
  "Food & beverage": "الأغذية والمشروبات",
  "Full name": "الاسم الكامل",
  "Generated deliverables": "الملفات والمخرجات المُنشأة",
  "Google Gemini": "Google Gemini",
  "Hi , yes—we have oat milk and a few quiet tables near the back. I can hold one for you today if you share your arrival time.": "مرحباً، نعم، يتوفر لدينا حليب الشوفان وبعض الطاولات الهادئة في الخلف. يمكننا حجز طاولة لك اليوم إذا أخبرتنا بوقت وصولك.",
  "Information used to ground market analysis, brand work and Agent recommendations.": "المعلومات التي تستند إليها دراسة السوق وأعمال بناء العلامة التجارية وتوصيات الوكيل الذكي.",
  "Invite colleagues and assign clear access levels.": "أضف أعضاء فريقك وحدد صلاحية الوصول المناسبة لكل عضو.",
  "Invite member": "دعوة عضو",
  "Keep this accurate so future Agent results use the right business context.": "احرص على دقة هذه البيانات حتى تستند نتائج الوكيل الذكي إلى سياق صحيح لنشاطك التجاري.",
  "Language adaptation": "تكييف المحتوى لغوياً وثقافياً",
  "Latest activity": "أحدث النشاطات",
  "LiteLLM Gateway": "بوابة LiteLLM",
  "Local configuration only · no live provider test": "إعداد محلي فقط · لا يتم اختبار الاتصال بالمزود",
  "Local context": "سياق النشاط التجاري",
  "Local demo storage · Yesterday": "حُفظ محلياً في النسخة التجريبية · أمس",
  "Location name": "اسم الموقع",
  "Locations & branches": "المواقع والفروع",
  "Make default": "تعيين كمزود افتراضي",
  "Manage business, billing, team and all workspaces.": "إدارة المؤسسة والفوترة والفريق ومساحات العمل.",
  "Manage the places connected to this business.": "إدارة مواقع المؤسسة وفروعها ونقاط نشاطها.",
  "Mark context reviewed": "تأكيد مراجعة السياق",
  "Marketing manager": "مسؤول التسويق",
  "Memory principles": "ضوابط ذاكرة الوكيل الذكي",
  "Model identifier": "معرّف النموذج",
  "Never publish or send without review.": "لا تنشر المحتوى ولا ترسل الرسائل قبل مراجعتها واعتمادها.",
  "New password": "كلمة المرور الجديدة",
  "No active tasks. Create a task above to see it here.": "لا توجد مهام نشطة. أنشئ مهمة جديدة لتظهر هنا.",
  "No pending approvals.": "لا توجد طلبات اعتماد معلّقة.",
  "No provider profiles yet": "لا توجد ملفات لمزودي الذكاء الاصطناعي بعد.",
  "No real authentication provider is connected.": "لم يتم ربط مزود مصادقة فعلي بعد.",
  "Nothing is sent without your approval.": "لن تُرسل أي رسالة أو يُنفذ أي نشر دون موافقتك.",
  "of 4 complete": "من أصل 4 خطوات مكتملة",
  "Open approvals": "عرض طلبات الاعتماد",
  "Open queue": "عرض قائمة المهام",
  "OpenAI-compatible API": "واجهة برمجة تطبيقات متوافقة مع OpenAI",
  "Optional preview field · never saved": "حقل اختياري للمعاينة · لا يتم حفظه",
  "Password & access": "كلمة المرور وإدارة الدخول",
  "Password updates are simulated until authentication is connected.": "تغيير كلمة المرور تجريبي إلى حين ربط نظام المصادقة الفعلي.",
  "Pause ta3k f nos nhar, wajda f 5 dqayeq. Qahwa, pâtisserie w blassa haniya bach tkamel nharek.": "استراحتك تاع نص النهار، واجدة في خمس دقائق. قهوة وحلوى ومكان هادئ باش تكمل نهارك.",
  "Personal details and account access for this demo workspace.": "بياناتك الشخصية وإعدادات الدخول إلى مساحة العمل التجريبية.",
  "Prefer relevant nearby market signals.": "أعطِ الأولوية لمؤشرات السوق القريبة والمرتبطة بنشاطك.",
  "Preferred language": "اللغة المفضلة",
  "Preview the password update flow. The demo sign-in password is not changed.": "معاينة خطوات تغيير كلمة المرور. لن تتغير كلمة مرور الدخول التجريبية.",
  "Professional services": "الخدمات المهنية",
  "Profile & security": "الملف الشخصي والأمان",
  "Profile name": "اسم الملف",
  "Provider profiles": "ملفات مزودي الذكاء الاصطناعي",
  "Read-only access to shared workspace information.": "صلاحية الاطلاع فقط على المعلومات المشتركة في مساحة العمل.",
  "Recent sign-ins": "عمليات تسجيل الدخول الأخيرة",
  "Recent state changes across Agent runs.": "أحدث التغييرات في حالات مهام الوكيل الذكي.",
  "Recommended connection path": "مسار الربط الموصى به",
  "Reopen a previous planning thread or save the current session.": "افتح محادثة تخطيط سابقة أو احفظ الجلسة الحالية للعودة إليها لاحقاً.",
  "Research tools": "أدوات دراسة السوق",
  "Resume in composer": "متابعة في محرر المهام",
  "Reusable business context": "سياق المؤسسة القابل لإعادة الاستخدام",
  "Reusable business context and preferences.": "بيانات المؤسسة وتفضيلاتها التي يمكن إعادة استخدامها.",
  "Review details": "مراجعة التفاصيل",
  "Review every outward-facing action before it leaves the workspace.": "راجع كل إجراء موجّه إلى العملاء أو المنصات الخارجية واعتمده قبل تنفيذه.",
  "Review queue": "قائمة المراجعة والاعتماد",
  "Role permissions": "صلاحيات الأدوار",
  "Safety checkpoints": "نقاط التحقق والحماية",
  "Save account details": "حفظ بيانات الحساب",
  "Save business profile": "حفظ ملف المؤسسة",
  "Save current conversation": "حفظ المحادثة الحالية",
  "Save location": "حفظ الموقع",
  "Session restored": "تمت استعادة الجلسة",
  "Set up the business context BrandUp uses across research, campaigns and reports.": "أدخل بيانات المؤسسة التي سيعتمد عليها BrandUp في دراسة السوق والحملات التسويقية والتقارير.",
  "Signed in with the local demonstration account.": "تم تسجيل الدخول باستخدام الحساب التجريبي المحلي.",
  "Simple demo permission boundaries.": "حدود الصلاحيات في هذه النسخة التجريبية.",
  "Six coordinated palettes. Your selection is saved on this device.": "ست لوحات ألوان متناسقة. يُحفظ اختيارك على هذا الجهاز.",
  "Start, advance, cancel or retry demo runs. No external tools are executed.": "ابدأ المهام التجريبية أو حدّثها أو ألغها أو أعد تشغيلها. لا يتم تشغيل أدوات خارجية.",
  "Store non-secret connection details for future backend setup.": "احفظ تفاصيل الاتصال غير السرية استعداداً لربط الخادم لاحقاً.",
  "Switch workspace": "تبديل مساحة العمل",
  "Task queue": "قائمة المهام",
  "tasks queued or in progress": "مهام قيد الانتظار أو التنفيذ",
  "Team members": "أعضاء الفريق",
  "The browser should submit a provider profile ID and task request. The backend owns credentials, routing, quotas, retries, tracing and provider access.": "يرسل المتصفح معرّف ملف المزود وطلب المهمة فقط. ويتولى الخادم إدارة بيانات الاعتماد وتوجيه الطلبات والحصص وإعادة المحاولة والتتبع والاتصال بمزودي الذكاء الاصطناعي.",
  "These notes are demo memory entries stored in this browser.": "هذه ملاحظات تجريبية محفوظة في ذاكرة المتصفح.",
  "These settings are local metadata only. No connection is made.": "هذه إعدادات وصفية محلية فقط، ولا يتم من خلالها إنشاء أي اتصال.",
  "This browser": "هذا المتصفح",
  "This browser · Today": "هذا المتصفح · اليوم",
  "This demo deliberately discards the API key. In production, provider secrets must be sent to an authenticated backend over HTTPS and stored server-side in a secret manager or encrypted vault. Never put API keys in browser storage.": "تتجاهل هذه النسخة التجريبية مفتاح API عمداً. في النسخة الفعلية، تُرسل مفاتيح المزودين إلى الخادم عبر HTTPS بعد التحقق من هوية المستخدم، وتُحفظ في مخزن آمن للأسرار. لا تحفظ مفاتيح API في المتصفح.",
  "This item is a frontend demonstration. Review the recommendation, then approve or reject it. No message will be sent and no external channel is connected.": "هذا العنصر جزء من العرض التجريبي للواجهة. راجع التوصية ثم اعتمدها أو ارفضها. لن تُرسل أي رسالة، ولا توجد قناة خارجية متصلة.",
  "This saved thread is a local demo record. Resume it by bringing its topic back into the Agent composer.": "هذه المحادثة محفوظة كسجل تجريبي محلي. يمكنك متابعة العمل بإعادة موضوعها إلى محرر مهام الوكيل الذكي.",
  "Time zone": "المنطقة الزمنية",
  "Tool execution": "تنفيذ الأداة",
  "Tool runs and deliverables remain traceable.": "يمكن تتبع عمليات تشغيل الأدوات والملفات الناتجة عنها.",
  "Travel & hospitality": "السياحة والضيافة",
  "Update password": "تحديث كلمة المرور",
  "Use as default profile": "اعتماد هذا الملف كمزود افتراضي",
  "View research, maps, reports and competitor signals.": "الاطلاع على دراسات السوق والخرائط والتقارير ومؤشرات المنافسين.",
  "Work email": "البريد الإلكتروني للعمل",
  "Your profile preferences are stored locally in this demo.": "تُحفظ تفضيلات ملفك الشخصي محلياً في هذه النسخة التجريبية.",
  "1 km": "1 كم",
  "3 km": "3 كم",
  "15 km": "15 كم",
  "30 days": "30 يوماً",
  "7 days": "7 أيام",
  "French · professionnel": "الفرنسية · أسلوب مهني",
  "Darija · Arabizi": "الدارجة الجزائرية · بالحروف اللاتينية",
  "Darija · Arabic script": "الدارجة الجزائرية · بالحروف العربية",
  "Business & account": "المؤسسة والحساب",
  "Business profile": "ملف المؤسسة",
  "Market research": "دراسة السوق",
  "Competitor radar": "رادار المنافسين",
  "Competition feed": "موجز أنشطة المنافسين",
  "AI Agent": "وكيل الذكاء الاصطناعي",
  "Agent Command Center": "مركز إدارة الوكيل الذكي",
  "Customer inbox": "رسائل العملاء",
  "Reports & automation": "التقارير والأتمتة",
  "Integrations": "التكامل مع الخدمات",
  "Workspace": "مساحة العمل",
  "Business context": "سياق المؤسسة",
  "Category": "مجال النشاط",
  "Owner": "مالك المؤسسة",
  "Viewer": "مستخدم بصلاحية العرض",
  "Approval": "الاعتماد",
  "Approvals": "طلبات الاعتماد",
  "Competitor": "المنافس",
  "Competitors": "المنافسون",
  "Campaign": "حملة تسويقية",
  "Positioning": "التموقع التسويقي",
  "Brand identity": "الهوية التجارية",
  "Localization": "تكييف المحتوى لغوياً وثقافياً",
  "Customer": "العميل",
  "Customers": "العملاء",
  "Leads": "العملاء المحتملون",
  "Market share": "الحصة السوقية",
  "Sales": "المبيعات",
  "Conversion rate": "معدل التحويل",
  "API": "واجهة برمجة التطبيقات (API)",
  "Backend": "الخادم الخلفي",
  "Provider": "مزود الخدمة",
  "Providers": "مزودو الخدمة",
  "Agent": "الوكيل الذكي",
  "Deliverables": "المخرجات والملفات الناتجة",
  "Memory": "الذاكرة",
  "Onboarding": "الإعداد الأولي",
  "Workspaces": "مساحات العمل"
});

    Object.assign(translations.ar, {
      "Street and district": "الشارع والحي",
      "e.g. Downtown branch": "مثال: فرع وسط المدينة",
      "e.g. BrandUp demo account": "مثال: حساب BrandUp تجريبي",
      "e.g. Primary AI gateway": "مثال: بوابة الذكاء الاصطناعي الرئيسية",
      "e.g. gemini-2.5-flash or qwen-plus": "مثال: gemini-2.5-flash أو qwen-plus",
      "Enter only when backend credential storage is ready": "لا تدخل المفتاح إلا بعد تجهيز الخادم لحفظ بيانات الاعتماد بأمان",
      "What should I understand or create today?": "ما الذي تريد مني فهمه أو إنجازه اليوم؟",
      "e.g. Compare our brunch offer with nearby competitors and draft a response…": "مثال: قارن عرضنا بعروض المنافسين القريبين، ثم اقترح رداً تسويقياً…",
      "Settings sections": "أقسام الإعدادات",
      "Role for": "صلاحية العضو: ",
      "Business and account sections": "أقسام المؤسسة والحساب",
      "Agent workspace sections": "أقسام مساحة عمل الوكيل الذكي",
      "Integration categories": "فئات التكاملات",
      "Notification filters": "مرشحات الإشعارات",
      "Mark read": "وضع علامة مقروء",
      "Remove location": "حذف الموقع",
      "Remove memory": "حذف المعلومة من الذاكرة",
      "Remove notification": "حذف الإشعار",
      "Send activity alerts": "إرسال تنبيهات النشاط",
      "Sync approved deliverables": "مزامنة الملفات المعتمدة",
      "Unread": "غير مقروءة",
      "Search integrations": "البحث عن خدمة للتكامل",
      "Location name": "اسم الموقع",
      "Address": "العنوان",
      "City": "المدينة",
      "Add location": "إضافة موقع",
      "Save location": "حفظ الموقع",
      "Role": "الصلاحية",
      "Business profile": "ملف المؤسسة",
      "Locations": "المواقع والفروع",
      "Team": "الفريق",
      "Account": "الحساب",
      "Market research": "دراسة السوق",
      "Market analysis": "تحليل السوق",
      "Target audience": "الجمهور المستهدف",
      "Marketing campaign": "حملة تسويقية",
      "Marketing campaigns": "الحملات التسويقية",
      "Brand positioning": "التموقع التسويقي للعلامة التجارية",
      "Brand identity": "الهوية التجارية",
      "Visual identity": "الهوية البصرية",
      "Customer acquisition": "استقطاب العملاء",
      "Customer retention": "الحفاظ على العملاء",
      "Pricing strategy": "استراتيجية التسعير",
      "Sales promotion": "ترويج المبيعات",
      "Market share": "الحصة السوقية",
      "Competitor analysis": "تحليل المنافسين",
      "Competitive advantage": "الميزة التنافسية",
      "Demand": "الطلب",
      "Supply": "العرض",
      "Profit margin": "هامش الربح",
      "Conversion rate": "معدل التحويل",
      "Lead generation": "استقطاب العملاء المحتملين",
      "Customer segment": "شريحة العملاء",
      "Product positioning": "تموقع المنتج في السوق"
    });

    // Focused Business & Account Arabic localization. Keep provider/product names and user data unchanged.
    Object.assign(translations.ar, {
      'Workspace foundation': 'إعداد المؤسسة ومساحة العمل',
      'Business & account': 'المؤسسة والحساب',
      'Set up your business, locations and team. This context will later power Agent research and recommendations.': 'أدخل بيانات مؤسستك ومواقعها وأعضاء فريقك. سيعتمد عليها الوكيل الذكي في دراسة السوق وإعداد التوصيات.',
      'Demo workspace': 'مساحة عمل تجريبية',
      'Current workspace': 'مساحة العمل الحالية',
      'Switch workspace': 'تبديل مساحة العمل',
      'Complete your workspace setup': 'أكمل إعداد مساحة العمل',
      'Set up the business context BrandUp uses across research, campaigns and reports.': 'أدخل بيانات المؤسسة التي سيعتمد عليها BrandUp في دراسة السوق والحملات التسويقية والتقارير.',
      'Business profile': 'ملف المؤسسة',
      'Add the details Agent workflows should understand.': 'أضف المعلومات التي يحتاج إليها الوكيل الذكي لفهم نشاط مؤسستك.',
      'Complete business details': 'استكمال بيانات المؤسسة',
      'Add your first location': 'أضف موقع المؤسسة الأول',
      'Give market research a physical starting point.': 'حدّد موقعاً فعلياً للمؤسسة ليكون نقطة انطلاق لدراسة السوق.',
      'Add a location': 'إضافة موقع',
      'Invite your team': 'ادعُ أعضاء فريقك',
      'Assign roles before sharing reports and approvals.': 'حدّد صلاحيات الأعضاء قبل مشاركة التقارير وطلبات الاعتماد.',
      'Invite a teammate': 'دعوة عضو إلى الفريق',
      'Review agent context': 'مراجعة سياق الوكيل الذكي',
      'Review context': 'مراجعة السياق',
      'Confirm the preferences the Agent should follow.': 'راجع التفضيلات والتعليمات التي ينبغي للوكيل الذكي الالتزام بها.',
      'Complete': 'مكتمل',
      'Business details': 'بيانات المؤسسة',
      'Information used to ground market analysis, brand work and Agent recommendations.': 'تُستخدم هذه البيانات في دراسة السوق وبناء الهوية التجارية وصياغة توصيات الوكيل الذكي.',
      'Profile': 'الملف التعريفي',
      'Business name': 'اسم المؤسسة',
      'Category': 'مجال النشاط',
      'Food & beverage': 'الأغذية والمشروبات',
      'Retail': 'تجارة التجزئة',
      'Professional services': 'الخدمات المهنية',
      'Travel & hospitality': 'السفر والضيافة',
      'Other': 'أنشطة أخرى',
      'Website': 'الموقع الإلكتروني',
      'Description': 'نبذة عن المؤسسة',
      'Business email': 'البريد الإلكتروني للمؤسسة',
      'Phone': 'رقم الهاتف',
      'Country': 'البلد',
      'City': 'المدينة',
      'Address': 'العنوان',
      'Time zone': 'المنطقة الزمنية',
      'Keep this accurate so future Agent results use the right business context.': 'احرص على دقة هذه البيانات حتى يستند الوكيل الذكي إلى معلومات صحيحة عند إعداد التحليلات والتوصيات.',
      'Save business profile': 'حفظ بيانات المؤسسة',
      'Locations': 'المواقع والفروع',
      'Locations & branches': 'مواقع المؤسسة وفروعها',
      'Manage the places connected to this business.': 'أدر مواقع المؤسسة وفروعها ونقاط نشاطها.',
      'Add location': 'إضافة موقع',
      'Location name': 'اسم الموقع أو الفرع',
      'e.g. Downtown branch': 'مثال: فرع وسط المدينة',
      'Street and district': 'اسم الشارع والحي',
      'Main location': 'الموقع الرئيسي',
      'Active branch': 'فرع نشط',
      'Active': 'نشط',
      'Remove location': 'حذف الموقع',
      'Saved to this workspace.': 'حُفظ في مساحة العمل.',
      'Save location': 'حفظ الموقع',
      'Location added': 'تمت إضافة الموقع',
      'Team': 'الفريق',
      'Team members': 'أعضاء الفريق',
      'Invite colleagues and assign clear access levels.': 'أضف أعضاء الفريق وحدد صلاحية الوصول المناسبة لكل عضو.',
      'Full name': 'الاسم الكامل',
      'Work email': 'البريد الإلكتروني المهني',
      'Role': 'الصلاحية',
      'Marketing manager': 'مسؤول التسويق',
      'Analyst': 'محلل بيانات',
      'Editor': 'محرر المحتوى',
      'Viewer': 'مستخدم للعرض فقط',
      'Owner': 'مالك مساحة العمل',
      'Invited': 'مدعوّ',
      'Invite member': 'دعوة عضو',
      'Demo invitation only. No email is sent.': 'هذه دعوة تجريبية فقط؛ لن يُرسل أي بريد إلكتروني.',
      'Role permissions': 'صلاحيات الأدوار',
      'Simple demo permission boundaries.': 'توضيح مبسّط للصلاحيات المتاحة لكل دور في هذه النسخة التجريبية.',
      'Manage business, billing, team and all workspaces.': 'إدارة المؤسسة والفوترة وأعضاء الفريق وجميع مساحات العمل.',
      'Create campaigns, review insights and approve content.': 'إعداد الحملات التسويقية ومراجعة مؤشرات الأداء واعتماد المحتوى.',
      'View research, maps, reports and competitor signals.': 'الاطلاع على دراسات السوق والخرائط والتقارير ومؤشرات المنافسين.',
      'Create and edit brand and campaign content.': 'إنشاء محتوى الهوية التجارية والحملات التسويقية وتحريره.',
      'Read-only access to shared workspace information.': 'الاطلاع على المعلومات المشتركة دون إمكانية تعديلها.',
      'Account': 'الحساب',
      'Profile & security': 'البيانات الشخصية والأمان',
      'Personal details and account access for this demo workspace.': 'إدارة بياناتك الشخصية وإعدادات الدخول إلى مساحة العمل التجريبية.',
      'Preferred language': 'اللغة المفضلة',
      'Workspace owner': 'مالك مساحة العمل',
      'Your profile preferences are stored locally in this demo.': 'تُحفظ تفضيلات ملفك الشخصي محلياً في هذه النسخة التجريبية.',
      'Save account details': 'حفظ بيانات الحساب',
      'Password & access': 'كلمة المرور وإعدادات الدخول',
      'Preview the password update flow. The demo sign-in password is not changed.': 'هذه معاينة لخطوات تغيير كلمة المرور؛ لن تتغير كلمة مرور الحساب التجريبي.',
      'Password updates are simulated until authentication is connected.': 'تغيير كلمة المرور تجريبي إلى حين ربط نظام المصادقة الفعلي.',
      'Current password': 'كلمة المرور الحالية',
      'New password': 'كلمة المرور الجديدة',
      'Confirm new password': 'تأكيد كلمة المرور الجديدة',
      'Update password': 'تحديث كلمة المرور',
      'Active sessions': 'جلسات الدخول النشطة',
      'Demo session overview.': 'ملخص جلسة الدخول التجريبية.',
      'This browser': 'هذا المتصفح',
      'Current session · just now': 'الجلسة الحالية · الآن',
      'Current': 'الحالية',
      'No real authentication provider is connected.': 'لم يتم ربط مزود مصادقة فعلي بعد.',
      'Recent sign-ins': 'آخر عمليات تسجيل الدخول',
      'Demo login': 'تسجيل الدخول التجريبي',
      'Session restored': 'تمت استعادة الجلسة',
      'This browser · Today': 'هذا المتصفح · اليوم',
      'Local demo storage · Yesterday': 'حُفظت محلياً في النسخة التجريبية · أمس',
      'Sign out': 'تسجيل الخروج',
      'Select a workspace': 'اختر مساحة عمل',
      'Algiers · Main workspace': 'الجزائر العاصمة · مساحة العمل الرئيسية',
      'Retail · Demo workspace': 'تجارة التجزئة · مساحة عمل تجريبية',
      'Services · Demo workspace': 'الخدمات · مساحة عمل تجريبية',
      'All changes are stored locally for this demonstration.': 'تُحفظ جميع التغييرات محلياً في هذا المتصفح لأغراض العرض فقط.',
      '1,240 DZD': '1,240 د.ج',
      'Illustrative Centre district snapshot · DZD': 'لقطة توضيحية لمنطقة وسط المدينة · الأسعار بالدينار الجزائري (د.ج).',
      'DZD': 'د.ج',
      'English': 'الإنجليزية',
      'Français': 'الفرنسية',
      'Main Street, Centre district · Algiers': 'الشارع الرئيسي، وسط المدينة · الجزائر العاصمة',
      'Algeria': 'الجزائر',
      'Algiers': 'الجزائر العاصمة',
      'Centre district': 'وسط المدينة',
      'University quarter': 'حي الجامعة',
      'University Avenue · Algiers': 'شارع الجامعة · الجزائر العاصمة',
      'Main location': 'الموقع الرئيسي',
      'Active branch': 'فرع نشط',
      'A neighbourhood business focused on thoughtful service and repeat customers.': 'مؤسسة محلية تركّز على جودة الخدمة وبناء علاقات مستمرة مع العملاء.',
      'Avg. ticket': 'متوسط قيمة الفاتورة',
      'Role for ': 'صلاحية العضو: '
    });

    // Final Arabic locale corrections: dynamic labels, demo sample copy and precise commercial wording.
    Object.assign(translations.ar, {
      'Review context': 'مراجعة السياق',
      '1 active': 'جلسة نشطة واحدة',
      'English': 'الإنجليزية',
      'Français': 'الفرنسية',
      'Main Street, Centre district · Algiers': 'الشارع الرئيسي، وسط المدينة · الجزائر العاصمة',
      'Algeria': 'الجزائر',
      'Algiers': 'الجزائر العاصمة',
      'Centre district': 'وسط المدينة',
      'University quarter': 'حي الجامعة',
      'University Avenue · Algiers': 'شارع الجامعة · الجزائر العاصمة',
      'Main location': 'الموقع الرئيسي',
      'Active branch': 'فرع نشط',
      'A neighbourhood business focused on thoughtful service and repeat customers.': 'مؤسسة محلية تركّز على جودة الخدمة وبناء علاقات مستمرة مع العملاء.',
      'Monthly intelligence usage is at 63%': 'يبلغ الاستخدام الشهري لخدمات التحليل 63٪'
    });

    Object.assign(translations.fr, {
      'From idea to identity':'De l’idée à l’identité',
      'Brander Studio':'Studio de marque',
      'A guided brand system for positioning, visual identity, voice and practical applications.':'Un parcours guidé pour définir le positionnement, l’identité visuelle, le ton et les applications de votre marque.',
      'Download SVG':'Télécharger le SVG','Save brand profile':'Enregistrer le profil de marque',
      'Foundation':'Fondations','Business basics, audience and core offer.':'Activité, clientèle et offre principale.',
      'Strategy':'Stratégie','The positioning and promise customers should remember.':'Le positionnement et la promesse à retenir.',
      'Visual identity':'Identité visuelle','Colours, typography and a consistent logo direction.':'Couleurs, typographie et direction du logo.',
      'Brand voice':'Ton de marque','A clear personality for customer communication.':'Une personnalité cohérente pour vos communications.',
      'Applications':'Applications','Preview how the identity works in real placements.':'Prévisualisez votre identité sur des supports concrets.',
      'Step 01 · Foundation':'Étape 01 · Fondations','Start with the business, not the logo.':'Commencez par l’activité, pas par le logo.',
      'Capture the basics BrandUp needs to keep the identity relevant to the market and customers.':'Renseignez les éléments essentiels pour adapter la marque au marché et à la clientèle.',
      'Brand or business name':'Nom de la marque ou de l’entreprise','e.g. Atlas Roastery':'Ex. : Atlas Roastery','Primary market':'Marché principal','City, country':'Ville, pays','Target audience':'Clientèle cible','Main offer':'Offre principale',
      'Step 02 · Strategy':'Étape 02 · Stratégie','Make the difference easy to understand.':'Exprimez clairement votre différence.',
      'Write a practical position and promise. Avoid vague claims that every competitor could use.':'Définissez un positionnement concret et une promesse crédible. Évitez les formules que tous vos concurrents pourraient reprendre.',
      'Market positioning':'Positionnement sur le marché','Value proposition':'Proposition de valeur','A short, memorable brand line':'Une signature courte et mémorable','What makes you different?':'Qu’est-ce qui vous distingue ?',
      'Strong positioning names a customer, a need and a credible reason to choose you.':'Un bon positionnement précise la clientèle, son besoin et une raison crédible de vous choisir.',
      'Step 03 · Visual identity':'Étape 03 · Identité visuelle','Build a system you can repeat.':'Créez une identité cohérente et réutilisable.',
      'Choose a palette and consistent logo direction. BrandUp checks basic text contrast as you edit.':'Choisissez une palette et une direction de logo cohérentes. BrandUp vérifie le contraste des couleurs au fil de vos modifications.',
      'Selected palette':'Palette sélectionnée','Apply palette':'Appliquer la palette','Primary colour':'Couleur principale','Secondary colour':'Couleur secondaire','Accent colour':'Couleur d’accent','Canvas colour':'Couleur de fond','Main text colour':'Couleur du texte',
      'Typography direction':'Direction typographique','Logo construction':'Construction du logo','Wordmark + symbol':'Nom stylisé + symbole','Centered symbol':'Symbole centré',
      'Step 04 · Brand voice':'Étape 04 · Ton de marque','Give every message the same personality.':'Donnez une personnalité cohérente à chaque message.',
      'Choose a small set of attributes and practical writing rules for future Agent work.':'Choisissez quelques traits de caractère et des règles rédactionnelles pour les futures tâches de l’Agent.',
      'Brand archetype':'Archétype de marque','Describe the voice':'Décrivez le ton','Prefer to say':'Formulations à privilégier','Avoid saying':'Formulations à éviter','Voice attributes':'Traits de communication',
      'Warm':'Chaleureux','Clear':'Clair','Confident':'Assuré','Expert':'Expert','Energetic':'Dynamique','Premium':'Haut de gamme','Playful':'Ludique','Direct':'Direct',
      'The Everyperson':'Le citoyen ordinaire','The Creator':'Le créateur','The Caregiver':'Le protecteur','The Explorer':'L’explorateur','The Sage':'Le sage','The Hero':'Le héros','The Ruler':'Le dirigeant','The Jester':'Le bouffon','The Lover':'L’amoureux','The Magician':'Le magicien','The Innocent':'L’innocent','The Rebel':'Le rebelle',
      'Step 05 · Applications':'Étape 05 · Applications','Check the identity in context.':'Vérifiez votre identité en situation.',
      'Preview a compact social tile and a simple business-card layout before sharing the kit.':'Prévisualisez une publication sociale et une carte de visite avant de partager votre kit.',
      'SOCIAL POST PREVIEW':'APERÇU DE PUBLICATION','BUSINESS CARD PREVIEW':'APERÇU DE CARTE DE VISITE','Discover more':'En savoir plus','Download SVG logo':'Télécharger le logo SVG','Export brand kit (JSON)':'Exporter le kit de marque (JSON)',
      'Live identity preview':'Aperçu de l’identité','Local preview':'Aperçu local','Your brand promise appears here.':'Votre promesse de marque apparaîtra ici.','Your industry':'Votre secteur','Text on background':'Texte sur le fond','White on primary':'Blanc sur la couleur principale','Pass · AA':'Conforme · AA','Needs adjustment':'À ajuster','Contrast guidance uses WCAG AA normal-text threshold (4.5:1). Check final text sizes and real-world use before publishing.':'Le repère de contraste suit le seuil WCAG AA pour le texte courant (4,5:1). Vérifiez les tailles et les usages réels avant publication.',
      'Your edits stay in this browser until saved.':'Vos modifications restent dans ce navigateur jusqu’à leur enregistrement.','Ask Agent to develop this brand':'Demander à l’Agent de développer cette marque','Save profile':'Enregistrer le profil','This is a guided, offline brand builder. AI-generated research and creative recommendations will be handled by the Agent after backend integration.':'Cet outil de création de marque fonctionne hors ligne. Les études et recommandations générées par IA seront prises en charge par l’Agent après connexion du backend.',
      'Free API':'API gratuite','Free API · quota-limited':'API gratuite · quota limitée','Free daily quota':'Quota quotidien gratuit','No API fee':'Sans frais d’API','No API key or subscription':'Sans clé API ni abonnement','No protocol fee':'Sans frais de protocole','Free open-source software':'Logiciel libre et gratuit','Free local runtime · hardware required':'Exécution locale gratuite · matériel requis','API free · hosting extra':'API gratuite · hébergement en supplément','Usage-based · not fully free':'À l’usage · pas entièrement gratuit','No general API call fee*':'Pas de frais généraux par appel API*','No API usage fee*':'Sans frais d’utilisation de l’API*','No charge within standard tier*':'Sans facturation dans l’offre standard*',
      'No general API call fee*':'Pas de frais généraux par appel API*','Free within standard tier*':'Gratuit dans l’offre standard*','AI':'IA','Monitoring':'Surveillance','Analytics':'Analyse','Automation':'Automatisation','Publishing':'Publication','Data':'Données',
      'Ollama · Local AI':'Ollama · IA locale','changedetection.io':'changedetection.io','Node-RED':'Node-RED','Umami Analytics':'Umami Analytics',
      'Run compatible open models on a machine or server you control.':'Exécutez des modèles compatibles sur votre ordinateur ou votre propre serveur.',
      'Self-hosted Apache-2.0 software. The host, storage, browser workers and network usage are your responsibility.':'Logiciel Apache 2.0 à auto-héberger. Le serveur, le stockage, les navigateurs automatisés et le trafic restent à votre charge.',
      'Node-RED connects BrandUp events to self-hosted workflows and internal tools.':'Node-RED relie les événements BrandUp à vos automatisations et outils internes auto-hébergés.',
      'Measure privacy-focused visits and page events for your own BrandUp deployment.':'Mesurez les visites et événements de votre propre déploiement BrandUp avec une approche respectueuse de la vie privée.'
    });
    Object.assign(translations.ar, {
      'From idea to identity':'من الفكرة إلى الهوية',
      'Brander Studio':'استوديو بناء العلامة التجارية',
      'A guided brand system for positioning, visual identity, voice and practical applications.':'مسار عملي لبناء تموقع العلامة وهويتها البصرية ونبرة تواصلها وتطبيقاتها.',
      'Download SVG':'تنزيل ملف SVG','Save brand profile':'حفظ ملف العلامة التجارية',
      'Foundation':'الأساس','Business basics, audience and core offer.':'بيانات المؤسسة والجمهور والعرض الأساسي.',
      'Strategy':'الاستراتيجية','The positioning and promise customers should remember.':'التموقع في السوق والوعد الذي ينبغي أن يتذكره العملاء.',
      'Visual identity':'الهوية البصرية','Colours, typography and a consistent logo direction.':'الألوان والخطوط والتوجه الموحد للشعار.',
      'Brand voice':'شخصية العلامة ونبرة التواصل','A clear personality for customer communication.':'طابع واضح ومتناسق في التواصل مع العملاء.',
      'Applications':'التطبيقات','Preview how the identity works in real placements.':'معاينة الهوية على نماذج من الاستخدامات الفعلية.',
      'Step 01 · Foundation':'الخطوة 01 · الأساس','Start with the business, not the logo.':'ابدأ بالمؤسسة ونشاطها، لا بالشعار.',
      'Capture the basics BrandUp needs to keep the identity relevant to the market and customers.':'أدخل البيانات الأساسية حتى ترتبط هوية العلامة بالسوق والعملاء المستهدفين.',
      'Brand or business name':'اسم العلامة التجارية أو المؤسسة','e.g. Atlas Roastery':'مثال: أطلس للقهوة','Primary market':'السوق المستهدف','City, country':'المدينة، البلد','Target audience':'العملاء المستهدفون','Main offer':'العرض الأساسي',
      'Step 02 · Strategy':'الخطوة 02 · الاستراتيجية','Make the difference easy to understand.':'اجعل عنصر التميز واضحاً ومفهوماً.',
      'Write a practical position and promise. Avoid vague claims that every competitor could use.':'حدّد تموقعاً عملياً ووعداً واقعياً. تجنّب العبارات العامة التي يمكن لأي منافس استخدامها.',
      'Market positioning':'التموقع في السوق','Value proposition':'القيمة المقترحة','A short, memorable brand line':'عبارة تعريفية قصيرة يسهل تذكرها','What makes you different?':'ما الذي يميز مؤسستك؟',
      'Strong positioning names a customer, a need and a credible reason to choose you.':'يحدّد التموقع الجيد فئة العملاء وحاجتهم والسبب المقنع لاختيار مؤسستك.',
      'Step 03 · Visual identity':'الخطوة 03 · الهوية البصرية','Build a system you can repeat.':'أنشئ نظاماً بصرياً متناسقاً يسهل اعتماده.',
      'Choose a palette and consistent logo direction. BrandUp checks basic text contrast as you edit.':'اختر لوحة ألوان وتوجهاً واضحاً للشعار. يتحقق BrandUp من التباين الأساسي للنص أثناء التعديل.',
      'Selected palette':'لوحة الألوان المختارة','Apply palette':'اعتماد لوحة الألوان','Primary colour':'اللون الأساسي','Secondary colour':'اللون الثانوي','Accent colour':'لون التمييز','Canvas colour':'لون الخلفية','Main text colour':'لون النص الرئيسي',
      'Typography direction':'اختيار الخطوط','Logo construction':'بنية الشعار','Wordmark + symbol':'اسم العلامة مع رمز','Centered symbol':'رمز في الوسط',
      'Step 04 · Brand voice':'الخطوة 04 · نبرة التواصل','Give every message the same personality.':'حافظ على شخصية موحدة في جميع الرسائل.',
      'Choose a small set of attributes and practical writing rules for future Agent work.':'اختر مجموعة محددة من السمات وقواعد تحريرية يستند إليها الوكيل لاحقاً.',
      'Brand archetype':'النموذج الشخصي للعلامة','Describe the voice':'صف نبرة التواصل','Prefer to say':'عبارات يُفضّل استخدامها','Avoid saying':'عبارات ينبغي تجنبها','Voice attributes':'سمات نبرة التواصل',
      'Warm':'ودود','Clear':'واضح','Confident':'واثق','Expert':'خبير','Energetic':'حيوي','Premium':'راقٍ','Playful':'مرح','Direct':'مباشر',
      'The Everyperson':'الشخص العادي','The Creator':'المبدع','The Caregiver':'المهتم بالآخرين','The Explorer':'المستكشف','The Sage':'الحكيم','The Hero':'البطل','The Ruler':'القائد','The Jester':'المرح','The Lover':'العاشق','The Magician':'الساحر','The Innocent':'البريء','The Rebel':'المتمرد',
      'Step 05 · Applications':'الخطوة 05 · التطبيقات','Check the identity in context.':'تحقق من ملاءمة الهوية في الاستخدام.',
      'Preview a compact social tile and a simple business-card layout before sharing the kit.':'عاين نموذج منشور على الشبكات الاجتماعية وبطاقة تعريف قبل مشاركة ملف الهوية.',
      'SOCIAL POST PREVIEW':'معاينة منشور اجتماعي','BUSINESS CARD PREVIEW':'معاينة بطاقة تعريف','Discover more':'اكتشف المزيد','Download SVG logo':'تنزيل الشعار بصيغة SVG','Export brand kit (JSON)':'تصدير ملف الهوية بصيغة JSON',
      'Live identity preview':'معاينة الهوية مباشرة','Local preview':'معاينة محلية','Your brand promise appears here.':'سيظهر وعد العلامة التجارية هنا.','Your industry':'مجال نشاطك','Text on background':'النص على الخلفية','White on primary':'الأبيض على اللون الأساسي','Pass · AA':'مطابق · AA','Needs adjustment':'يتطلب تعديلاً','Contrast guidance uses WCAG AA normal-text threshold (4.5:1). Check final text sizes and real-world use before publishing.':'يعتمد فحص التباين معيار WCAG AA للنص العادي (4.5:1). تحقّق من أحجام النصوص ومن ظهورها في الاستخدام الفعلي قبل النشر.',
      'Your edits stay in this browser until saved.':'تبقى تعديلاتك في هذا المتصفح إلى أن تحفظها.','Ask Agent to develop this brand':'اطلب من الوكيل تطوير هذه العلامة','Save profile':'حفظ الملف','This is a guided, offline brand builder. AI-generated research and creative recommendations will be handled by the Agent after backend integration.':'هذه أداة إرشادية لبناء العلامة وتعمل محلياً. سيتولى الوكيل إعداد الدراسات والتوصيات الإبداعية بعد ربط الخادم.',
      'Free API':'واجهة مجانية','Free API · quota-limited':'واجهة مجانية · ضمن حصص استخدام','Free daily quota':'حصة يومية مجانية','No API fee':'دون رسوم API','No API key or subscription':'لا تحتاج إلى مفتاح API أو اشتراك','No protocol fee':'دون رسوم للبروتوكول','Free open-source software':'برنامج حر ومفتوح المصدر','Free local runtime · hardware required':'تشغيل محلي مجاني · يتطلب عتاداً مناسباً','API free · hosting extra':'الواجهة مجانية · الاستضافة منفصلة','Usage-based · not fully free':'مدفوع حسب الاستخدام · ليس مجانياً بالكامل','No general API call fee*':'لا توجد رسوم عامة على كل طلب API*','No API usage fee*':'دون رسوم لاستخدام API*','No charge within standard tier*':'دون رسوم ضمن الفئة القياسية*','Free within standard tier*':'مجاني ضمن الفئة القياسية*',
      'AI':'الذكاء الاصطناعي','Monitoring':'المراقبة','Analytics':'التحليلات','Automation':'الأتمتة','Publishing':'النشر','Data':'البيانات',
      'Ollama · Local AI':'Ollama · ذكاء اصطناعي محلي','changedetection.io':'changedetection.io','Node-RED':'Node-RED','Umami Analytics':'Umami Analytics',
      'Run compatible open models on a machine or server you control.':'شغّل نماذج مفتوحة متوافقة على جهازك أو على خادم تتحكم فيه.',
      'Self-hosted Apache-2.0 software. The host, storage, browser workers and network usage are your responsibility.':'برنامج بترخيص Apache 2.0 يمكن استضافته ذاتياً. تبقى مسؤولية الخادم والتخزين ومهام المتصفح واستهلاك الشبكة عليك.',
      'Measure privacy-focused visits and page events for your own BrandUp deployment.':'قِس زيارات موقع BrandUp وأحداث صفحاته مع مراعاة خصوصية الزوار.'
    });

    Object.assign(translations.fr, {
      'Brand snapshot':'Aperçu de marque','Audience':'Clientèle','Market':'Marché','Archetype':'Archétype',
      'Download brand guide':'Télécharger le guide de marque','Brand guide':'Guide de marque',
      'Brand guide downloaded':'Guide de marque téléchargé','Brand kit JSON downloaded':'Kit de marque JSON téléchargé',
      'Brand logo SVG downloaded':'Logo de marque SVG téléchargé','Not defined yet':'Non renseigné'
    });
    Object.assign(translations.ar, {
      'Brand snapshot':'ملخص العلامة التجارية','Audience':'الجمهور المستهدف','Market':'السوق','Archetype':'النمط الشخصي للعلامة',
      'Download brand guide':'تنزيل دليل العلامة التجارية','Brand guide':'دليل العلامة التجارية',
      'Brand guide downloaded':'تم تنزيل دليل العلامة التجارية','Brand kit JSON downloaded':'تم تنزيل ملف بيانات العلامة بصيغة JSON',
      'Brand logo SVG downloaded':'تم تنزيل شعار العلامة بصيغة SVG','Not defined yet':'لم يُحدّد بعد'
    });

    Object.assign(translations.fr, {
      'Bluesky':'Bluesky','Open Food Facts':'Open Food Facts',
      'Monitor public posts and profile activity from competitors and industry accounts on Bluesky.':'Suivez les publications publiques et l’activité des profils de concurrents et d’acteurs de votre secteur sur Bluesky.',
      'Research packaged-food products, ingredients, nutrition labels and community-contributed price observations.':'Consultez les produits alimentaires emballés, leurs ingrédients, leurs informations nutritionnelles et les relevés de prix publiés par la communauté.',
      'Public API · no API fee':'API publique · sans frais d’utilisation',
      'Public API endpoints are available for public-read use with generous rate limits. Limits can change; authenticated publishing and account actions require credentials and must respect account-level limits.':'Les points d’accès publics permettent la lecture des données avec des limites d’utilisation généreuses. Ces limites peuvent évoluer ; la publication et les actions liées à un compte nécessitent une authentification et le respect des plafonds du compte.',
      'Use public.api.bsky.app for public reads, honour rate-limit headers and back off on HTTP 429. Keep account credentials server-side for any authenticated actions.':'Utilisez public.api.bsky.app pour lire les données publiques, respectez les en-têtes de limitation et ralentissez les requêtes après une réponse HTTP 429. Conservez les identifiants côté serveur pour toute action authentifiée.',
      'Free open API · rate-limited':'API ouverte gratuite · limitée en débit',
      'Open Food Facts states that its APIs and services are free to use. Public read limits include 15 product requests/minute/IP and 10 search requests/minute/IP. The database is ODbL; product images have a separate CC BY-SA license.':'Open Food Facts indique que ses API et services sont gratuits. Les limites de lecture publiques comprennent 15 requêtes produit par minute et par adresse IP, et 10 recherches par minute et par adresse IP. La base est sous licence ODbL ; les images produits relèvent d’une licence CC BY-SA distincte.',
      'Use API v3, identify BrandUp with a custom User-Agent, cache product lookups and retain database/image attributions. Community-submitted data may be incomplete or inaccurate.':'Utilisez l’API v3, identifiez BrandUp avec un User-Agent dédié, mettez les recherches en cache et conservez les attributions de la base et des images. Les données fournies par la communauté peuvent être incomplètes ou inexactes.',
      'Google states that Sheets API use is available at no additional cost, and quota exhaustion does not create an API charge. Published per-minute quotas still apply; Workspace storage or a paid Workspace plan is separate.':'Google indique que l’API Sheets est disponible sans frais supplémentaires et que le dépassement des quotas ne génère pas de facturation API. Les quotas par minute restent applicables ; le stockage Workspace et les abonnements payants sont distincts.'
    });
    Object.assign(translations.ar, {
      'Bluesky':'Bluesky','Open Food Facts':'Open Food Facts',
      'Monitor public posts and profile activity from competitors and industry accounts on Bluesky.':'تابع المنشورات العامة ونشاط الحسابات التابعة للمنافسين والجهات الفاعلة في القطاع على منصة Bluesky.',
      'Research packaged-food products, ingredients, nutrition labels and community-contributed price observations.':'اطّلع على المنتجات الغذائية المعبأة ومكوناتها وبياناتها الغذائية وملاحظات الأسعار التي يساهم بها المستخدمون.',
      'Public API · no API fee':'واجهة عامة دون رسوم استخدام',
      'Public API endpoints are available for public-read use with generous rate limits. Limits can change; authenticated publishing and account actions require credentials and must respect account-level limits.':'تتيح الواجهة العامة قراءة البيانات ضمن حدود استخدام مناسبة. وقد تتغير هذه الحدود؛ أما النشر والإجراءات المرتبطة بالحساب فتتطلب المصادقة والالتزام بحدود الحساب.',
      'Use public.api.bsky.app for public reads, honour rate-limit headers and back off on HTTP 429. Keep account credentials server-side for any authenticated actions.':'استخدم public.api.bsky.app لقراءة البيانات العامة، والتزم بترويسات حدود الطلبات وخفّض معدل الإرسال عند ظهور HTTP 429. تُحفظ بيانات اعتماد الحساب على الخادم عند تنفيذ الإجراءات التي تتطلب المصادقة.',
      'Free open API · rate-limited':'واجهة مفتوحة مجانية · محدودة الطلبات',
      'Open Food Facts states that its APIs and services are free to use. Public read limits include 15 product requests/minute/IP and 10 search requests/minute/IP. The database is ODbL; product images have a separate CC BY-SA license.':'توضح Open Food Facts أن واجهاتها وخدماتها مجانية. تشمل حدود القراءة العامة 15 طلباً لبيانات المنتجات في الدقيقة لكل عنوان IP، و10 طلبات بحث في الدقيقة لكل عنوان IP. تخضع قاعدة البيانات لترخيص ODbL، بينما تخضع صور المنتجات لترخيص CC BY-SA منفصل.',
      'Use API v3, identify BrandUp with a custom User-Agent, cache product lookups and retain database/image attributions. Community-submitted data may be incomplete or inaccurate.':'استخدم الإصدار الثالث من الواجهة API v3، وعرّف BrandUp من خلال User-Agent مخصص، واحفظ نتائج البحث مؤقتاً مع إبقاء نسب البيانات والصور إلى مصادرها. قد تكون البيانات التي يضيفها المستخدمون غير مكتملة أو غير دقيقة.',
      'Google states that Sheets API use is available at no additional cost, and quota exhaustion does not create an API charge. Published per-minute quotas still apply; Workspace storage or a paid Workspace plan is separate.':'توضح Google أن استخدام واجهة Sheets لا يترتب عليه رسم إضافي، وأن تجاوز الحصة لا ينتج عنه رسم على الواجهة. تبقى حدود الطلبات المنشورة لكل دقيقة سارية، كما أن مساحة تخزين Workspace أو الاشتراك المدفوع أمر منفصل.'
    });

    Object.assign(translations.fr, {
      'Google Sheets':'Google Sheets','OpenStreetMap Data':'Données OpenStreetMap','Maps':'Cartographie',
      'Organize market research, price benchmarks, campaign calendars and approved reporting tables.':'Organisez les études de marché, les références de prix, les calendriers de campagne et les tableaux de suivi validés.',
      'Discover mapped points of interest and geocode user-requested locations for the Competitor Radar.':'Repérez les lieux cartographiés et géocodez les emplacements demandés pour le radar concurrentiel.',
      'Open data · public services limited':'Données ouvertes · services publics limités',
      'OpenStreetMap data is open under ODbL with attribution/share-alike obligations. Public Nominatim is limited to 1 request per second; shared Overpass and tile services are best-effort, rate-limited and not an unlimited hosted map service.':'Les données OpenStreetMap sont ouvertes sous licence ODbL, avec attribution et partage à l’identique. Nominatim public est limité à une requête par seconde ; Overpass et les tuiles partagées sont soumis à des limites et ne constituent pas un service cartographique hébergé illimité.',
      'Route geocoding and Overpass searches through a switchable backend adapter, cache responses, identify the application, retain attribution, and use a permitted tile source or self-host tiles for production.':'Faites passer le géocodage et les recherches Overpass par un adaptateur backend interchangeable, mettez les réponses en cache, identifiez l’application, conservez les attributions et choisissez une source de tuiles autorisée ou auto-hébergez-les en production.'
    });
    Object.assign(translations.ar, {
      'Google Sheets':'جداول بيانات Google','OpenStreetMap Data':'بيانات OpenStreetMap','Maps':'الخرائط',
      'Organize market research, price benchmarks, campaign calendars and approved reporting tables.':'نظّم دراسات السوق ومقارنات الأسعار وجداول الحملات وتقارير المتابعة المعتمدة.',
      'Discover mapped points of interest and geocode user-requested locations for the Competitor Radar.':'اكتشف المواقع المسجلة على الخرائط وحدّد إحداثيات المواقع التي يطلبها المستخدم في رادار المنافسين.',
      'Open data · public services limited':'بيانات مفتوحة · الخدمات العامة محدودة',
      'OpenStreetMap data is open under ODbL with attribution/share-alike obligations. Public Nominatim is limited to 1 request per second; shared Overpass and tile services are best-effort, rate-limited and not an unlimited hosted map service.':'بيانات OpenStreetMap متاحة وفق رخصة ODbL، مع الالتزام بذكر المصدر ومشاركة الأعمال المشتقة بالشروط نفسها. خدمة Nominatim العامة محدودة بطلب واحد في الثانية، كما تخضع خدمات Overpass والخرائط المشتركة لقيود الاستخدام ولا توفر استضافة خرائط غير محدودة.',
      'Route geocoding and Overpass searches through a switchable backend adapter, cache responses, identify the application, retain attribution, and use a permitted tile source or self-host tiles for production.':'مرّر طلبات تحديد المواقع والبحث عبر Overpass من خلال موائم خلفي قابل للتبديل، وخزّن النتائج مؤقتاً، وعرّف بالتطبيق، واحتفظ بنسبة البيانات إلى مصدرها، واستخدم مصدر خرائط مسموحاً أو استضف الخرائط بنفسك عند الإطلاق.'
    });

    Object.assign(translations.fr, {
      'BRAND DEVELOPMENT':'CRÉATION DE MARQUE',
      'Step 1 of 5':'Étape 1 sur 5','Step 2 of 5':'Étape 2 sur 5','Step 3 of 5':'Étape 3 sur 5','Step 4 of 5':'Étape 4 sur 5','Step 5 of 5':'Étape 5 sur 5',
      'Media':'Médias',
      'World Bank Open Data':'Données ouvertes de la Banque mondiale',
      'GDELT News Monitor':'Veille médiatique GDELT',
      'Wikimedia Commons':'Wikimedia Commons',
      'Bring country-level economic indicators and long-run development series into market feasibility reports.':'Intégrez des indicateurs économiques nationaux et des séries historiques aux études de faisabilité.',
      'Free public data API':'API gratuite de données publiques',
      'World Bank datasets are available free of charge and the Data API supports programmatic access. Coverage and update dates vary by indicator; review each dataset record and any third-party data terms.':'Les jeux de données de la Banque mondiale sont accessibles gratuitement par API. La couverture et les dates de mise à jour varient selon les indicateurs ; vérifiez les conditions propres à chaque jeu de données et les éventuelles licences tierces.',
      'No paid subscription is required. Request bounded country and indicator ranges from the backend, cache observations, retain year/source metadata and do not present national indicators as local market demand.':'Aucun abonnement payant n’est requis. Limitez les requêtes aux pays et indicateurs utiles, mettez les résultats en cache et conservez l’année et la source. Ne présentez pas un indicateur national comme une mesure de la demande locale.',
      'Track public news coverage, recurring topics and media attention around industries and competitors.':'Suivez la couverture médiatique publique, les sujets récurrents et l’attention portée aux secteurs et aux concurrents.',
      'Free public data · experimental':'Données publiques gratuites · expérimental',
      'GDELT describes its data as free and open. Its public DOC endpoint can be queried without a paid API subscription, but the service is rate-limited and is not an enterprise SLA. Treat the connector as experimental and back off on throttling.':'GDELT présente ses données comme gratuites et ouvertes. Son point d’accès DOC public ne nécessite pas d’abonnement payant, mais son utilisation reste limitée et sans garantie de service professionnelle. Considérez cette intégration comme expérimentale et ralentissez les requêtes en cas de limitation.',
      'Run through a backend worker with conservative request pacing and caching. Store article metadata and original links, and label mentions as media signals rather than verified sales, demand or competitor facts.':'Exécutez les collectes dans un service backend avec un rythme prudent et une mise en cache. Conservez les métadonnées et les liens d’origine ; traitez les mentions comme des signaux médiatiques, et non comme des preuves de ventes, de demande ou de faits concurrentiels.',
      'Discover reusable photographs and illustrations for brand moodboards and campaign concepts.':'Trouvez des photos et illustrations réutilisables pour les planches d’inspiration et les concepts de campagne.',
      'Free media API · file licenses vary':'API média gratuite · licences variables selon le fichier',
      'The public MediaWiki API is available for media discovery. Reuse rights are determined file by file: check the license and attribution requirements, and exclude non-commercial licenses from commercial brand work.':'L’API publique MediaWiki permet de rechercher des médias. Les droits de réutilisation sont définis pour chaque fichier : vérifiez la licence et les obligations d’attribution, et excluez les licences non commerciales des projets de marque commerciaux.',
      'Fetch media metadata through the backend. Save the source page, creator, license name and license URL with every selected asset. Require a license check before export; this is not an unrestricted stock-photo library.':'Récupérez les métadonnées via le backend. Enregistrez pour chaque média la page source, l’auteur, le nom et l’URL de la licence. Vérifiez les droits avant tout export : il ne s’agit pas d’une banque d’images libre de toute restriction.'
    });
    Object.assign(translations.ar, {
      'BRAND DEVELOPMENT':'بناء العلامة التجارية',
      'Step 1 of 5':'الخطوة 1 من 5','Step 2 of 5':'الخطوة 2 من 5','Step 3 of 5':'الخطوة 3 من 5','Step 4 of 5':'الخطوة 4 من 5','Step 5 of 5':'الخطوة 5 من 5',
      'Media':'الوسائط',
      'World Bank Open Data':'بيانات البنك الدولي المفتوحة',
      'GDELT News Monitor':'رصد الأخبار عبر GDELT',
      'Wikimedia Commons':'ويكيميديا كومنز',
      'Bring country-level economic indicators and long-run development series into market feasibility reports.':'أدرج المؤشرات الاقتصادية الوطنية والبيانات التاريخية ضمن دراسات جدوى المشروع.',
      'Free public data API':'واجهة مجانية للبيانات العامة',
      'World Bank datasets are available free of charge and the Data API supports programmatic access. Coverage and update dates vary by indicator; review each dataset record and any third-party data terms.':'تتوفر بيانات البنك الدولي مجاناً عبر الواجهة البرمجية. يختلف نطاق التغطية وتاريخ التحديث بحسب المؤشر؛ لذلك يجب مراجعة سجل كل مجموعة بيانات وأي شروط خاصة بمصادر خارجية.',
      'No paid subscription is required. Request bounded country and indicator ranges from the backend, cache observations, retain year/source metadata and do not present national indicators as local market demand.':'لا يتطلب الاستخدام اشتراكاً مدفوعاً. حدّد البلدان والمؤشرات المطلوبة في طلبات الخادم، واحفظ النتائج مؤقتاً مع تسجيل السنة والمصدر. لا تعتبر المؤشرات الوطنية قياساً مباشراً للطلب في السوق المحلي.',
      'Track public news coverage, recurring topics and media attention around industries and competitors.':'تابع التغطية الإخبارية العامة والموضوعات المتكررة ومدى الاهتمام الإعلامي بالقطاعات والمنافسين.',
      'Free public data · experimental':'بيانات عامة مجانية · خدمة تجريبية',
      'GDELT describes its data as free and open. Its public DOC endpoint can be queried without a paid API subscription, but the service is rate-limited and is not an enterprise SLA. Treat the connector as experimental and back off on throttling.':'يصف مشروع GDELT بياناته بأنها مفتوحة ومجانية. ويمكن استخدام نقطة الوصول العامة DOC دون اشتراك مدفوع، لكن الخدمة تخضع لحدود الاستخدام ولا تقدم ضمان مستوى خدمة تجارياً. تعامل معها كخدمة تجريبية وخفّض وتيرة الطلبات عند ظهور قيود.',
      'Run through a backend worker with conservative request pacing and caching. Store article metadata and original links, and label mentions as media signals rather than verified sales, demand or competitor facts.':'نفّذ جمع البيانات عبر مهمة في الخادم مع تنظيم وتيرة الطلبات وحفظ النتائج مؤقتاً. احتفظ ببيانات المقالات وروابطها الأصلية، وصنّف الإشارات بوصفها مؤشرات إعلامية لا أدلة مؤكدة على المبيعات أو الطلب أو أنشطة المنافسين.',
      'Discover reusable photographs and illustrations for brand moodboards and campaign concepts.':'اكتشف الصور والرسوم التوضيحية التي تسمح تراخيصها بإعادة الاستخدام في لوحات الإلهام وأفكار الحملات.',
      'Free media API · file licenses vary':'واجهة وسائط مجانية · تختلف التراخيص حسب الملف',
      'The public MediaWiki API is available for media discovery. Reuse rights are determined file by file: check the license and attribution requirements, and exclude non-commercial licenses from commercial brand work.':'تتيح واجهة MediaWiki العامة البحث عن الوسائط. وتُحدّد حقوق الاستخدام لكل ملف على حدة؛ لذا تحقّق من الترخيص وشروط نسب العمل إلى صاحبه، واستبعد التراخيص التي تمنع الاستخدام التجاري من مشاريع العلامات التجارية.',
      'Fetch media metadata through the backend. Save the source page, creator, license name and license URL with every selected asset. Require a license check before export; this is not an unrestricted stock-photo library.':'اجلب بيانات الوسائط عبر الخادم، واحفظ مع كل ملف رابط المصدر واسم صاحبه واسم الترخيص ورابطه. تحقّق من الترخيص قبل التصدير؛ فهذه الخدمة ليست مكتبة صور خالية من القيود.'
    });

    function translateText(value, language = state.language) {
      if (!value || language === 'en') return value;
      const dictionary = translations[language] || {};
      if (Object.prototype.hasOwnProperty.call(dictionary, value)) return dictionary[value];
      if (language === 'fr') {
        let match = value.match(/^(\d+)\s+min ago$/); if(match) return `il y a ${match[1]} min`;
        match = value.match(/^(\d+)\s+hour ago$/); if(match) return `il y a ${match[1]} h`;
        if(value==='Yesterday') return 'Hier'; if(value==='Just now') return 'À l’instant'; if(value==='Now') return 'Maintenant';
        match = value.match(/^Today\s*·\s*(.+)$/); if(match) return `Aujourd’hui · ${match[1]}`;
        match = value.match(/^Centre district\s*·\s*(\d+\s*km)\s+radius$/);
        if (match) return `Quartier Centre · ${match[1]} de rayon`;
        match = value.match(/^(\d+)\s+signals$/);
        if (match) return `${match[1]} signaux`;
        match = value.match(/^Instagram DM · classified (.+) ago$/);
        if (match) return `DM Instagram · classé il y a ${match[1]}`;
      }
      if (language === 'ar') {
        let match = value.match(/^(\d+)\s+min ago$/);
        if(match) { const n=Number(match[1]); return n===1?'قبل دقيقة واحدة':n===2?'قبل دقيقتين':n>=3&&n<=10?`قبل ${n} دقائق`:`قبل ${n} دقيقة`; }
        match = value.match(/^(\d+)\s+hour ago$/);
        if(match) { const n=Number(match[1]); return n===1?'قبل ساعة واحدة':n===2?'قبل ساعتين':n>=3&&n<=10?`قبل ${n} ساعات`:`قبل ${n} ساعة`; }
        if(value==='Yesterday') return 'أمس'; if(value==='Just now') return 'الآن'; if(value==='Now') return 'الآن';
        match = value.match(/^Today\s*·\s*(.+)$/); if(match) return `اليوم · ${match[1]}`;
        match = value.match(/^Centre district\s*·\s*(\d+\s*km)\s+radius$/);
        if (match) return `وسط المدينة · نطاق ${match[1].replace(/\s*km/i, ' كم')}`;
        match = value.match(/^(\d+)\s+signals$/);
        if (match) return `${match[1]} مؤشرات`;
        match = value.match(/^Instagram DM · classified (.+) ago$/);
        if (match) return `رسالة إنستغرام · صُنّفت قبل ${match[1]}`;
        match = value.match(/^(\d+)\s+of\s+(\d+)\s+complete$/);
        if (match) return `${match[1]} من أصل ${match[2]} خطوات مكتملة`;
        match = value.match(/^(\d+)\s+active$/);
        if (match) return Number(match[1]) === 1 ? 'جلسة نشطة واحدة' : `${match[1]} جلسات نشطة`;
        match = value.match(/^(\d+)\s+people$/);
        if (match) return Number(match[1]) === 1 ? 'عضو واحد' : Number(match[1]) === 2 ? 'عضوان' : `${match[1]} أعضاء`;
        match = value.match(/^([\d,]+(?:\.\d+)?)\s*(?:DZD|DA)$/i);
        if (match) return `${match[1]} د.ج`;
        if (/^DZD$/i.test(value) || /^DA$/i.test(value)) return 'د.ج';
        match = value.match(/^(\d+)\s+km$/);
        if (match) return `${match[1]} كم`;
        match = value.match(/^(\d+)\s+left$/);
        if (match) return `المتبقي ${match[1]}`;
        match = value.match(/^(\d+)\s+tasks queued or in progress$/);
        if (match) return `${match[1]} مهمة قيد الانتظار أو التنفيذ`;
      }
      // Keep dynamic values (names, figures and user text) intact while translating known UI prefixes.
      for (const [source, target] of Object.entries(dictionary).sort((a,b) => b[0].length - a[0].length)) {
        if (source.length >= 8 && value.startsWith(source)) return target + value.slice(source.length);
      }
      return value;
    }
    function applyLanguage() {
      const language = state.language || 'en';
      const root = document.documentElement;
      root.lang = language;
      root.dir = language === 'ar' ? 'rtl' : 'ltr';
      document.body.classList.toggle('lang-ar', language === 'ar');
      document.title = language === 'fr' ? 'BrandUp — Centre de commande' : language === 'ar' ? 'BrandUp — مركز التحكم' : 'BrandUp — Command Center';

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement && node.parentElement.closest('script, style')) continue;
        if (node.__brandUpOriginal === undefined) node.__brandUpOriginal = node.nodeValue;
        const original = node.__brandUpOriginal;
        const match = original.match(/^(\s*)([\s\S]*?)(\s*)$/);
        if (!match) continue;
        const trimmed = match[2].replace(/\s+/g, ' ').trim();
        node.nodeValue = match[1] + translateText(trimmed, language) + match[3];
      }
      document.querySelectorAll('[placeholder], [aria-label], [title]').forEach(el => {
        ['placeholder','aria-label','title'].forEach(attr => {
          if (!el.hasAttribute(attr)) return;
          const store = 'brandUpOriginal' + attr.replace(/(^|-)([a-z])/g, (_,a,c) => c.toUpperCase());
          if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(attr);
          el.setAttribute(attr, translateText(el.dataset[store], language));
        });
      });
      const toast = document.getElementById('toast');
      if (toast && toast.dataset.originalMessage) toast.textContent = translateText(toast.dataset.originalMessage, language);
      const selector = document.getElementById('languageSelect');
      if (selector) selector.value = language;
      applyTheme();
    }
    function effectiveThemeForMode() {
      const themeId = state.theme || 'light';
      const family = themeId.startsWith('ocean-') ? 'ocean' : (themeId === 'grove-light' || themeId === 'forest-dark' ? 'grove' : 'brand');
      if (family === 'ocean') return state.appearanceMode === 'dark' ? 'ocean-dark' : 'ocean-light';
      if (family === 'grove') return state.appearanceMode === 'dark' ? 'forest-dark' : 'grove-light';
      return state.appearanceMode === 'dark' ? 'brand-dark' : 'light';
    }
    function applyTheme() {
      const isDark = state.appearanceMode === 'dark';
      const effectiveTheme = effectiveThemeForMode();
      document.documentElement.dataset.theme = effectiveTheme;
      document.documentElement.dataset.appearance = state.appearanceMode;
      const png = isDark ? 'favicon-inverted.png' : 'favicon.png';
      const ico = isDark ? 'favicon-inverted.ico' : 'favicon.ico';
      const pngLink = document.getElementById('brandup-favicon-png');
      const icoLink = document.getElementById('brandup-favicon-ico');
      const appleLink = document.getElementById('brandup-apple-icon');
      if (pngLink) pngLink.href = png;
      if (icoLink) icoLink.href = ico;
      if (appleLink) appleLink.href = png;
      const mark = document.querySelector('.sidebar .brand-symbol');
      if (mark) mark.src = isDark ? 'public/brandup-mark-inverted.png' : 'public/brandup-mark-original.png';
      const toggle = document.getElementById('appearanceToggle');
      if (toggle) {
        const labels = {
          en: isDark ? 'Switch to light mode' : 'Switch to dark mode',
          fr: isDark ? 'Passer en mode clair' : 'Passer en mode sombre',
          ar: isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'
        };
        toggle.innerHTML = icon(isDark ? 'sun' : 'moon', 16);
        toggle.setAttribute('aria-label', labels[state.language] || labels.en);
        toggle.title = labels[state.language] || labels.en;
        toggle.setAttribute('aria-pressed', String(isDark));
      }
    }


    const competitors = [
      { name:'Café Atlas', initials:'CA', type:'Coffee & brunch', signal:'New promotion', detail:'20% off weekday brunch', delta:'+8%', status:'High activity', color:'red' },
      { name:'Le Jardin', initials:'LJ', type:'Bakery & coffee', signal:'Profile change', detail:'Added 6 new photos', delta:'+4%', status:'Watching', color:'blue' },
      { name:'Kawa Studio', initials:'KS', type:'Specialty coffee', signal:'New review pattern', detail:'Praise for fast service', delta:'+2%', status:'Watching', color:'green' },
      { name:'Moka House', initials:'MH', type:'Coffee shop', signal:'Quiet week', detail:'No new activity detected', delta:'-3%', status:'Low activity', color:'blue' }
    ];
    function renderSidebar() {
      const sidebar = document.getElementById('sidebar');
      if (!sidebar.dataset.initialized) {
        const grouped = nav.filter(item => item.id !== 'settings').reduce((acc, item) => ((acc[item.group] ||= []).push(item), acc), {});
        sidebar.innerHTML = `
          <div class="brand-lockup"><img class="brand-symbol" src="public/brandup-mark-original.png" alt="" aria-hidden="true"/><img class="brand-logo" src="public/brandup-wordmark.png" alt="BrandUp"/><button class="sidebar-close icon-button" id="sidebarClose" aria-label="Close navigation" title="Close navigation">${icon('close',16)}</button></div>
          <div class="sidebar-nav-scroll">${Object.entries(grouped).map(([group, items]) => `<div class="nav-group"><p class="section-kicker">${group}</p>${items.map(item => `<button type="button" class="nav-item" data-nav="${item.id}">${icon(item.icon,17)}<span class="nav-label">${item.label}</span></button>`).join('')}</div>`).join('')}</div>
          <button type="button" class="nav-item sidebar-settings" data-nav="settings">${icon('settings',17)}<span class="nav-label">Settings</span></button>
${desktopOffline?'<div class="plan-card"><div class="plan-row"><strong>Offline edition</strong><span>Local</span></div><p class="plan-copy">One encrypted workspace on this device. No cloud subscription or shared team is active.</p></div>':'<div class="plan-card"><div class="plan-row"><strong>Pro plan</strong><span>63% used</span></div><p class="plan-copy">14 of 22 monthly intelligence runs remaining.</p><div class="meter"><span style="width:63%"></span></div></div>'}
          <button class="account account-open" type="button" data-nav="business" aria-label="Open account and business settings"><div class="avatar"></div><div><strong></strong><span>Workspace owner</span></div></button>`;
        sidebar.dataset.initialized = 'true';
        sidebar.addEventListener('click', event => {
          const close = event.target.closest('#sidebarClose');
          if (close) { closeSidebar(); return; }
          const target = event.target.closest('[data-nav]');
          if (!target || !sidebar.contains(target)) return;
          state.view = target.dataset.nav;
          closeSidebar();
          render();
        });
      }
      const dark = state.appearanceMode === 'dark';
      const mark = sidebar.querySelector('.brand-symbol');
      if (mark) mark.src = dark ? 'public/brandup-mark-inverted.png' : 'public/brandup-mark-original.png';
      sidebar.querySelectorAll('[data-nav]').forEach(button => {
        const id = button.dataset.nav;
        const active = state.view === id;
        button.classList.toggle('active', active);
        if (active) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
        const count = id === 'notifications' ? unreadNotificationCount() : 0;
        let badge = button.querySelector('[data-nav-badge]');
        // No placeholder badge is kept in the DOM: when there is no unread activity,
        // there is no empty circle, even if a browser/theme overrides [hidden] styles.
        if (count > 0) {
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'nav-badge';
            badge.dataset.navBadge = '';
            badge.setAttribute('aria-label', `${count} unread notifications`);
            button.appendChild(badge);
          }
          badge.textContent = String(count > 99 ? '99+' : count);
          badge.setAttribute('aria-label', `${count} unread notifications`);
        } else if (badge) {
          badge.remove();
        }
      });
      const avatar = sidebar.querySelector('.account .avatar');
      const accountName = sidebar.querySelector('.account strong');
      if (avatar) avatar.textContent = initials(state.accountProfile.name);
      if (accountName) accountName.textContent = state.accountProfile.name;
    }
    function sectionHead(eyebrow, title, copy, action='') { return `<div class="page-header"><div><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${copy}</p></div>${action?`<div class="header-actions">${action}</div>`:''}</div>`; }
    function panel(title, copy, body, extra='') { return `<section class="panel ${extra}"><div class="panel-head"><div><h2>${title}</h2>${copy?`<p>${copy}</p>`:''}</div></div>${body}</section>`; }
    function metric(label, value, sub, iconName, tone='') { return `<div class="metric"><div class="metric-label"><span>${label}</span><span class="metric-icon">${icon(iconName,15)}</span></div><div class="metric-value">${value}</div><div class="metric-sub ${tone}">${sub}</div></div>`; }
    function overviewView() {
      return `<div class="view">
        ${sectionHead(desktopOffline?'Device-local workspace':'Tuesday, 15 December 2026', desktopOffline?'Your offline workspace.':'A clearer view of your market.', desktopOffline?'Local drafts and brand work are available. Market signals and competitor figures below are illustrative sample data, not live research.':'Start with the signal that matters, ask the Agent to do the work, then review the next move.', desktopOffline?`<span class="status-chip">Offline edition</span>`:`<span class="status-chip">Demo workspace</span><button class="primary-button" data-action="run-scan">${icon('refresh',14)} Run scan</button>`)}${desktopOffline?'<div class="integration-note"><span>'+icon('shield',16)+'</span><div><strong>Sample-data notice.</strong> This screen includes demonstration market signals, sample competitor counts and illustrative history. They are not observations collected from your device or external sources.</div></div>':''}
        <div class="metric-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${metric('Opportunity score',desktopOffline?'—':'78 / 100',desktopOffline?'No live market data installed':'↑ 12 points vs last week','trend','up')}${metric('Competitors monitored',desktopOffline?'—':'24',desktopOffline?'No live monitoring offline':'5 high-activity businesses','radar','')}${metric('Review with you',desktopOffline?'0':'3',desktopOffline?'No local approval workflow':'2 recommendations · 1 reply','clock','')}</div>
        <div class="overview-grid">
          <section class="panel agent-panel agent-teaser"><div class="panel-head"><div><h2>Ask the BrandUp Agent</h2><p>${desktopOffline?'Describe a goal. The local Rust planner creates a deterministic brief from your saved business context.':'Describe the outcome. BrandUp plans the research, uses the right tools and brings the decision back to you.'}</p></div><span class="status-chip yellow">Ready</span></div><div class="panel-body"><div class="agent-input">${icon('spark',18)}<input id="agentInput" placeholder="What should I understand or create today?"/><button class="primary-button" data-action="agent-run">Run</button></div><div class="overview-summary"><span class="step-dot">•</span><span><strong>${desktopOffline?'Local planning is ready':'3 recommendations are ready'}</strong><small>${desktopOffline?'Create and save a deterministic brief on this device. No research sources are queried.':'2 sources checked · waiting for your review'}</small></span></div><button class="quiet-button" style="margin-top:15px;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.24);color:#fff" data-nav="agent">Open Agent workspace ${icon('arrow',13)}</button></div></section>
          <div class="overview-right">
            ${desktopOffline?panel('Offline capabilities','What remains available without a connection', `<div class="panel-body"><div class="snapshot-list"><div class="snapshot-row"><div><strong>Rust campaign planner</strong><span>Deterministic briefs from saved local context.</span></div><span class="status-chip">Local</span></div><div class="snapshot-row"><div><strong>Encrypted draft storage</strong><span>Local drafts persist in the SQLCipher database.</span></div><span class="status-chip">Local</span></div><div class="snapshot-row"><div><strong>Brand Studio</strong><span>Build and save brand assets without cloud services.</span></div><span class="status-chip">Local</span></div></div><button class="quiet-button" style="margin-top:10px" data-nav="agent">Open offline planner ${icon('arrow',13)}</button></div>`):panel('Market pulse','The three signals worth acting on first', `<div class="panel-body"><div class="snapshot-list"><div class="snapshot-row"><div><strong>Late-morning demand</strong><span>Strongest intent cluster · 10:00–12:00</span></div><b>82</b></div><div class="snapshot-row"><div><strong>Weekday brunch pricing</strong><span>3 competitors changed offers</span></div><b class="up">+18%</b></div><div class="snapshot-row"><div><strong>New visual hook</strong><span>Café Atlas is leading with a fixed-price board</span></div><b>New</b></div></div><button class="quiet-button" style="margin-top:10px" data-nav="market">Open market research ${icon('arrow',13)}</button></div>`)}
            <section class="map-shell overview-map"><div class="panel-head"><div><h2>Competitor radar</h2><p>${desktopOffline?'Offline map pack required · sample pins only.':'Real map context · sample pins are demo data.'}</p></div><button class="quiet-button" data-nav="radar">Open ${icon('arrow',13)}</button></div><div id="gisMap"></div></section>
          </div>
        </div>
      </div>`;
    }
    const themeOptions = [
      { id:'light', name:'Classic Light', description:'The original white canvas, deep blue rail and bright yellow accents.', rail:'#153b76', railInk:'#ffffff', page:'#f5f7fa', accent:'#f4cc43' },
      { id:'brand-dark', name:'BrandUp Signature', description:'Deep BrandUp blue pages, golden sidebar and crisp white text.', rail:'#f8d848', railInk:'#103370', page:'#103370', accent:'#ffffff' },
      { id:'ocean-light', name:'Ocean Air', description:'Cool coastal blues, pale surfaces and a warm golden accent.', rail:'#1d4b70', railInk:'#ffffff', page:'#f1f7fb', accent:'#e8bd4c' },
      { id:'ocean-dark', name:'Ocean Night', description:'Deep marine-blue pages with a golden sidebar and soft blue panels.', rail:'#f2c65d', railInk:'#173951', page:'#0b2943', accent:'#ffffff' },
      { id:'grove-light', name:'Fresh Grove', description:'Fresh green sidebar, warm white canvas and gentle yellow accents.', rail:'#2d624e', railInk:'#ffffff', page:'#f3f8f4', accent:'#d9b84c' },
      { id:'forest-dark', name:'Forest Canopy', description:'Rich forest-green pages, golden rail and bright readable text.', rail:'#f1d36c', railInk:'#183d32', page:'#123b32', accent:'#ffffff' }
    ];
    function settingsView() {
      const active = state.settingsTab || 'appearance';
      const tabs = [['appearance','Appearance'],['providers','AI providers & API'],['account','Account & security']];
      const tabBar = `<div class="feature-tabs settings-tabs" role="tablist" aria-label="Settings sections">${tabs.map(([id,label])=>`<button type="button" class="feature-tab ${active===id?'active':''}" data-settings-tab="${id}" role="tab" aria-selected="${active===id}">${label}</button>`).join('')}</div>`;
      let body = '';
      if (active === 'providers') body = apiProvidersPanel();
      else if (active === 'account') body = accountPanel();
      else {
        const cards = themeOptions.map(theme => {
          const selected = state.theme === theme.id;
          return `<button type="button" class="theme-choice ${selected?'active':''}" data-theme-choice="${theme.id}" aria-pressed="${selected}" style="--preview-rail:${theme.rail};--preview-rail-ink:${theme.railInk};--preview-page:${theme.page};--preview-accent:${theme.accent}">
            <div class="theme-preview"><div class="preview-rail"><i></i><i></i><i></i><i></i></div><div class="preview-page"><span class="preview-bar"></span><span class="preview-panel"></span><span class="preview-bar" style="width:42%"></span></div></div>
            <div class="theme-choice-copy"><span><strong>${theme.name}</strong><small>${theme.description}</small></span><span class="theme-check">✓</span></div>
          </button>`;
        }).join('');
        const localWorkspacePanel = desktopOffline
          ? `<section class="panel settings-session-panel"><div class="panel-head"><div><h2>Desktop workspace</h2><p>This edition uses a device-local encrypted workspace. It has no account sign-in or cloud session.</p></div><button class="quiet-button" type="button" data-desktop-close>Close BrandUp</button></div></section>`
          : `<section class="panel settings-session-panel"><div class="panel-head"><div><h2>Demo session</h2><p>Signed in with the local demonstration account.</p></div><button class="quiet-button" type="button" data-auth-logout>Sign out</button></div></section>`;
        body = `<section class="panel settings-panel"><div class="panel-head"><div><h2>Appearance</h2><p>Six coordinated palettes. Your selection is saved on this device.</p></div><span class="status-chip">Saved locally</span></div><div class="panel-body"><div class="settings-grid">${cards}</div></div></section>${localWorkspacePanel}`;
      }
      return `<div class="view">${sectionHead('Workspace preferences','Settings','Manage your appearance, AI provider profiles and account access.')}${tabBar}<div class="settings-content">${body}</div></div>`;
    }
    function apiProvidersPanel() {
      if(desktopOffline){return `<section class="panel"><div class="panel-head"><div><h2>Cloud AI providers</h2><p>Unavailable in the Offline edition.</p></div><span class="status-chip">Network required</span></div><div class="panel-body"><p>Gemini, Qwen and DeepSeek require an internet connection and provider credentials. This desktop edition has no cloud-provider client and will not store cloud API keys.</p><p class="form-help">The local deterministic Rust planner works without an AI model. Optional local-model installation and model lifecycle management are not implemented yet.</p></div></section>`;}
      const editing = state.apiProfiles.find(p=>p.id===state.apiEditingId) || null;
      const profiles = Array.isArray(state.apiProfiles) ? state.apiProfiles : [];
      const backend = window.BrandUpAI?.mode === 'backend';
      const rows = profiles.length ? profiles.map(profile=>`<article class="api-profile-row"><div class="api-provider-mark">${escapeHtml((profile.provider||'AI').slice(0,2).toUpperCase())}</div><div class="api-profile-copy"><strong>${escapeHtml(profile.name)}</strong><span>${escapeHtml(profile.provider)} · ${escapeHtml(profile.model)}</span><small>${profile.credentialConfigured?'Credential encrypted on backend':'API key not configured'} · ${profile.enabled===false?'Disabled':'Enabled'}</small></div><div class="api-profile-actions">${profile.isDefault?'<span class="status-chip yellow">Default</span>':`<button class="mini-button" type="button" data-api-default="${escapeHtml(profile.id)}">Make default</button>`}<button class="mini-button" type="button" data-api-test="${escapeHtml(profile.id)}" ${profile.credentialConfigured?'':'disabled'}>Test</button><button class="mini-button" type="button" data-api-edit="${escapeHtml(profile.id)}">Edit</button><button class="mini-button danger" type="button" data-api-remove="${escapeHtml(profile.id)}">Remove</button></div></article>`).join('') : `<div class="api-empty"><span class="empty-mark">${icon('plug',18)}</span><strong>No provider profiles yet</strong><p>Add Gemini, Qwen or DeepSeek. Keys are encrypted on the BrandUp backend.</p></div>`;
      const providerValue = editing?.provider || 'gemini';
      return `<div class="api-settings-grid"><section class="panel"><div class="panel-head"><div><h2>Provider profiles</h2><p>${backend?'Connected to your workspace backend.':'Backend session required to manage live providers.'}</p></div><span class="status-chip">${profiles.length} saved</span></div><div class="panel-body"><div class="api-profile-list">${rows}</div></div></section><section class="panel"><div class="panel-head"><div><h2>${editing?'Edit provider profile':'Add provider profile'}</h2><p>Credentials are sent directly to the backend and never stored in browser storage.</p></div></div><div class="panel-body"><form id="apiProviderForm" class="form-grid compact-form"><label class="form-field wide"><span>Profile name</span><input class="form-control" name="name" maxlength="120" required value="${escapeHtml(editing?.name||'')}" placeholder="e.g. Primary AI provider"/></label><label class="form-field wide"><span>Provider</span><select class="form-control" name="provider" ${editing?'disabled':''}><option value="gemini" ${providerValue==='gemini'?'selected':''}>Google Gemini API</option><option value="qwen" ${providerValue==='qwen'?'selected':''}>Alibaba Qwen API</option><option value="deepseek" ${providerValue==='deepseek'?'selected':''}>DeepSeek API</option></select></label><label class="form-field wide"><span>Model identifier</span><input class="form-control" name="model" maxlength="128" required value="${escapeHtml(editing?.model||'')}" placeholder="Enter an exact model ID from the provider docs"/></label><label class="form-field wide"><span>Qwen regional endpoint <small class="field-inline-note">Required for Qwen only</small></span><input class="form-control" name="baseUrl" type="url" inputmode="url" value="${escapeHtml(editing?.baseUrl||'')}" placeholder="${providerValue==='qwen'?'https://dashscope-intl.aliyuncs.com/compatible-mode/v1':'Optional; default official endpoint'}" ${providerValue==='qwen'?'required':''}/></label><label class="form-field wide"><span>API key ${editing?'<small class="field-inline-note">Leave blank to keep the saved key</small>':'<small class="field-inline-note">Stored encrypted server-side</small>'}</span><input class="form-control" name="apiKey" type="password" autocomplete="new-password" value="" placeholder="Paste provider API key" ${editing?'':'required'}/></label><label class="api-default-check"><input type="checkbox" name="isDefault" ${editing?.isDefault?'checked':''}/> Use as default profile</label><div class="api-security-note wide"><span>${icon('shield',15)}</span><p><strong>Credential safety:</strong> BrandUp encrypts your API key on the server. It is never returned to the browser or written to localStorage. Test requests consume provider quota.</p></div><div class="form-actions wide"><span class="form-help">${backend?'Live provider management is enabled.':'Sign in through the backend to enable provider management.'}</span><button class="primary-button" type="submit" ${backend?'':'disabled'}>${editing?'Save changes':'Save profile'}</button>${editing?'<button class="quiet-button" type="button" data-api-cancel>Cancel</button>':''}</div></form></div></section></div><section class="panel api-gateway-note"><div class="panel-head"><div><h2>Provider gateway</h2><p>BrandUp API → encrypted credential vault → provider adapter.</p></div><span class="status-chip yellow">Server-side only</span></div><div class="panel-body"><p class="form-help">Gemini uses the native Google API format. Qwen and DeepSeek use their compatible chat APIs. A failed or unconfigured provider does not disable non-AI BrandUp features.</p></div></section>`;
    }
    function workspaceCard(id, iconName, title, copy) { return `<div class="workspace-card" data-nav="${id}"><div class="card-icon">${icon(iconName,16)}</div><strong>${title}</strong><p>${copy}</p></div>`; }
    function agentView() {
      const tabs = [ ['overview','Overview'], ['runs','Runs & queue'], ['approvals','Approvals'], ['memory','Memory'], ['conversations','Conversations'], ['deliverables','Deliverables'] ];
      const tabBar = `<div class="feature-tabs" role="tablist" aria-label="Agent workspace sections">${tabs.map(([id,label])=>`<button class="feature-tab ${state.agentTab===id?'active':''}" type="button" data-agent-tab="${id}" role="tab" aria-selected="${state.agentTab===id}">${label}${id==='approvals'?`<span class="tab-count">${state.approvals.filter(a=>a.status==='Pending').length}</span>`:''}</button>`).join('')}</div>`;
      let panelContent = '';
      if (state.agentTab === 'overview') panelContent = agentOverviewPanel();
      if (state.agentTab === 'runs') panelContent = agentRunsPanel();
      if (state.agentTab === 'approvals') panelContent = agentApprovalsPanel();
      if (state.agentTab === 'memory') panelContent = agentMemoryPanel();
      if (state.agentTab === 'conversations') panelContent = agentConversationsPanel();
      if (state.agentTab === 'deliverables') panelContent = agentDeliverablesPanel();
      return `<div class="view">${sectionHead(desktopOffline?'Local planning':'Your operating partner',desktopOffline?'Offline campaign planner':'AI Agent',desktopOffline?'Deterministic Rust planning and local drafts. No LLM, market feed or external action is active in this edition.':'Execution history, approvals and reusable context — all in one place.', `<span class="status-chip ${desktopOffline?'':'yellow'}">${desktopOffline?'Rust offline engine':'Demo agent'}</span><button class="glass-button" data-agent-tab="runs">${icon('activity',14)} View history</button>`)}${desktopOffline?'<div class="integration-note"><span>'+icon('shield',16)+'</span><div><strong>Offline scope.</strong> Generated briefs use deterministic rules and supplied business context only. They do not perform research, use an LLM, or send messages. Other seeded dashboard history is illustrative sample content.</div></div>':''}${tabBar}${panelContent}</div>`;
    }
    function agentOverviewPanel() {
      const pending = state.approvals.filter(a=>a.status==='Pending');
      const active = state.agentRuns.filter(r=>['Queued','Running'].includes(r.status));
      return `<div class="agent-page"><section class="panel agent-main"><div class="panel-head"><div><h2>What should BrandUp work on?</h2><p>Give the Agent a goal, not a feature. It will turn the request into clear steps and keep you in control.</p></div><span class="status-chip">Ready</span></div><div class="panel-body"><form class="agent-input" id="agentTaskForm">${icon('spark',19)}<input id="agentInput" name="task" value="${escapeHtml(state.agentDraft||'')}" placeholder="e.g. Compare our brunch offer with nearby competitors and draft a response…" required/><button class="primary-button" type="submit">Run task</button></form><div class="agent-message">${window.BrandUpDesktop?.isAvailable?'Offline engine: creates deterministic campaign briefs locally using only your saved workspace information. Live research, cloud AI, messaging and publishing require connectivity.':'I’m ready to research the market, compare competitors, create a campaign, localize it into Darija, French and English, or prepare a report. I’ll show my steps before anything is sent.'}</div><div class="suggestion-grid">${desktopOffline?'<button class="suggestion" data-agent-prompt="Create a customer-awareness campaign brief and define its measurable objective."><strong>Plan brand awareness</strong><span>A structured local brief and KPIs.</span></button><button class="suggestion" data-agent-prompt="Create a campaign brief to increase qualified sales and bookings."><strong>Plan sales and bookings</strong><span>Objective, offer checks and conversion measures.</span></button><button class="suggestion" data-agent-prompt="Clarify our brand positioning and differentiation."><strong>Clarify positioning</strong><span>Value proposition and evidence prompts.</span></button><button class="suggestion" data-agent-prompt="Create a customer retention campaign brief."><strong>Plan customer retention</strong><span>Repeat visits, opt-in channels and KPIs.</span></button>':'<button class="suggestion" data-agent-prompt="Compare our competitor offers, pricing, positioning and customer objections."><strong>Compare competitor offers</strong><span>Pricing, positioning, objections and response angles.</span></button><button class="suggestion" data-agent-prompt="Find a local market opportunity using demand, segments and pricing."><strong>Find a local opportunity</strong><span>Demand, segments, pricing and a testable next move.</span></button><button class="suggestion" data-agent-prompt="Shape our brand positioning, personas, palette and voice."><strong>Shape the brand</strong><span>Names, positioning, personas, palette and voice.</span></button><button class="suggestion" data-agent-prompt="Create a marketing campaign brief, captions, email and localized variants."><strong>Create a campaign</strong><span>Brief, captions, email and localized variants.</span></button>'}</div><div class="agent-inline-heading"><div><h3>Active task queue</h3><p>${active.length} tasks queued or in progress</p></div><button class="quiet-button" data-agent-tab="runs">Open queue ${icon('arrow',12)}</button></div><div class="run-list">${active.length?active.slice(0,3).map(renderRunRow).join(''):`<div class="empty">No active tasks. Create a task above to see it here.</div>`}</div></div></section><div class="agent-side"><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Approval workflow unavailable':'Review queue'}</h2><p>${desktopOffline?'The Offline edition creates local drafts only. No external approval actions are enabled.':'Nothing is sent without your approval.'}</p></div><span class="status-chip yellow">${pending.length} pending</span></div><div class="panel-body">${pending.length?pending.slice(0,2).map(renderApprovalRow).join(''):`<div class="empty">No pending approvals.</div>`}<button class="quiet-button" style="margin-top:12px" data-agent-tab="approvals">Open approvals ${icon('arrow',12)}</button></div></section><section class="panel"><div class="panel-head"><div><h2>Agent memory</h2><p>Reusable business context and preferences.</p></div><button class="quiet-button" data-agent-tab="memory">Manage</button></div><div class="panel-body"><div class="snapshot-list">${state.memories.slice(0,3).map(m=>`<div class="snapshot-row"><div><strong>${escapeHtml(m.text)}</strong><span>${escapeHtml(m.source)}</span></div></div>`).join('')}</div></div></section><section class="panel"><div class="panel-head"><div><h2>Latest activity</h2><p>Tool runs and deliverables remain traceable.</p></div><button class="quiet-button" data-agent-tab="deliverables">Files</button></div><div class="panel-body"><div class="activity-list">${state.agentRuns.slice(0,2).map(r=>`<div class="activity-row"><div class="activity-icon">${icon('activity',14)}</div><div class="activity-copy"><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.summary)}</span></div><div class="activity-time">${escapeHtml(r.when)}</div></div>`).join('')}</div></div></section></div></div>`;
    }
    function renderRunRow(run) {
      const status = ['Completed','Running','Failed','Queued','Cancelled'].includes(run.status) ? run.status : 'Queued';
      const cls = status==='Completed'?'complete':status==='Running'?'running':status==='Failed'?'failed':'queued';
      return `<article class="run-row"><div class="run-status-mark ${cls}">${status==='Completed'?icon('check',13):status==='Running'?icon('play',12):icon('clock',13)}</div><div class="run-row-main"><strong>${escapeHtml(run.title)}</strong><span>${escapeHtml(run.summary)}</span><div class="run-progress"><span style="width:${Math.max(0,Math.min(100,Number(run.progress)||0))}%"></span></div></div><div class="run-row-side"><span class="run-status-text ${cls}">${escapeHtml(status)}</span><button class="quiet-button" type="button" data-run-details="${escapeHtml(run.id)}">Details</button></div></article>`;
    }
    function renderApprovalRow(item) {
      return `<div class="approval-card"><div class="approval-card-copy"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.kind)} · ${escapeHtml(item.requested)}</span></div><div class="approval-card-actions"><button class="mini-button" data-approval-review="${escapeHtml(item.id)}">Review</button><button class="mini-button approve" data-approval-choice="approve" data-approval-id="${escapeHtml(item.id)}" ${desktopOffline?'disabled title="No external approval workflow is available offline"':''}>Approve</button></div></div>`;
    }
    function agentRunsPanel() {
      const active = state.agentRuns.filter(r=>['Queued','Running'].includes(r.status));
      return `<div class="agent-section-grid"><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Saved local briefs':'Task queue'}</h2><p>${desktopOffline?'Completed briefs created by the deterministic Rust planner. No background task queue runs offline.':'Start, advance, cancel or retry demo runs. No external tools are executed.'}</p></div><span class="status-chip">${active.length} active</span></div><div class="panel-body"><div class="run-list">${state.agentRuns.map(renderRunRow).join('')}</div></div></section><section class="panel"><div class="panel-head"><div><h2>Execution timeline</h2><p>Recent state changes across Agent runs.</p></div></div><div class="panel-body"><div class="timeline">${state.agentRuns.slice(0,5).map((r,i)=>`<div class="timeline-item"><span class="timeline-dot ${r.status==='Completed'?'done':r.status==='Running'?'current':''}"></span><div><strong>${escapeHtml(r.title)}</strong><span>${escapeHtml(r.status)} · ${escapeHtml(r.when)}</span></div></div>`).join('')}</div></div></section></div><section class="panel" style="margin-top:14px"><div class="panel-head"><div><h2>${desktopOffline?'Local execution details':'Execution controls'}</h2><p>${desktopOffline?'Inspect the deterministic plan and its saved local result. Execution state is read-only.':'Choose a task above to inspect tool traces and manage its state.'}</p></div></div><div class="panel-body"><div class="tool-log-grid"><div class="tool-log"><span class="tool-log-icon">${icon('search',15)}</span><div><strong>Research tools</strong><span>Competitor watchlist · public-page monitor · market analyzer</span></div></div><div class="tool-log"><span class="tool-log-icon">${icon('file',15)}</span><div><strong>Creation tools</strong><span>Campaign writer · localization · report builder</span></div></div><div class="tool-log"><span class="tool-log-icon">${icon('shield',15)}</span><div><strong>Safety checkpoints</strong><span>Approval required before messages or external publishing</span></div></div></div></div></section>`;
    }
    function agentApprovalsPanel() {
      return `<section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Illustrative approval records':'Approval queue'}</h2><p>${desktopOffline?'No live provider or external approval workflow is available offline. These are not actionable approval requests.':'Review every outward-facing action before it leaves the workspace.'}</p></div><span class="status-chip yellow">${state.approvals.filter(a=>a.status==='Pending').length} pending</span></div><div class="panel-body"><div class="approval-list">${state.approvals.length?state.approvals.map(a=>`<article class="approval-full"><div class="approval-card-copy"><span class="eyebrow">${escapeHtml(a.kind)}</span><strong>${escapeHtml(a.title)}</strong><span>${escapeHtml(a.requested)} · ${escapeHtml(a.owner)}${desktopOffline?' · Sample only':''}</span></div><div class="approval-full-actions">${a.status==='Pending'?`<button class="quiet-button" data-approval-review="${escapeHtml(a.id)}">Review details</button><button class="mini-button approve" data-approval-choice="approve" data-approval-id="${escapeHtml(a.id)}" ${desktopOffline?'disabled':''}>Approve</button><button class="mini-button danger" data-approval-choice="reject" data-approval-id="${escapeHtml(a.id)}" ${desktopOffline?'disabled':''}>Reject</button>`:`<span class="status-chip ${a.status==='Approved'?'':'red'}">${escapeHtml(a.status)}</span>`}</div></article>`).join(''):'<div class="empty">No local approval records.</div>'}</div></div></section>`;
    }
    function agentMemoryPanel() {
      return `<div class="agent-section-grid"><section class="panel"><div class="panel-head"><div><h2>Reusable business context</h2><p>${desktopOffline?'Your private notes are stored in the encrypted local workspace.':'These notes are demo memory entries stored in this browser.'}</p></div><span class="status-chip">${state.memories.length} notes</span></div><div class="panel-body"><form class="inline-form" id="memoryForm"><input class="form-control" name="memory" placeholder="Add a note BrandUp should remember" required/><button class="primary-button" type="submit">Add memory</button></form><div class="memory-list">${state.memories.length?state.memories.map(m=>`<div class="memory-card"><div class="memory-mark">${icon('spark',14)}</div><div><strong>${escapeHtml(m.text)}</strong><span>${escapeHtml(m.source)}</span></div><button class="icon-button" data-memory-remove="${escapeHtml(m.id)}" aria-label="Remove memory">${icon('close',13)}</button></div>`).join(''):'<div class="empty">No saved notes yet.</div>'}</div></div></section><section class="panel"><div class="panel-head"><div><h2>Memory principles</h2><p>Context the Agent should respect.</p></div></div><div class="panel-body"><div class="snapshot-list"><div class="snapshot-row"><div><strong>Approval first</strong><span>Never publish or send without review.</span></div><span class="status-chip">On</span></div><div class="snapshot-row"><div><strong>Local context</strong><span>Prefer relevant nearby market signals.</span></div><span class="status-chip">On</span></div><div class="snapshot-row"><div><strong>Language adaptation</strong><span>Darija, French and Standard Arabic / English.</span></div><span class="status-chip">On</span></div></div><button class="primary-button" style="width:100%;margin-top:14px" data-agent-context-reviewed>Mark context reviewed</button></div></section></div>`;
    }
    function agentConversationsPanel() {
      return `<section class="panel"><div class="panel-head"><div><h2>Conversation history</h2><p>Reopen a previous planning thread or save the current session.</p></div><button class="primary-button" data-conversation-save>${icon('plus',13)} Save current conversation</button></div><div class="panel-body"><div class="conversation-list">${state.conversations.length?state.conversations.map(c=>`<div class="conversation-row"><div class="conversation-icon">${icon('file',15)}</div><div class="conversation-copy"><strong>${escapeHtml(c.title)}</strong><span>${escapeHtml(c.preview)}</span></div><div class="conversation-meta"><span>${escapeHtml(c.when)}</span><button class="quiet-button" data-conversation-open="${escapeHtml(c.id)}">Open</button></div></div>`).join(''):'<div class="empty">No saved conversations yet.</div>'}</div></div></section>`;
    }
    function agentDeliverablesPanel() {
      return `<section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Saved local drafts':'Generated deliverables'}</h2><p>${desktopOffline?'Only drafts created by the local Rust planner are available to export.':'Files created during demo Agent runs. Downloads contain sample content.'}</p></div><span class="status-chip">${state.deliverables.length} files</span></div><div class="panel-body"><div class="deliverable-grid">${state.deliverables.length?state.deliverables.map(d=>`<article class="deliverable-card"><div class="deliverable-icon">${icon('file',18)}</div><div><strong>${escapeHtml(d.name)}</strong><span>${escapeHtml(d.type)} · ${escapeHtml(d.date)}</span><small>${escapeHtml(d.size)}</small></div><button class="quiet-button" data-deliverable-download="${escapeHtml(d.id)}" ${desktopOffline&&!d.draftId?'disabled title="Only saved local drafts can be exported"':''}>Download</button></article>`).join(''):'<div class="empty">No saved local drafts yet. Create a brief with the Offline Agent to see it here.</div>'}</div></div></section>`;
    }

    function businessView() {
      const tabs=[['business','Business profile'],['locations','Locations'],['team','Team'],['account','Account']];
      const done=Object.values(state.onboardingDone).filter(Boolean).length;
      const activeWorkspace=state.workspaces.find(w=>w.id===state.activeWorkspace)||state.workspaces[0];
      let body='';
      if(state.businessTab==='business') body=businessProfilePanel();
      if(state.businessTab==='locations') body=locationsPanel();
      if(state.businessTab==='team') body=teamPanel();
      if(state.businessTab==='account') body=accountPanel();
      return `<div class="view business-view">${sectionHead('Workspace foundation','Business & account',desktopOffline?'Set up the business profile stored in this device-local workspace.':'Set up your business, locations and team. This context will later power Agent research and recommendations.',`<span class="status-chip">${desktopOffline?'Device local':'Demo workspace'}</span>`)}<section class="profile-hero"><div class="profile-hero-mark">${icon('building',23)}</div><div class="profile-hero-copy"><span class="eyebrow">Current workspace</span><h2>${escapeHtml(activeWorkspace?.name||state.business.name||'My Local Workspace')}</h2><p>${escapeHtml(activeWorkspace?.subtitle||state.business.city+' · '+state.business.category)}</p></div>${desktopOffline?'<span class="status-chip">Single local workspace</span>':`<button class="quiet-button" data-open-workspace-switcher>Switch workspace ${icon('arrow',12)}</button>`}</section><section class="panel onboarding-panel"><div class="panel-head"><div><h2>Complete your workspace setup</h2><p>Set up the business context BrandUp uses across research, campaigns and reports.</p></div><span class="status-chip yellow">${done} of 4 complete</span></div><div class="panel-body"><div class="onboarding-progress"><span style="width:${done/4*100}%"></span></div><div class="onboarding-steps">${onboardingStep('profile','Business profile','Add the details Agent workflows should understand.','business','Complete business details')}${onboardingStep('location','Add your first location','Give market research a physical starting point.','locations','Add a location')}${onboardingStep('team',desktopOffline?'Add local contacts':'Invite your team',desktopOffline?'Store reference contacts on this device. They will not receive access or invitations.':'Assign roles before sharing reports and approvals.','team',desktopOffline?'Add a contact':'Invite a teammate')}${onboardingStep('context','Review agent context','Confirm the preferences the Agent should follow.','agent','Review context')}</div></div></section><div class="feature-tabs" role="tablist" aria-label="Business and account sections">${tabs.map(([id,label])=>`<button class="feature-tab ${state.businessTab===id?'active':''}" data-business-tab="${id}" role="tab" aria-selected="${state.businessTab===id}">${label}</button>`).join('')}</div>${body}<p class="demo-footnote">${desktopOffline?'Changes are saved to the encrypted device-local workspace.':'All changes are stored locally for this demonstration.'}</p></div>`;
    }
    function onboardingStep(id,title,copy,tab,action){const done=!!state.onboardingDone[id];return `<button class="onboarding-step ${done?'done':''}" data-onboarding-action="${id}" data-onboarding-tab="${tab}"><span class="onboarding-step-icon">${done?icon('check',13):icon(id==='profile'?'building':id==='location'?'pin':id==='team'?'users':'spark',14)}</span><span class="onboarding-step-copy"><strong>${title}</strong><small>${copy}</small></span><span class="onboarding-step-action">${done?'Complete':action}</span></button>`;}
    function businessFieldValue(key){
      const arabicSeedValues={country:'الجزائر',city:'الجزائر العاصمة',address:'وسط المدينة'};
      if(state.language==='ar' && Object.prototype.hasOwnProperty.call(arabicSeedValues,key) && state.business[key]===demoBusinessSeed[key]) return arabicSeedValues[key];
      return state.business[key] ?? '';
    }
    function businessProfilePanel(){const b=state.business;return `<section class="panel"><div class="panel-head"><div><h2>Business details</h2><p>Information used to ground market analysis, brand work and Agent recommendations.</p></div><span class="status-chip">Profile</span></div><div class="panel-body"><form id="businessProfileForm" class="form-grid"><label class="form-field wide"><span>Business name</span><input class="form-control" name="name" value="${escapeHtml(b.name)}" required/></label><label class="form-field"><span>Category</span><select class="form-control" name="category"><option ${b.category==='Food & beverage'?'selected':''}>Food & beverage</option><option ${b.category==='Retail'?'selected':''}>Retail</option><option ${b.category==='Professional services'?'selected':''}>Professional services</option><option ${b.category==='Travel & hospitality'?'selected':''}>Travel & hospitality</option><option ${b.category==='Other'?'selected':''}>Other</option></select></label><label class="form-field"><span>Website</span><input class="form-control" name="website" type="url" value="${escapeHtml(b.website)}" placeholder="https://example.com"/></label><label class="form-field wide"><span>Description</span><textarea class="form-control" name="description" rows="3">${escapeHtml(translateText(b.description))}</textarea></label><label class="form-field"><span>Business email</span><input class="form-control" type="email" name="email" value="${escapeHtml(b.email)}"/></label><label class="form-field"><span>Phone</span><input class="form-control" name="phone" value="${escapeHtml(b.phone)}"/></label><label class="form-field"><span>Country</span><input class="form-control" name="country" value="${escapeHtml(businessFieldValue('country'))}"/></label><label class="form-field"><span>City</span><input class="form-control" name="city" value="${escapeHtml(businessFieldValue('city'))}"/></label><label class="form-field wide"><span>Address</span><input class="form-control" name="address" value="${escapeHtml(businessFieldValue('address'))}"/></label><label class="form-field wide"><span>Time zone</span><select class="form-control" name="timezone"><option ${b.timezone==='Africa/Algiers'?'selected':''}>Africa/Algiers</option><option ${b.timezone==='Europe/Paris'?'selected':''}>Europe/Paris</option><option ${b.timezone==='UTC'?'selected':''}>UTC</option></select></label><div class="form-actions wide"><span class="form-help">Keep this accurate so future Agent results use the right business context.</span><button class="primary-button" type="submit">Save business profile</button></div></form></div></section>`;}
    function locationsPanel(){return `<section class="panel locations-panel"><div class="panel-head"><div><h2>Locations & branches</h2><p>Manage the places connected to this business.</p></div><button class="primary-button" data-open-location-form>${icon('plus',13)} Add location</button></div><div class="panel-body"><div class="location-list">${state.branches.map((b,i)=>`<article class="location-row"><div class="location-mark">${icon('pin',17)}</div><div class="location-copy"><strong>${escapeHtml(translateText(b.name))}</strong><span>${escapeHtml(translateText(`${b.address} · ${b.city}`))}</span></div><span class="status-chip ${i===0?'':'yellow'}">${escapeHtml(translateText(b.status))}</span><button class="icon-button" data-location-remove="${escapeHtml(b.id)}" aria-label="Remove location" ${i===0?'disabled':''}>${icon('close',13)}</button></article>`).join('')}</div></div></section>`;}
    function teamPanel(){return `<div class="agent-section-grid"><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Local contact list':'Team members'}</h2><p>${desktopOffline?'Reference contacts stored on this device only. No user accounts, invitations or shared access are created.':'Invite colleagues and assign clear access levels.'}</p></div><span class="status-chip">${state.team.length} ${desktopOffline?'local entries':'people'}</span></div><div class="panel-body"><form id="inviteTeamForm" class="form-grid compact-form"><label class="form-field"><span>Full name</span><input class="form-control" name="name" required placeholder="Full name"/></label><label class="form-field"><span>Work email</span><input class="form-control" name="email" type="email" required placeholder="name@company.com"/></label><label class="form-field"><span>Role</span><select class="form-control" name="role"><option>Marketing manager</option><option>Analyst</option><option>Editor</option><option>Viewer</option></select></label><div class="form-actions"><span class="form-help">${desktopOffline?'Adds a local reference contact only. No invite, login or shared permission is created.':'Demo invitation only. No email is sent.'}</span><button class="primary-button" type="submit">${desktopOffline?'Add local contact':'Invite member'}</button></div></form><div class="member-list">${state.team.map(m=>`<article class="member-row"><div class="member-avatar">${escapeHtml(m.initials||initials(m.name))}</div><div class="member-copy"><strong>${escapeHtml(m.name)}</strong><span>${escapeHtml(m.email)}</span></div><select class="role-select" data-team-role="${escapeHtml(m.id)}" aria-label="Role for ${escapeHtml(m.name)}" ${m.role==='Owner'||m.status==='Invited'?'disabled':''}>${['Owner','Marketing manager','Analyst','Editor','Viewer'].map(r=>`<option ${m.role===r?'selected':''}>${r}</option>`).join('')}</select><span class="status-chip ${m.status==='Active'?'':'yellow'}">${escapeHtml(m.status)}</span></article>`).join('')}</div></div></section><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Illustrative role model':'Role permissions'}</h2><p>${desktopOffline?'Role labels are descriptive only; offline local contacts have no account permissions.':'Simple demo permission boundaries.'}</p></div></div><div class="panel-body"><div class="permission-list"><div><strong>Owner</strong><span>Manage business, billing, team and all workspaces.</span></div><div><strong>Marketing manager</strong><span>Create campaigns, review insights and approve content.</span></div><div><strong>Analyst</strong><span>View research, maps, reports and competitor signals.</span></div><div><strong>Editor</strong><span>Create and edit brand and campaign content.</span></div><div><strong>Viewer</strong><span>Read-only access to shared workspace information.</span></div></div></div></section></div>`;}
    function accountPanel(){
      const a=state.accountProfile,backend=window.BrandUpAI?.mode==='backend';
      if(desktopOffline){
        const nativeStatus=window.BrandUpDesktop?.status;
        return `<div class="agent-section-grid"><section class="panel"><div class="panel-head"><div><h2>Local profile</h2><p>These details are stored only in this device's encrypted BrandUp workspace. They are not login credentials.</p></div><span class="status-chip">Device local</span></div><div class="panel-body"><form id="accountProfileForm" class="form-grid"><label class="form-field"><span>Display name</span><input class="form-control" name="name" maxlength="160" value="${escapeHtml(a.name)}" required/></label><label class="form-field"><span>Contact email</span><input class="form-control" name="email" type="email" value="${escapeHtml(a.email)}" required/></label><label class="form-field"><span>Preferred language</span><select class="form-control" name="language"><option value="en" ${state.language==='en'?'selected':''}>English</option><option value="fr" ${state.language==='fr'?'selected':''}>Français</option><option value="ar" ${state.language==='ar'?'selected':''}>العربية</option></select></label><label class="form-field"><span>Workspace role</span><input class="form-control" value="Local owner" disabled/></label><div class="form-actions wide"><span class="form-help">Profile preferences are saved in the encrypted local database.</span><button class="primary-button" type="submit">Save local profile</button></div></form></div></section><section class="panel"><div class="panel-head"><div><h2>Device & data protection</h2><p>Local storage status for this application instance.</p></div><span class="status-chip">${nativeStatus?.databaseEncrypted===true?'Encrypted':'Unverified'}</span></div><div class="panel-body"><div class="permission-list"><div><strong>Database</strong><span>${nativeStatus?.databaseEncrypted===true?'SQLCipher encrypted local database':'Encrypted database status not confirmed'}</span></div><div><strong>Key storage</strong><span>${escapeHtml(nativeStatus?.keyStorage||'Operating-system credential store')}</span></div><div><strong>Network</strong><span>Cloud integrations are disabled in the Offline edition.</span></div></div><button class="quiet-button" style="margin-top:16px" type="button" data-desktop-close>Close BrandUp</button></div></section></div>`;
      }
      const sessions=backend?state.accountSessions:[];
      const role=escapeHtml(a.role||'Owner');
      const localSessionRow=`<div class="session-row"><span class="session-mark">${icon('shield',15)}</span><div><strong>This browser</strong><span>Current local demo session</span></div><span class="status-chip">Demo</span></div>`;
      const sessionRows=backend?(sessions.length?sessions.map(session=>`<div class="session-row"><span class="session-mark">${icon('shield',15)}</span><div><strong>${session.current?'This browser':'Other browser session'}</strong><span>${session.current?'Current session':`Last seen ${new Date(session.lastSeenAt).toLocaleString()}`}</span></div>${session.current?'<span class="status-chip">Current</span>':`<button class="mini-button danger" type="button" data-revoke-session="${escapeHtml(session.id)}">Revoke</button>`}</div>`).join(''):'<p class="form-help">No active sessions were returned.</p>'):localSessionRow;
      return `<div class="agent-section-grid"><div class="account-panel-stack"><section class="panel"><div class="panel-head"><div><h2>Profile & security</h2><p>${backend?'Your account profile is stored in the BrandUp backend.':'Personal details for this local demonstration.'}</p></div></div><div class="panel-body"><form id="accountProfileForm" class="form-grid"><label class="form-field"><span>Full name</span><input class="form-control" name="name" maxlength="160" value="${escapeHtml(a.name)}" required/></label><label class="form-field"><span>Work email</span><input class="form-control" name="email" type="email" value="${escapeHtml(a.email)}" ${backend?'readonly':''} required/></label><label class="form-field"><span>Preferred language</span><select class="form-control" name="language"><option value="en" ${state.language==='en'?'selected':''}>English</option><option value="fr" ${state.language==='fr'?'selected':''}>Français</option><option value="ar" ${state.language==='ar'?'selected':''}>العربية</option></select></label><label class="form-field"><span>Workspace role</span><input class="form-control" value="${role}" disabled/></label><div class="form-actions wide"><span class="form-help">${backend?'Name is stored on the backend; email is read-only in this demo.':'Profile preferences are stored locally in this demo.'}</span><button class="primary-button" type="submit">Save account details</button></div></form></div></section><section class="panel"><div class="panel-head"><div><h2>Password & access</h2><p>${backend?'Change your actual backend sign-in password. Other sessions are revoked.':'Password changes are only a local demo preview.'}</p></div></div><div class="panel-body"><form id="passwordChangeForm" class="form-grid"><label class="form-field"><span>Current password</span><input class="form-control" type="password" name="current" autocomplete="current-password" required/></label><label class="form-field"><span>New password</span><input class="form-control" type="password" name="next" minlength="${backend?12:8}" autocomplete="new-password" required/></label><label class="form-field wide"><span>Confirm new password</span><input class="form-control" type="password" name="confirm" minlength="${backend?12:8}" autocomplete="new-password" required/></label><div class="form-actions wide"><span class="form-help">${backend?'Use 12–128 characters. Keep the new password to sign in next time.':'The local demo password is not changed.'}</span><button class="primary-button" type="submit">Update password</button></div></form></div></section></div><section class="panel"><div class="panel-head"><div><h2>Active sessions</h2><p>${backend?'Sessions authenticated by the BrandUp backend.':'Local demonstration session.'}</p></div><span class="status-chip">${backend?sessions.length:1} active</span></div><div class="panel-body"><div class="session-list">${sessionRows}</div>${backend?'<p class="session-note">Revoking another session takes effect immediately. Signing out ends this session.</p>':'<p class="session-note">This local preview does not use server sessions.</p>'}<button class="quiet-button" style="margin-top:16px" data-auth-logout>Sign out</button></div></section></div>`;
    }
    function initials(name){return String(name??'').split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join('').toUpperCase()||'TM';}
    function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}

    function radarView() {
      return `<div class="view">${sectionHead('Competitive landscape','Competitor radar',desktopOffline?'Regional map data is not installed. The listed competitor records are illustrative sample content.':'A real map view of nearby businesses, activity density and the signals worth investigating.', `<button class="glass-button" data-action="add-competitor">${icon('plus',14)} Add competitor</button><button class="primary-button" data-action="run-scan">${icon('refresh',14)} Scan now</button>`)}<section class="map-shell"><div class="panel-head"><div><h2>Centre district · ${state.radarRadius} radius</h2><p>${desktopOffline?'Offline map pack required. Sample competitor pins are not live observations.':'OpenStreetMap context with demo locations. Choose a radius to change the monitored area.'}</p></div><select id="radiusSelect"><option ${state.radarRadius==='2 km'?'selected':''}>2 km</option><option ${state.radarRadius==='5 km'?'selected':''}>5 km</option><option ${state.radarRadius==='10 km'?'selected':''}>10 km</option></select></div><div id="gisMap"></div></section><div class="panel table-panel" style="margin-top:14px"><div class="panel-head"><div><h2>Tracked competitors</h2><p>Change is compared with the previous 7 days.</p></div><button class="quiet-button" data-action="export">${icon('download',13)} Export CSV</button></div><div class="table-wrap"><table><thead><tr><th>Business</th><th>Category</th><th>Latest signal</th><th>7d change</th><th>Status</th><th></th></tr></thead><tbody>${competitors.map(c=>`<tr><td><div class="entity"><div class="entity-mark">${c.initials}</div><div><strong>${c.name}</strong><span>Centre district</span></div></div></td><td>${c.type}</td><td>${c.signal}<br><span style="color:var(--muted);font-size:11px">${c.detail}</span></td><td class="${c.delta.startsWith('-')?'delta negative':'delta'}">${c.delta}</td><td><span class="status-chip ${c.color==='red'?'red':c.color==='green'?'':'yellow'}">${c.status}</span></td><td><button class="quiet-button" data-competitor="${c.name}">Open</button></td></tr>`).join('')}</tbody></table></div></div></div>`;
    }
    function feedView() {
      const posts = [
        { type:'Promotion', title:'Café Atlas leads with a simple fixed-price board', copy:'A bold 20% weekday brunch offer is getting repeated in stories and local shares.', cls:'yellow', time:'28 min ago', tag:'Offer' },
        { type:'Visual hook', title:'Le Jardin shifted to people-first product photography', copy:'New images focus on the hands, the pour and the first bite—not the room.', cls:'', time:'2 hours ago', tag:'Creative' },
        { type:'Profile change', title:'Kawa Studio updated its service promise', copy:'“Ready in 5 minutes” now appears in the profile bio and pinned post.', cls:'green', time:'Yesterday', tag:'Positioning' },
        { type:'Review signal', title:'Moka House is collecting praise for quiet seating', copy:'Recent reviews mention laptop-friendly tables four times this week.', cls:'', time:'Yesterday', tag:'Customer need' },
        { type:'New post', title:'Café Atlas is testing a late-morning combo', copy:'A new visual hook pairs cold brew with a small pastry at a clean price point.', cls:'yellow', time:'2 days ago', tag:'Offer' },
        { type:'Profile change', title:'Le Jardin added delivery availability', copy:'The service area expanded to two adjacent neighbourhoods.', cls:'green', time:'3 days ago', tag:'Operations' }
      ];
      const shown = state.feedFilter==='All activity' ? posts : posts.filter(p=>p.tag===state.feedFilter);
      return `<div class="view">${sectionHead('What changed nearby','Competition feed',desktopOffline?'Illustrative sample records only. These examples are not live observations. No social accounts, business pages or public feeds are queried offline.':'A compact read of competitor posts, offers, profile changes and the visual hooks behind them.', `<button class="glass-button" data-action="refresh-feed">${icon('refresh',14)} Refresh feed</button>`)}<div class="view-toolbar"><div class="segmented">${['All activity','Offer','Creative','Positioning','Customer need'].map(f=>`<button class="seg-button ${state.feedFilter===f?'active':''}" data-feed-filter="${f}">${f}</button>`).join('')}</div><span class="status-chip">${shown.length} signals</span></div><div class="feed-grid">${shown.map(p=>`<article class="feed-card"><div class="feed-visual ${p.cls}"><span>${p.type}</span><strong>${p.tag==='Offer'?'20%':p.tag==='Creative'?'↗':p.tag==='Positioning'?'5 min':'4×'}</strong></div><div class="feed-copy"><strong>${p.title}</strong><p>${p.copy}</p><div class="feed-meta"><span>${p.time}</span><button class="quiet-button" data-action="analyze" data-label="${p.title}">Analyze ${icon('arrow',12)}</button></div></div></article>`).join('')}</div><div class="panel" style="margin-top:12px"><div class="panel-head"><div><h2>Counter-marketing angle</h2><p>BrandUp turns activity into an opportunity—not a copycat brief.</p></div><button class="primary-button" data-action="create-counter">Create response</button></div><div class="panel-body"><div class="swot"><div class="swot-item good"><h3>What the market is rewarding</h3><ul><li>Simple, named offers.</li><li>Fast service promises.</li><li>Specific moments of use.</li></ul></div><div class="swot-item warn"><h3>Where competitors are leaving room</h3><ul><li>Few offers speak to regulars.</li><li>Most visuals are product-only.</li><li>Late mornings feel under-served.</li></ul></div></div></div></div></div>`;
    }
    function marketView() {
      return `<div class="view">${sectionHead('Demand signals','Market research',desktopOffline?'Illustrative sample data only. No external market research, competitor data or live statistics are collected offline.':'A working view of demand, segments, price and local opportunity.', `<button class="primary-button" data-action="new-report">${icon('plus',14)} New market report</button>`)}<div class="metric-grid">${metric('Market opportunity','82 / 100','↑ 9 points this month','trend','up')}${metric('Avg. ticket','1,240 DZD','↑ 6% across 24 businesses','market','up')}${metric('Peak demand','10:00–12:00','Late-morning intent cluster','clock','')}${metric('Underserved segment','Students','High repeat potential','grid','')}</div><div class="grid-2-1"><section class="panel"><div class="panel-head"><div><h2>Pricing benchmark</h2><p>Illustrative Centre district snapshot · DZD</p></div><button class="quiet-button" data-action="export">${icon('download',13)} Export</button></div><div class="panel-body"><div class="table-wrap"><table style="min-width:0"><thead><tr><th>Offer type</th><th>Market low</th><th>Market median</th><th>Your price</th><th>Position</th></tr></thead><tbody><tr><td>Espresso + pastry</td><td>320</td><td>420</td><td>390</td><td class="delta">Competitive</td></tr><tr><td>Brunch plate</td><td>890</td><td>1,150</td><td>1,090</td><td class="delta">Strong</td></tr><tr><td>Cold brew</td><td>390</td><td>520</td><td>550</td><td class="delta negative">Premium</td></tr><tr><td>Workday combo</td><td>650</td><td>780</td><td>—</td><td><span class="status-chip yellow">Opportunity</span></td></tr></tbody></table></div></div></section><section class="panel"><div class="panel-head"><div><h2>Customer segments</h2><p>Weighted by intent and repeat value</p></div></div><div class="panel-body"><div class="signal-list"><div class="signal-item"><div class="signal-icon green">${icon('grid',15)}</div><div class="signal-copy"><strong>Students & early-career</strong><span>Price-aware · repeat potential</span></div><div class="signal-value">34%<small>share</small></div></div><div class="signal-item"><div class="signal-icon yellow">${icon('activity',15)}</div><div class="signal-copy"><strong>Remote workers</strong><span>Stay duration · weekday need</span></div><div class="signal-value">28%<small>share</small></div></div><div class="signal-item"><div class="signal-icon">${icon('trend',15)}</div><div class="signal-copy"><strong>Weekend social</strong><span>Visual discovery · group visits</span></div><div class="signal-value">21%<small>share</small></div></div></div></div></section></div><div class="panel"><div class="panel-head"><div><h2>Recommended opportunity</h2><p>A clear test with a measurable reason to exist.</p></div><button class="primary-button" data-action="create-counter">Turn into campaign</button></div><div class="panel-body"><div class="content-preview" style="min-height:180px"><p class="eyebrow">High-confidence test</p><h2>Own the late morning.</h2><p>Package a workday combo from 10:00 to 12:00 with one clear promise: useful fuel, ready in five minutes.</p><div class="preview-footer"><span>Expected impact: repeat weekday visits</span><span class="status-chip yellow">Test for 14 days</span></div></div></div></div></div>`;
    }
    const brandStudioTabs = [
      ['foundation','Foundation','Business basics, audience and core offer.'],
      ['strategy','Strategy','The positioning and promise customers should remember.'],
      ['identity','Visual identity','Colours, typography and a consistent logo direction.'],
      ['voice','Brand voice','A clear personality for customer communication.'],
      ['applications','Applications','Preview how the identity works in real placements.']
    ];
    function brandField(label, key, value, options = {}) {
      const wide = options.wide === false ? '' : ' wide';
      const control = options.area
        ? `<textarea class="form-control" rows="${options.rows || 3}" data-brand-field="${key}" maxlength="${options.max || 500}" placeholder="${escapeHtml(options.placeholder || '')}">${escapeHtml(value || '')}</textarea>`
        : `<input class="form-control" type="${options.type || 'text'}" data-brand-field="${key}" maxlength="${options.max || 240}" value="${escapeHtml(value || '')}" placeholder="${escapeHtml(options.placeholder || '')}"/>`;
      return `<label class="form-field${wide}"><span>${label}</span>${control}${options.help ? `<small class="form-help">${options.help}</small>` : ''}</label>`;
    }
    function brandProfilePreview(profile) {
      const studio = window.BrandUpBrandStudio;
      const contrastText = studio.contrastRatio(profile.text, profile.background);
      const contrastMark = studio.contrastRatio('#FFFFFF', profile.primary);
      const status = value => value >= 4.5 ? 'Pass · AA' : 'Needs adjustment';
      return `<aside class="brand-studio-preview"><div class="brand-preview-head"><span class="eyebrow">Live identity preview</span><span class="status-chip">Local preview</span></div><div class="brand-preview-card" data-brand-preview style="--brand-primary:${profile.primary};--brand-secondary:${profile.secondary};--brand-accent:${profile.accent};--brand-background:${profile.background};--brand-text:${profile.text};--brand-font:'${profile.font}'"><div class="brand-preview-symbol" data-brand-preview-mark>${escapeHtml(studio.initials(profile.name))}</div><div class="brand-preview-name" data-brand-preview-name>${escapeHtml(profile.name)}</div><p data-brand-preview-tagline>${escapeHtml(profile.tagline || 'Your brand promise appears here.')}</p><span class="brand-preview-cta">${escapeHtml(profile.industry || 'Your industry')}</span></div><div class="brand-preview-snapshot"><div><span>Audience</span><strong>${escapeHtml(profile.audience || 'Not defined yet')}</strong></div><div><span>Market</span><strong>${escapeHtml(profile.location || 'Not defined yet')}</strong></div><div><span>Archetype</span><strong>${escapeHtml(profile.archetype)}</strong></div></div><div class="brand-preview-palette">${['primary','secondary','accent','background','text'].map(key=>`<span title="${key}" style="background:${profile[key]}"></span>`).join('')}</div><div class="brand-contrast-list"><div><span>Text on background</span><strong data-brand-contrast-text>${contrastText.toFixed(2)}:1 · ${status(contrastText)}</strong></div><div><span>White on primary</span><strong data-brand-contrast-primary>${contrastMark.toFixed(2)}:1 · ${status(contrastMark)}</strong></div></div><small class="brand-preview-note">Contrast guidance uses WCAG AA normal-text threshold (4.5:1). Check final text sizes and real-world use before publishing.</small></aside>`;
    }
    function brandFoundationPanel(p) {
      return `<div class="brand-panel-intro"><span class="eyebrow">Step 01 · Foundation</span><h2>Start with the business, not the logo.</h2><p>Capture the basics BrandUp needs to keep the identity relevant to the market and customers.</p></div><div class="form-grid brand-form-grid">${brandField('Brand or business name','name',p.name,{placeholder:'e.g. Atlas Roastery'})}${brandField('Industry','industry',p.industry,{placeholder:'e.g. Food & beverage'})}${brandField('Primary market','location',p.location,{placeholder:'City, country'})}${brandField('Target audience','audience',p.audience,{area:true,rows:3})}${brandField('Main offer','offer',p.offer,{area:true,rows:3})}</div>`;
    }
    function brandStrategyPanel(p) {
      return `<div class="brand-panel-intro"><span class="eyebrow">Step 02 · Strategy</span><h2>Make the difference easy to understand.</h2><p>Write a practical position and promise. Avoid vague claims that every competitor could use.</p></div><div class="form-grid brand-form-grid">${brandField('Market positioning','positioning',p.positioning,{area:true,rows:3})}${brandField('Value proposition','valueProposition',p.valueProposition,{area:true,rows:3})}${brandField('Tagline','tagline',p.tagline,{placeholder:'A short, memorable brand line'})}${brandField('What makes you different?','differentiation',p.differentiation,{area:true,rows:3})}</div><div class="brand-guidance-strip"><span>${icon('spark',17)}</span><p>Strong positioning names a customer, a need and a credible reason to choose you.</p></div>`;
    }
    function brandIdentityPanel(p) {
      const studio=window.BrandUpBrandStudio;
      return `<div class="brand-panel-intro"><span class="eyebrow">Step 03 · Visual identity</span><h2>Build a system you can repeat.</h2><p>Choose a palette and consistent logo direction. BrandUp checks basic text contrast as you edit.</p></div><div class="brand-palette-grid">${studio.PALETTES.map(palette=>`<button type="button" class="brand-palette-choice ${p.palette===palette.id?'active':''}" data-brand-palette="${palette.id}" aria-pressed="${p.palette===palette.id}"><span class="brand-palette-swatches">${[palette.primary,palette.secondary,palette.accent,palette.background].map(color=>`<i style="background:${color}"></i>`).join('')}</span><strong>${palette.name}</strong><small>${palette.id===p.palette?'Selected palette':'Apply palette'}</small></button>`).join('')}</div><div class="brand-color-grid">${brandField('Primary colour','primary',p.primary,{type:'color',wide:false})}${brandField('Secondary colour','secondary',p.secondary,{type:'color',wide:false})}${brandField('Accent colour','accent',p.accent,{type:'color',wide:false})}${brandField('Canvas colour','background',p.background,{type:'color',wide:false})}${brandField('Main text colour','text',p.text,{type:'color',wide:false})}</div><div class="form-grid brand-form-grid brand-identity-options"><label class="form-field"><span>Typography direction</span><select class="form-control" data-brand-field="font"><option ${p.font==='Manrope'?'selected':''}>Manrope</option><option ${p.font==='DM Sans'?'selected':''}>DM Sans</option><option ${p.font==='Inter'?'selected':''}>Inter</option><option ${p.font==='Source Sans 3'?'selected':''}>Source Sans 3</option><option ${p.font==='Noto Sans Arabic'?'selected':''}>Noto Sans Arabic</option></select></label><label class="form-field"><span>Logo construction</span><select class="form-control" data-brand-field="logoStyle"><option value="wordmark" ${p.logoStyle==='wordmark'?'selected':''}>Wordmark + symbol</option><option value="symbol" ${p.logoStyle==='symbol'?'selected':''}>Centered symbol</option></select></label></div>`;
    }
    function brandVoicePanel(p) {
      const toneOptions=['Warm','Clear','Confident','Expert','Energetic','Premium','Playful','Direct'];
      return `<div class="brand-panel-intro"><span class="eyebrow">Step 04 · Brand voice</span><h2>Give every message the same personality.</h2><p>Choose a small set of attributes and practical writing rules for future Agent work.</p></div><div class="form-grid brand-form-grid"><label class="form-field"><span>Brand archetype</span><select class="form-control" data-brand-field="archetype">${['The Everyperson','The Creator','The Caregiver','The Explorer','The Sage','The Hero','The Ruler','The Jester','The Lover','The Magician','The Innocent','The Rebel'].map(v=>`<option ${p.archetype===v?'selected':''}>${v}</option>`).join('')}</select></label>${brandField('Describe the voice','voiceDescription',p.voiceDescription,{area:true,rows:3})}${brandField('Prefer to say','say',p.say,{area:true,rows:2})}${brandField('Avoid saying','avoid',p.avoid,{area:true,rows:2})}</div><div class="brand-tone-picker"><strong>Voice attributes</strong><div>${toneOptions.map(tone=>`<label class="brand-tone-chip"><input type="checkbox" data-brand-tone="${tone}" ${p.tones.includes(tone)?'checked':''}/><span>${tone}</span></label>`).join('')}</div></div>`;
    }
    function brandApplicationsPanel(p) {
      return `<div class="brand-panel-intro"><span class="eyebrow">Step 05 · Applications</span><h2>Check the identity in context.</h2><p>Preview a compact social tile and a simple business-card layout before sharing the kit.</p></div><div class="brand-application-previews"><article class="brand-social-mockup" style="--brand-primary:${p.primary};--brand-secondary:${p.secondary};--brand-accent:${p.accent};--brand-background:${p.background};--brand-text:${p.text};--brand-font:'${p.font}'"><span class="brand-mockup-label">SOCIAL POST PREVIEW</span><div class="brand-social-mark">${escapeHtml(window.BrandUpBrandStudio.initials(p.name))}</div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.tagline)}</p><span class="brand-social-button">Discover more</span></article><article class="brand-card-mockup" style="--brand-primary:${p.primary};--brand-secondary:${p.secondary};--brand-background:${p.background};--brand-text:${p.text};--brand-font:'${p.font}'"><span class="brand-mockup-label">BUSINESS CARD PREVIEW</span><strong>${escapeHtml(p.name)}</strong><span>${escapeHtml(p.industry)}</span><small>${escapeHtml(p.location)}</small></article></div><div class="brand-export-row"><button type="button" class="quiet-button" data-brand-export="svg">${icon('download',14)} Download SVG logo</button><button type="button" class="quiet-button" data-brand-export="json">${icon('file',14)} Export brand kit (JSON)</button><button type="button" class="primary-button" data-brand-export="guide">${icon('file',14)} Download brand guide</button></div>`;
    }
    function brandView() {
      const p=window.BrandUpBrandStudio.normalizeProfile(state.brandProfile);
      state.brandProfile=p;
      const activeIndex=Math.max(0,brandStudioTabs.findIndex(tab=>tab[0]===state.brandTab));
      const active=brandStudioTabs[activeIndex]||brandStudioTabs[0];
      const panels={foundation:brandFoundationPanel(p),strategy:brandStrategyPanel(p),identity:brandIdentityPanel(p),voice:brandVoicePanel(p),applications:brandApplicationsPanel(p)};
      const progress=Math.round(((activeIndex+1)/brandStudioTabs.length)*100);
      const progressMarkup=`<div class="brand-studio-progress"><div class="brand-studio-progress-copy"><div><span class="eyebrow">BRAND DEVELOPMENT</span><strong>${active[1]}</strong></div><span class="brand-studio-progress-count">Step ${activeIndex+1} of ${brandStudioTabs.length}</span></div><div class="brand-studio-progress-track" role="progressbar" aria-label="Brand development progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div></div>`;
      return `<div class="view brand-studio-view">${sectionHead('From idea to identity','Brander Studio','A guided brand system for positioning, visual identity, voice and practical applications.',`<button type="button" class="quiet-button" data-brand-export="guide">${icon('file',14)} Brand guide</button><button type="button" class="primary-button" data-brand-save>${icon('check',14)} Save brand profile</button>`)}<div class="brand-studio-layout"><section class="panel brand-studio-workspace">${progressMarkup}<div class="brand-studio-tabs" role="tablist" aria-label="Brand studio steps">${brandStudioTabs.map(([id,label,copy],index)=>`<button type="button" class="brand-studio-tab ${state.brandTab===id?'active':''}" data-brand-tab="${id}" role="tab" aria-selected="${state.brandTab===id}"><span class="brand-studio-tab-number">0${index+1}</span><span><strong>${label}</strong><small>${copy}</small></span></button>`).join('')}</div><div class="brand-studio-editor" id="brandStudioEditor">${panels[active[0]]}<div class="brand-studio-editor-foot"><span class="form-help">Your edits stay in this browser until saved.</span><div><button type="button" class="quiet-button" data-brand-agent>${icon('spark',13)} Ask Agent to develop this brand</button><button type="button" class="primary-button" data-brand-save>Save profile</button></div></div></div></section>${brandProfilePreview(p)}</div><p class="demo-footnote">This is a guided, offline brand builder. AI-generated research and creative recommendations will be handled by the Agent after backend integration.</p></div>`;
    }
    function inboxView() {
      const threads = [{name:'Nadia B.', text:'Do you have oat milk and a quiet table?', time:'8m', sentiment:'Positive', intent:'FAQ'},{name:'Yacine M.', text:'Can I reserve the back table for Thursday?', time:'24m', sentiment:'Neutral', intent:'Reservation'},{name:'Amel K.', text:'The brunch was lovely, but the wait was long.', time:'1h', sentiment:'Mixed', intent:'Feedback'}];
      const t = threads[state.inboxThread];
      const offlineSampleNotice = desktopOffline ? '<p class="demo-footnote">Illustrative sample conversation only. No Instagram inbox, customer account, inventory, opening hours or table availability is connected or checked.</p>' : '';
      const inboxActions = desktopOffline
        ? '<div class="demo-footnote">External messaging and reply generation are unavailable offline.</div><div style="display:flex;gap:8px"><button class="mini-button approve" type="button" disabled title="No connected messaging provider">Messaging unavailable</button><button class="mini-button" type="button" disabled title="Live inbox and AI services are not connected">Regeneration unavailable</button></div>'
        : `<div style="display:flex;gap:8px"><button class="mini-button approve" data-action="approve" data-label="Reply to ${escapeHtml(t.name)}">Approve & send</button><button class="mini-button" data-action="regenerate">Regenerate</button></div>`;
      return `<div class="view">${sectionHead('Customer conversations','Inbox assistant',desktopOffline?'Sample inbox preview. No external messaging service is connected.':'Classify the message, check the FAQ and prepare a reply before anything is sent.', desktopOffline ? '<span class="status-chip">Sample only</span>' : `<button class="glass-button" data-action="export-inbox">${icon('download',14)} Export to CRM</button>`)}${offlineSampleNotice}<section class="panel"><div class="inbox-layout"><div class="thread-list">${threads.map((x,i)=>`<button class="thread ${i===state.inboxThread?'active':''}" data-thread="${i}"><div class="thread-top"><strong>${x.name}</strong><time>${x.time}</time></div><p>${x.text}</p><div class="thread-tags"><span class="thread-tag">${x.sentiment}</span><span class="thread-tag">${x.intent}</span></div></button>`).join('')}</div><div class="message-pane"><div class="message-head"><div><strong>${t.name}</strong><span>${desktopOffline?'Illustrative sample · not connected':`Instagram DM · classified ${t.time} ago`}</span></div><div><span class="status-chip ${t.sentiment==='Mixed'?'red':t.sentiment==='Neutral'?'yellow':''}">${t.sentiment}</span></div></div><div class="message-bubble">${t.text}</div><div class="message-bubble reply">Hi ${escapeHtml(t.name.split(' ')[0])}, yes—we have oat milk and a few quiet tables near the back. I can hold one for you today if you share your arrival time.</div><div class="draft-box"><strong>${desktopOffline?'Illustrative reply · not sent':'Suggested reply · FAQ matched'}</strong><p>${desktopOffline?'Sample text only. No live context or customer records were consulted.':'Context checked: opening hours, dairy alternatives and table availability. No inventory conflict detected.'}</p>${inboxActions}</div></div></div></section></div>`;
    }
    function reportsView() {
      const unavailable = desktopOffline ? 'disabled aria-disabled="true" title="Illustrative sample record; no downloadable file or live automation is installed"' : '';
      const headerActions = desktopOffline ? '<span class="status-chip">Sample records</span>' : `<button class="glass-button" data-action="new-automation">${icon('plus',14)} New automation</button><button class="primary-button" data-action="new-report">${icon('report',14)} Generate report</button>`;
      const automationState = desktopOffline ? '<span class="status-chip">Sample</span>' : '<span class="status-chip">On</span>';
      const deliverySection = desktopOffline
        ? '<section class="panel"><div class="panel-head"><div><h2>Delivery channels</h2><p>Telegram, WhatsApp and email require BrandUp Cloud or Hybrid and an internet connection.</p></div></div><div class="panel-body"><p class="demo-footnote">No delivery channel is connected, scheduled or capable of sending from this Offline edition.</p></div></section>'
        : `<section class="panel"><div class="panel-head"><div><h2>Delivery channels</h2><p>Connect the places where your team already makes decisions.</p></div></div><div class="panel-body"><div class="workspace-grid"><div class="workspace-card" data-action="connect" data-label="Telegram"><div class="card-icon">${icon('bell',16)}</div><strong>Telegram</strong><p>Alerts, report delivery and approve actions from your phone.</p></div><div class="workspace-card" data-action="connect" data-label="WhatsApp"><div class="card-icon">${icon('inbox',16)}</div><strong>WhatsApp</strong><p>Review suggested replies and campaign checkpoints.</p></div><div class="workspace-card" data-action="connect" data-label="Email"><div class="card-icon">${icon('content',16)}</div><strong>Email</strong><p>Send scheduled reports to your team and clients.</p></div></div></div></section>`;
      return `<div class="view">${sectionHead('Keep the work moving','Reports & automation',desktopOffline?'Illustrative sample records only. Report generation, scheduled automation and external delivery are not active offline.':'Deliver the right update on the right cadence, with approval gates where they matter.', headerActions)}${desktopOffline?'<div class="integration-note"><span>'+icon('shield',16)+'</span><div><strong>Sample data only.</strong> These report rows and automation schedules are not files or active jobs on this device. Offline draft deliverables created by the local Agent are available in its own history.</div></div>':''}<div class="grid-1-1"><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Sample deliverables':'Recent deliverables'}</h2><p>${desktopOffline?'No report files are attached to these sample rows.':'Ready to review, download or share.'}</p></div></div><div class="panel-body"><div class="report-list"><div class="report-row"><div class="report-copy"><div class="report-icon">${icon('radar',14)}</div><div><strong>Competitor intelligence · December</strong><span>PDF · 18 pages · ${desktopOffline?'sample record':'generated today'}</span></div></div><button class="quiet-button" ${unavailable} data-action="download" aria-label="Download competitor intelligence">${icon('download',13)}</button></div><div class="report-row"><div class="report-copy"><div class="report-icon">${icon('market',14)}</div><div><strong>Centre district market study</strong><span>CSV + charts · ${desktopOffline?'sample record':'generated yesterday'}</span></div></div><button class="quiet-button" ${unavailable} data-action="download" aria-label="Download market study">${icon('download',13)}</button></div><div class="report-row"><div class="report-copy"><div class="report-icon">${icon('brand',14)}</div><div><strong>Brand book · working draft</strong><span>PDF · 9 pages · ${desktopOffline?'sample record':'awaiting approval'}</span></div></div><button class="quiet-button" ${unavailable} data-action="review" data-label="Brand book">${desktopOffline?'Sample only':'Review'}</button></div></div></div></section><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Sample automation schedule':'Active automations'}</h2><p>${desktopOffline?'Illustrative schedules; no background jobs are running.':'Recurring work with an explicit checkpoint.'}</p></div></div><div class="panel-body"><div class="report-list"><div class="report-row"><div class="report-copy"><div class="report-icon">${icon('refresh',14)}</div><div><strong>Weekly competitor scan</strong><span>Every Monday · 08:00</span></div></div>${automationState}</div><div class="report-row"><div class="report-copy"><div class="report-icon">${icon('market',14)}</div><div><strong>Monthly market brief</strong><span>1st of month · email + Telegram</span></div></div>${automationState}</div><div class="report-row"><div class="report-copy"><div class="report-icon">${icon('feed',14)}</div><div><strong>New activity alerts</strong><span>Immediate · approval before send</span></div></div><span class="status-chip ${desktopOffline?'':'yellow'}">${desktopOffline?'Sample':'Review'}</span></div></div></div></section></div>${deliverySection}</div>`;
    }

    function activityView() {
      const sampleNotice = desktopOffline ? '<div class="integration-note"><span>'+icon('shield',16)+'</span><div><strong>Illustrative history and plan data.</strong> These entries are sample dashboard content, not an audit log of actions performed on this device. Device-local draft history is shown in the Offline Agent.</div></div>' : '';
      const exportAction = desktopOffline ? '<button class="glass-button" type="button" disabled aria-disabled="true" title="Sample activity is not exportable">Sample history</button>' : `<button class="glass-button" data-action="export-activity">${icon('download',14)} Export history</button>`;
      return `<div class="view">${sectionHead('Trust layer','Activity & plan',desktopOffline?'Illustrative activity and plan preview. This is not a live usage ledger.':'See what BrandUp did, what it learned from your feedback and how much room is left.', exportAction)}${sampleNotice}<div class="grid-2-1"><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Sample activity history':'Audit history'}</h2><p>${desktopOffline?'Examples only; no local audit events are represented here.':'Every agent action has a source, outcome and timestamp.'}</p></div><div class="segmented"><button class="seg-button active" type="button" disabled>All</button><button class="seg-button" type="button" disabled>Agent</button><button class="seg-button" type="button" disabled>You</button></div></div><div class="panel-body"><div class="activity-list"><div class="activity-row"><div class="activity-icon">${icon('check',14)}</div><div class="activity-copy"><strong>Approved “Market report: Centre district”</strong><span>You · decision recorded and report marked ready</span></div><div class="activity-time">9m</div></div><div class="activity-row"><div class="activity-icon">${icon('radar',14)}</div><div class="activity-copy"><strong>Checked 24 competitor profiles</strong><span>Agent · public pages and review signals</span></div><div class="activity-time">18m</div></div><div class="activity-row"><div class="activity-icon">${icon('spark',14)}</div><div class="activity-copy"><strong>Feedback applied: prioritize local offers</strong><span>Learning history · confidence updated</span></div><div class="activity-time">Yesterday</div></div><div class="activity-row"><div class="activity-icon">${icon('content',14)}</div><div class="activity-copy"><strong>Generated “late morning” campaign</strong><span>Agent · 3 language variants created</span></div><div class="activity-time">Yesterday</div></div></div></div></section><section class="panel"><div class="panel-head"><div><h2>${desktopOffline?'Sample plan figures':'Pro plan usage'}</h2><p>${desktopOffline?'Not a device license or offline usage limit.':'Resets on 1 January 2027.'}</p></div></div><div class="panel-body"><div style="display:flex;justify-content:space-between;align-items:flex-end"><div><div class="metric-value" style="margin-top:0">08 <span style="font-size:14px;color:var(--muted);font-weight:600">/ 22</span></div><div class="metric-sub">${desktopOffline?'sample intelligence runs':'intelligence runs used'}</div></div><span class="status-chip yellow">${desktopOffline?'Sample':'14 left'}</span></div><div class="meter" style="height:8px;margin-top:18px"><span style="width:36%;background:var(--yellow)"></span></div><div class="signal-list" style="margin-top:18px"><div class="signal-item"><div class="signal-copy"><strong>Competitor limit</strong><span>24 of 50 tracked</span></div><div class="signal-value">48%</div></div><div class="signal-item"><div class="signal-copy"><strong>Automations</strong><span>3 of 10 active</span></div><div class="signal-value">30%</div></div></div>${desktopOffline?'<button class="primary-button" style="width:100%;margin-top:18px" type="button" disabled aria-disabled="true">Cloud plans unavailable offline</button>':'<button class="primary-button" style="width:100%;margin-top:18px" data-action="upgrade">Compare plans</button>'}</div></section></div></div>`;
    }

    function unreadNotificationCount(){return state.notifications.filter(item=>item?.unread===true).length;}
    function isRecentNotification(item){const time=String(item?.time??'').toLowerCase();return time.includes('today')||time.includes('min ago')||time.includes('hour ago');}
    const activeFormSubmissions = new WeakSet();
    function bindSingleFlightSubmit(form, handler) {
      if (!form || typeof handler !== 'function') return;
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (activeFormSubmissions.has(form)) return;
        activeFormSubmissions.add(form);
        const submitter = event.submitter || form.querySelector('button[type="submit"], input[type="submit"]');
        const wasDisabled = !!submitter?.disabled;
        const previousBusy = submitter?.getAttribute('aria-busy');
        form.setAttribute('aria-busy', 'true');
        if (submitter && !wasDisabled) {
          submitter.disabled = true;
          submitter.setAttribute('aria-busy', 'true');
        }
        let result;
        try {
          // Invoke synchronously so event.currentTarget remains valid for handlers
          // that build FormData before their first await.
          result = handler(event);
        } catch (error) {
          result = Promise.reject(error);
        }
        Promise.resolve(result).catch(error => {
          showToast(error?.message || 'This action could not be completed. Please review the form and try again.');
        }).finally(() => {
          activeFormSubmissions.delete(form);
          form.removeAttribute('aria-busy');
          if (submitter && submitter.isConnected !== false && !wasDisabled) {
            submitter.disabled = false;
            if (previousBusy === null) submitter.removeAttribute('aria-busy');
            else submitter.setAttribute('aria-busy', previousBusy);
          }
        });
      });
    }

    function persistOpsData(){return writeDemoStores([{key:'brandup-ops-notifications',value:state.notifications},{key:'brandup-ops-notification-prefs',value:state.notificationPreferences},{key:'brandup-demo-integrations',value:state.integrations}]);}
    function syncSwitchState(input){const setting=input.closest('.switch-setting');const label=setting?.querySelector('.switch-state');input.setAttribute('aria-checked',String(input.checked));if(label)label.textContent=input.checked?'On':'Off';}
    function notificationIcon(type){return type==='Approval'?'check':type==='Competitor'?'trend':type==='Integration'?'plug':type==='System'?'shield':'activity';}
    function notificationFilterMatches(item){const filter=state.notificationFilter;return filter==='All'||(filter==='Unread'&&item.unread)||(filter==='Agent'&&item.type==='Agent')||(filter==='Approvals'&&item.type==='Approval')||(filter==='Competitors'&&item.type==='Competitor')||(filter==='Integrations'&&item.type==='Integration')||(filter==='System'&&item.type==='System');}
    function notificationRow(item){const typeClass=['approval','competitor','integration','system','agent'].includes(String(item.type||'').toLowerCase())?String(item.type).toLowerCase():'agent';return `<article class="notification-row ${item.unread?'unread':''}"><div class="notification-mark ${typeClass}">${icon(notificationIcon(item.type),15)}</div><div class="notification-copy"><div class="notification-title-row"><strong>${escapeHtml(item.title)}</strong>${item.unread?'<span class="notification-unread-dot" aria-label="Unread"></span>':''}</div><p>${escapeHtml(item.message)}</p><div class="notification-meta"><span>${escapeHtml(item.type)}</span><span>·</span><span>${escapeHtml(item.time)}</span></div></div><div class="notification-actions"><button class="quiet-button" type="button" data-notification-open="${escapeHtml(item.id)}">${translateText('Open')}</button>${item.unread?`<button class="mini-button" type="button" data-notification-mark="${escapeHtml(item.id)}" aria-label="Mark read">${icon('check',12)}</button>`:''}<button class="mini-button" type="button" data-notification-delete="${escapeHtml(item.id)}" aria-label="Remove notification">${icon('close',12)}</button></div></article>`;}
    function notificationPreferenceRow(key,title,copy){const checked=!!state.notificationPreferences[key];return `<div class="preference-row"><div><strong>${title}</strong><small>${copy}</small></div><div class="switch-setting"><label class="switch-control"><input type="checkbox" role="switch" data-notification-pref="${key}" ${checked?'checked':''} aria-checked="${checked}" aria-label="${title}"><span class="switch-track"></span></label><span class="switch-state">${checked?'On':'Off'}</span></div></div>`;}
    function notificationsView(){
      const unread=unreadNotificationCount();
      const today=state.notifications.filter(isRecentNotification).length;
      const filters=['All','Unread','Agent','Approvals','Competitors','Integrations','System'];
      const list=state.notifications.filter(notificationFilterMatches);
      return `<div class="view">${sectionHead('Activity center','Notifications','Stay on top of important updates across BrandUp.',`<button class="quiet-button" type="button" data-notifications-mark-all>${icon('check',13)} Mark all as read</button>`)}${desktopOffline?'<div class="integration-note"><span>'+icon('info',16)+'</span><div><strong>Local notification center.</strong> External service events are not collected offline. No email, push, Telegram, WhatsApp or social account activity is monitored.</div></div>':''}<div class="ops-summary"><div class="ops-stat"><span>Unread notifications</span><strong>${unread}</strong><small>${desktopOffline?'Local records':'Across your workspaces'}</small></div><div class="ops-stat"><span>Today</span><strong>${today}</strong><small>Recent activity items</small></div><div class="ops-stat"><span>Activity center</span><strong>${state.notifications.length}</strong><small>${desktopOffline?'Stored on this device':'Stored in this browser'}</small></div></div><div class="notification-layout"><section class="panel"><div class="notification-tools"><div class="notification-filters" role="group" aria-label="Notification filters">${filters.map(filter=>`<button type="button" class="notification-filter ${state.notificationFilter===filter?'active':''}" data-notification-filter="${filter}" aria-pressed="${state.notificationFilter===filter}">${filter==='All'?'All notifications':filter}</button>`).join('')}</div><button class="quiet-button" type="button" data-notifications-clear-read>Clear read</button></div><div class="notification-list">${list.length?list.map(notificationRow).join(''):`<div class="notification-empty"><span class="empty-mark">${icon('bell',19)}</span><strong>${state.notifications.length?'No notifications match this filter.':'No notifications yet'}</strong></div>`}</div></section><div class="account-panel-stack"><section class="panel"><div class="panel-head"><div><h2>Notification preferences</h2><p>Choose which events appear in your activity center.</p></div><span class="status-chip">Saved locally</span></div><div class="panel-body"><div class="preference-list">${notificationPreferenceRow('agent','Agent task updates','When a task starts or finishes')}${notificationPreferenceRow('approvals','Approval requests','When something needs your review')}${notificationPreferenceRow('competitors','Competitor activity','New offers and public activity signals')}${notificationPreferenceRow('integrations','Integration status','Connection changes and sync status')}${notificationPreferenceRow('weekly','Weekly intelligence summary','A summary of important market activity')}</div><p class="demo-footnote" style="margin:12px 0 0">${desktopOffline?'Notifications are stored locally on this device. Email, push and external messaging are unavailable offline.':'In-app delivery is active for this demo. Email and push delivery will be configured when the backend is connected.'}</p></div></section><section class="panel"><div class="panel-head"><div><h2>Delivery channels</h2><p>Manage where BrandUp can reach you.</p></div></div><div class="panel-body"><div class="session-row"><span class="session-mark">${icon('bell',15)}</span><div><strong>In-app delivery</strong><span>${desktopOffline?'Stored in this desktop workspace':'Active in this browser'}</span></div><span class="status-chip">${desktopOffline?'Local':'Active'}</span></div><div class="session-row"><span class="session-mark">${icon('file',15)}</span><div><strong>Email and push</strong><span>${desktopOffline?'Unavailable without network':'Available after backend setup'}</span></div><span class="connector-status">${desktopOffline?'Offline':'Later'}</span></div></div></section></div></div></div>`;
    }
    const integrationCategories=['All',...new Set(state.integrations.map(item=>item.category))];
    const integrationLogoFiles=Object.freeze({telegram:'telegram.svg',whatsapp:'whatsapp.svg','meta-business':'meta-business.svg','google-business':'google-business.svg','google-drive':'google-drive.svg',gmail:'gmail.svg',calendar:'google-calendar.svg','google-sheets':'google-sheets.svg',openstreetmap:'openstreetmap.svg',bluesky:'bluesky.svg','open-food-facts':'open-food-facts.svg','world-bank':'world-bank.svg',gdelt:'gdelt.svg','wikimedia-commons':'wikimedia-commons.svg','google-search-console':'google-search-console.svg',youtube:'youtube.svg',wordpress:'wordpress.svg',rss:'rss.svg',webhooks:'webhooks.svg',ollama:'ollama.svg',changedetection:'changedetection.svg',nodered:'nodered.svg',umami:'umami.svg'});
    function integrationMarkClass(app){if(['telegram','whatsapp','meta-business','youtube','wordpress','rss','openstreetmap','bluesky','open-food-facts','world-bank','gdelt','wikimedia-commons','ollama','changedetection','nodered','umami'].includes(app.id))return app.id;return app.category==='Google'?'google':'webhooks';}
    function integrationLogoMarkup(app){const logo=integrationLogoFiles[app.id]||integrationLogoFiles.webhooks;return `<span class="integration-mark ${integrationMarkClass(app)}"><img class="integration-logo" src="public/integrations/${logo}" alt="" aria-hidden="true" width="28" height="28" loading="lazy"/></span>`;}
    function integrationCard(app){
      if(desktopOffline){return `<article class="integration-card" data-integration-card="${escapeHtml(app.id)}" data-category="${escapeHtml(app.category)}"><div class="integration-card-head">${integrationLogoMarkup(app)}<div class="integration-title"><h3>${escapeHtml(app.name)}</h3><span>${escapeHtml(app.category)}</span></div><span class="connector-status">Requires internet</span></div><p>${escapeHtml(app.description)}</p><div class="integration-cost"><span class="integration-cost-label">${escapeHtml(app.costLabel||'Provider terms apply')}</span><small>${escapeHtml(app.costNote||'Provider requirements and service costs may apply.')}</small></div><div class="integration-card-foot"><div class="integration-account"><strong>Unavailable in Offline edition</strong>Configure this service from BrandUp Cloud or Hybrid when connected.</div><span class="connector-status">Network required</span></div></article>`;}
      const connected=app.status==='Demo connected';return `<article class="integration-card" data-integration-card="${escapeHtml(app.id)}" data-category="${escapeHtml(app.category)}"><div class="integration-card-head">${integrationLogoMarkup(app)}<div class="integration-title"><h3>${escapeHtml(app.name)}</h3><span>${escapeHtml(app.category)}</span></div><span class="connector-status ${connected?'connected':''}">${connected?'Demo connected':'Not connected'}</span></div><p>${escapeHtml(app.description)}</p><div class="integration-cost"><span class="integration-cost-label">${escapeHtml(app.costLabel||'Provider terms apply')}</span><small>${escapeHtml(app.costNote||'Check provider requirements and hosting costs.')}</small></div><div class="integration-card-foot"><div class="integration-account"><strong>${connected?'Connected account':'Connection status'}</strong>${connected?escapeHtml(app.account):'Available to configure'}</div><button type="button" class="${connected?'quiet-button':'primary-button'}" data-integration-open="${escapeHtml(app.id)}">${connected?'Manage':'Connect'}</button></div></article>`;
    }
    function integrationsView(){
      const connected=desktopOffline?0:state.integrations.filter(i=>i.status==='Demo connected').length;
      if(desktopOffline){return `<div class="view">${sectionHead('Offline capability boundary','Integrations','The Offline edition is self-contained and does not connect to third-party services.',`<span class="status-chip">Offline edition</span>`)}<div class="ops-summary"><div class="ops-stat"><span>External connections</span><strong>0</strong><small>Intentionally disabled offline</small></div><div class="ops-stat"><span>Listed services</span><strong>${state.integrations.length}</strong><small>Setup reference only</small></div><div class="ops-stat"><span>Local workspace</span><strong style="font-size:18px;line-height:1.25">${escapeHtml((state.workspaces.find(w=>w.id===state.activeWorkspace)||state.workspaces[0]).name)}</strong><small>Stored in encrypted local database</small></div></div><div class="integration-note"><span>${icon('shield',16)}</span><div><strong>No external connections are available in this edition.</strong> Telegram, WhatsApp, Meta, Google and other network services are deliberately disabled. This screen is a reference catalogue only: it cannot authorize accounts, store provider tokens, send messages or publish content. Use BrandUp Cloud or Hybrid when you are ready to connect providers.</div></div><div class="integration-toolbar"><div class="integration-filters" role="group" aria-label="Integration categories">${integrationCategories.map(category=>`<button type="button" class="notification-filter ${state.integrationTab===category?'active':''}" data-integration-filter="${category}" aria-pressed="${state.integrationTab===category}">${category}</button>`).join('')}</div><label class="integration-search"><span>${icon('search',15)}</span><input class="form-control" id="integrationSearch" type="search" value="${escapeHtml(state.integrationSearch)}" placeholder="Search integrations" aria-label="Search integrations"></label></div><div class="integration-grid" id="integrationGrid">${state.integrations.map(integrationCard).join('')}</div></div>`;}
      return `<div class="view">${sectionHead('Workspace connections','Integrations','Connect BrandUp to the channels and services your team uses.',`<span class="status-chip yellow">Demo connectors</span>`)}<div class="ops-summary"><div class="ops-stat"><span>Demo connections</span><strong>${connected}</strong><small>Connected in this browser only</small></div><div class="ops-stat"><span>Available connectors</span><strong>${state.integrations.length}</strong><small>Messaging, social, Google and more</small></div><div class="ops-stat"><span>Active workspace</span><strong style="font-size:18px;line-height:1.25">${escapeHtml((state.workspaces.find(w=>w.id===state.activeWorkspace)||state.workspaces[0]).name)}</strong><small>Settings are saved locally in this browser</small></div></div><div class="integration-note"><span>${icon('shield',16)}</span><div><strong>Front-end demonstration only.</strong> Connect and configure actions save local demo states. No external account is contacted, no OAuth window opens and no messages are sent.</div></div><div class="integration-toolbar"><div class="integration-filters" role="group" aria-label="Integration categories">${integrationCategories.map(category=>`<button type="button" class="notification-filter ${state.integrationTab===category?'active':''}" data-integration-filter="${category}" aria-pressed="${state.integrationTab===category}">${category}</button>`).join('')}</div><label class="integration-search"><span>${icon('search',15)}</span><input class="form-control" id="integrationSearch" type="search" value="${escapeHtml(state.integrationSearch)}" placeholder="Search integrations" aria-label="Search integrations"></label></div><div class="integration-grid" id="integrationGrid">${state.integrations.map(integrationCard).join('')}</div><p class="demo-footnote">A safer connection flow will be added with the backend. These demo connectors are not live service connections.</p></div>`;
    }
    function openNotification(id){const item=state.notifications.find(n=>n.id===id);if(!item)return;const wasUnread=item.unread;item.unread=false;const saved=persistOpsData();if(!saved)item.unread=wasUnread;const target=item.action||'overview';if(target==='approvals'){state.view='agent';state.agentTab='approvals';}else if(target==='deliverables'){state.view='agent';state.agentTab='deliverables';}else if(['feed','radar','integrations','business','settings'].includes(target)){state.view=target;}else{state.view='overview';}render();showToast(saved?'Notification opened': 'Notification opened, but its read status could not be saved.');}
    function openIntegrationDialog(id){
      if(desktopOffline){showToast('Third-party integrations require BrandUp Cloud or Hybrid and an internet connection.');return;}
      const app=state.integrations.find(item=>item.id===id);if(!app)return;
      const connected=app.status==='Demo connected';
      document.getElementById('modalTitle').textContent=(connected?translateText('Configure')+' ':translateText('Connect')+' ')+app.name;
      document.getElementById('modalBody').innerHTML=`<div class="integration-dialog-brand">${integrationLogoMarkup(app)}<div><strong>${escapeHtml(app.name)}</strong><span>${escapeHtml(app.category)} · ${connected?'Demo connected':'Not connected'}</span></div></div><div class="integration-cost-panel"><strong>${escapeHtml(app.costLabel||'Provider terms apply')}</strong><p>${escapeHtml(app.costNote||'Check provider requirements and hosting costs.')}</p><small>${escapeHtml(app.setupNote||'Credentials and OAuth tokens will be handled by the backend.')}</small></div><p class="integration-modal-copy">Choose how this connector should appear in your workspace. This is a front-end preview. OAuth, API tokens and real messaging are not active.</p>${app.id==='rss'?`<section class="panel" style="margin:12px 0"><div class="panel-head"><div><h3>Provider-free feed test</h3><p>Fetch a curated public business RSS feed through the BrandUp backend.</p></div><button type="button" class="mini-button" id="rssPreviewButton" ${window.BrandUpAI?.mode==='backend'?'':'disabled'}>Preview feed</button></div><div class="panel-body"><div id="rssPreviewOutput" class="form-help">${window.BrandUpAI?.mode==='backend'?'No API key is required. A live HTTPS request will be made when you preview.':'Start the backend demo and sign in to preview the live feed.'}</div></div></section>`:''}<form id="integrationSetupForm" class="integration-modal-form"><label class="form-field"><span>Connection label</span><input class="form-control" name="account" value="${escapeHtml(app.account||app.name+' demo account')}" maxlength="90" required placeholder="e.g. BrandUp demo account"></label><div class="permission-list"><div class="permission-row"><div class="permission-copy"><strong>Send activity alerts</strong><span>Allow this connector to appear as a notification destination in the demo.</span></div><div class="switch-setting"><label class="switch-control"><input type="checkbox" role="switch" name="alerts" ${app.alerts?'checked':''} aria-checked="${!!app.alerts}" aria-label="Send activity alerts"><span class="switch-track"></span></label><span class="switch-state">${app.alerts?'On':'Off'}</span></div></div><div class="permission-row"><div class="permission-copy"><strong>Sync approved deliverables</strong><span>Preview how reports and approved files could be routed.</span></div><div class="switch-setting"><label class="switch-control"><input type="checkbox" role="switch" name="sync" ${app.sync?'checked':''} aria-checked="${!!app.sync}" aria-label="Sync approved deliverables"><span class="switch-track"></span></label><span class="switch-state">${app.sync?'On':'Off'}</span></div></div></div><p class="integration-modal-copy" style="margin:0">No external service will be contacted. This only saves a local demo state.</p><div class="integration-modal-actions">${connected?`<button class="mini-button danger" type="button" data-integration-disconnect="${escapeHtml(app.id)}">Disconnect</button>`:'<span class="section-kicker" style="margin:0">Demo setup</span>'}<button class="primary-button" type="submit">${connected?'Save connection':'Connect for demo'}</button></div></form>`;
      openModal();
      applyLanguage();
      const rssPreviewButton=document.getElementById('rssPreviewButton');
      if(rssPreviewButton)rssPreviewButton.addEventListener('click',async()=>{
        const output=document.getElementById('rssPreviewOutput');rssPreviewButton.disabled=true;rssPreviewButton.textContent='Fetching…';output.textContent='Contacting the curated public feed through the backend…';
        try{const result=await window.BrandUpAI.getRssPreview('bbc_business');output.replaceChildren();const heading=document.createElement('strong');heading.textContent=`${result.title} · ${result.count} items`;output.appendChild(heading);(Array.isArray(result.items)?result.items:[]).slice(0,8).forEach(item=>{const row=document.createElement('p');row.style.margin='8px 0';const label=String(item?.title||'Untitled feed item');let safeLink=null;try{const parsed=new URL(String(item?.link||''));if(parsed.protocol==='https:')safeLink=parsed.href;}catch(_){}if(safeLink){const link=document.createElement('a');link.textContent=label;link.href=safeLink;link.target='_blank';link.rel='noopener noreferrer';row.appendChild(link);}else{row.textContent=label;}if(item?.publishedAt){const date=document.createElement('small');date.textContent=` · ${item.publishedAt}`;row.appendChild(date);}output.appendChild(row);});if(!result.count)output.appendChild(document.createTextNode('The feed responded but currently contains no readable items.'));}
        catch(error){output.textContent=error.message||'RSS preview failed. Check the backend connection and try again.';}
        finally{rssPreviewButton.disabled=false;rssPreviewButton.textContent='Preview feed';}
      });
      const form=document.getElementById('integrationSetupForm');
      form.addEventListener('change',event=>{if(event.target.matches('input[type=checkbox]'))syncSwitchState(event.target);});
      bindSingleFlightSubmit(form,event=>{event.preventDefault();const data=new FormData(form);const previous={status:app.status,account:app.account,alerts:app.alerts,sync:app.sync,updated:app.updated};const previousNotifications=state.notifications.slice();const wasConnected=app.status==='Demo connected';const account=String(data.get('account')||'').trim();if(!account){form.elements.account.focus();showToast('Enter a connection label before saving.');return;}app.account=account;app.alerts=data.has('alerts');app.sync=data.has('sync');app.status='Demo connected';app.updated='Updated just now';if(!wasConnected&&state.notificationPreferences.integrations){state.notifications.unshift({id:'nt-'+Date.now(),type:'Integration',title:app.name+' is connected for the demo',message:'The local demo connection is ready in this workspace. No external service was contacted.',time:'Just now',unread:true,action:'integrations'});}if(!persistOpsData()){Object.assign(app,previous);state.notifications=previousNotifications;showToast('Integration settings were not saved. Your changes were reverted; free browser storage and try again.');return;}closeModal();render();showToast(wasConnected?'Integration settings saved':'Connection saved for this demo');});
      const disconnect=document.querySelector('[data-integration-disconnect]');if(disconnect)disconnect.addEventListener('click',()=>{const previous={status:app.status,account:app.account,alerts:app.alerts,sync:app.sync,updated:app.updated};app.status='Not connected';app.account='';app.alerts=false;app.sync=false;app.updated='Disconnected just now';if(!persistOpsData()){Object.assign(app,previous);showToast('Integration could not be disconnected because the change was not saved.');return;}closeModal();render();showToast('Integration disconnected');});
    }
    function applyIntegrationSearch(){const query=(state.integrationSearch||'').toLowerCase();document.querySelectorAll('[data-integration-card]').forEach(card=>{const app=state.integrations.find(item=>item.id===card.dataset.integrationCard);if(!app){card.hidden=true;return;}const categoryOk=state.integrationTab==='All'||app.category===state.integrationTab;const queryOk=`${app.name} ${app.description} ${app.category} ${app.costLabel||''} ${app.costNote||''}`.toLowerCase().includes(query);card.hidden=!(categoryOk&&queryOk);});const empty=document.querySelector('#integrationGrid .notification-empty');const visible=[...document.querySelectorAll('[data-integration-card]')].some(card=>!card.hidden);if(!visible&&!empty){const node=document.createElement('div');node.className='notification-empty';node.style.gridColumn='1/-1';node.innerHTML=`<span class="empty-mark">${icon('search',18)}</span><strong>${translateText('No integrations found')}</strong>`;document.getElementById('integrationGrid').appendChild(node);}else if(visible&&empty)empty.remove();}

    function render() {
      applyTheme();
      renderSidebar();
      document.getElementById('menuButton').innerHTML = icon('menu',17);
      const activeWorkspace = state.workspaces.find(item => item.id === state.activeWorkspace) || state.workspaces[0];
      const workspaceButton=document.getElementById('workspaceButton');
      workspaceButton.innerHTML = `${icon('grid',14)} ${escapeHtml(activeWorkspace?.name || 'Workspace')} ${desktopOffline?'':icon('arrow',12)}`;
      workspaceButton.disabled=desktopOffline;
      workspaceButton.title=desktopOffline?'The Offline edition uses one device-local workspace.':'Switch workspace';
      workspaceButton.setAttribute('aria-label',desktopOffline?`Device-local workspace: ${activeWorkspace?.name||'Workspace'}`:'Switch workspace');
      const notificationButton=document.getElementById('notificationButton');
      const unreadCount=unreadNotificationCount();
      notificationButton.innerHTML = `${icon('bell',16)}${unreadCount?`<span class="top-notification-count"><span>${unreadCount>9?'9+':unreadCount}</span></span>`:''}`;
      notificationButton.setAttribute('aria-label',unreadCount?`Notifications, ${unreadCount} unread`:'Notifications');
      notificationButton.title=unreadCount?`${unreadCount} unread notifications`:'Notifications';
      document.getElementById('helpButton').innerHTML = icon('help',16);
      const views = { overview:overviewView, agent:agentView, radar:radarView, feed:feedView, market:marketView, brand:brandView, inbox:inboxView, notifications:notificationsView, reports:reportsView, business:businessView, integrations:integrationsView, settings:settingsView };
      if (activeLeafletMap) { try { activeLeafletMap.remove(); } catch (_) {} activeLeafletMap = null; }
      document.getElementById('content').innerHTML = (views[state.view] || overviewView)();
      const current = nav.find(x=>x.id===state.view);
      document.getElementById('crumbTitle').textContent = current ? current.label : 'Command center';
      bindInteractions();
      applyLanguage();
      if(state.view==='integrations') applyIntegrationSearch();
      if (state.view === 'overview' || state.view === 'radar') setTimeout(initMap, 0);
    }
    function initMap() {
      const el = document.getElementById('gisMap');
      if (!el || el.dataset.ready) return;
      if (typeof L === 'undefined') {
        if (window.BrandUpDesktop?.isAvailable) {
          el.dataset.ready = 'offline';
          el.innerHTML = '<div class="desktop-map-offline"><strong>Offline map data is not installed</strong><span>BrandUp remains fully local. Add an optional regional map-data pack to enable maps without internet.</span></div>';
        }
        return;
      }
      el.dataset.ready = '1';
      const map = L.map(el, { zoomControl: true, attributionControl: true, scrollWheelZoom: false }).setView([36.7525, 3.0420], state.view === 'overview' ? 14 : 14);
      activeLeafletMap = map;
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>' }).addTo(map);
      const pin = (kind) => L.divIcon({ className:'', html:`<div class="map-pin ${kind}"></div>`, iconSize: kind==='you'?[26,26]:[18,18], iconAnchor: kind==='you'?[13,13]:[9,9], popupAnchor:[0,-10] });
      const places = [
        { name:'Your business', lat:36.7525, lng:3.0420, kind:'you', detail:'Your location · Centre district' },
        { name:'Café Atlas', lat:36.7568, lng:3.0513, kind:'high', detail:'High activity · +8% this week' },
        { name:'Le Jardin', lat:36.7578, lng:3.0323, kind:'watch', detail:'Profile change · 6 new photos' },
        { name:'Kawa Studio', lat:36.7479, lng:3.0338, kind:'positive', detail:'Positive movement · +2% this week' },
        { name:'Moka House', lat:36.7444, lng:3.0524, kind:'watch', detail:'Quiet week · no new activity' }
      ];
      places.forEach(place => L.marker([place.lat, place.lng], { icon:pin(place.kind) }).addTo(map).bindPopup(`<strong>${escapeHtml(place.name)}</strong><br><span style="font-size:12px">${escapeHtml(place.detail)}</span>`));
      L.circle([36.7525,3.0420], { radius: state.radarRadius==='2 km'?2000:state.radarRadius==='10 km'?10000:5000, color:'#153b76', weight:1, fillColor:'#f4cc43', fillOpacity:.07 }).addTo(map);
      setTimeout(() => { if (activeLeafletMap === map && map.getContainer().isConnected) map.invalidateSize(); }, 100);
    }
    function persistAgentData(){return writeDemoStores([{key:'brandup-agent-runs',value:state.agentRuns},{key:'brandup-agent-approvals',value:state.approvals},{key:'brandup-agent-memory',value:state.memories},{key:'brandup-agent-conversations',value:state.conversations},{key:'brandup-agent-deliverables',value:state.deliverables}]);}
    function persistBusinessData(){return writeDemoStores([{key:'brandup-demo-business',value:state.business},{key:'brandup-demo-branches',value:state.branches},{key:'brandup-demo-team',value:state.team},{key:'brandup-onboarding-done',value:state.onboardingDone},{key:'brandup-demo-workspaces',value:state.workspaces},{key:'brandup-active-workspace',value:state.activeWorkspace},{key:'brandup-demo-account',value:state.accountProfile}]);}
    let workspaceSwitchInProgress = false;
    function openWorkspaceSwitcher(){
      if(desktopOffline){showToast('The Offline edition uses one device-local workspace. Multiple shared workspaces require a connected edition.');return;}
      if(workspaceSwitchInProgress){showToast('Your workspace is changing. The selector will be available when loading finishes.');return;}
      if(window.BrandUpAI?.mode==='backend'&&window.BRANDUP_CONFIG?.workspaceHydrated!==true){showToast('Your workspace is still loading. Please try again in a moment.');return;}
      document.getElementById('modalTitle').textContent=translateText('Switch workspace');
      document.getElementById('modalBody').innerHTML=`<p>${translateText('Select a workspace')}</p><div class="workspace-switch-list">${state.workspaces.map(w=>`<button class="workspace-switch-option ${w.id===state.activeWorkspace?'active':''}" data-workspace-pick="${escapeHtml(w.id)}"><span class="workspace-switch-mark">${icon('building',16)}</span><span><strong>${escapeHtml(w.name)}</strong><small>${escapeHtml(w.subtitle)}</small></span><b>${w.id===state.activeWorkspace?'✓':''}</b></button>`).join('')}</div>`;
      openModal();
      document.querySelectorAll('[data-workspace-pick]').forEach(el=>el.addEventListener('click',async()=>{
        const workspaceId=el.dataset.workspacePick;
        if(window.BrandUpAI?.mode==='backend'){
          if(workspaceSwitchInProgress)return;
          workspaceSwitchInProgress=true;
          document.querySelectorAll('[data-workspace-pick]').forEach(option=>{option.disabled=true;});
          if(window.BRANDUP_CONFIG)window.BRANDUP_CONFIG.workspaceHydrated=false;
          try{
            const result=await window.BrandUpAI.switchWorkspace(workspaceId);
            state.activeWorkspace=result.activeWorkspaceId||workspaceId;
            closeModal();
            const fullyRefreshed=await hydrateBackendWorkspace();
            showToast(fullyRefreshed?'Workspace switched. Business data and permissions were refreshed.':'Workspace switched, but some data did not refresh. Review the warning and reload before continuing.');
          }catch(error){
            el.disabled=false;
            const reconciled=await hydrateBackendWorkspace();
            showToast(reconciled?'The workspace switch did not complete cleanly. BrandUp reloaded the server’s actual workspace state; check the workspace name before continuing.':'BrandUp could not confirm the workspace state. Refresh before making further changes.');
          }
          finally{workspaceSwitchInProgress=false;}
          return;
        }
        const previousWorkspace=state.activeWorkspace;state.activeWorkspace=workspaceId;if(!persistBusinessData()){state.activeWorkspace=previousWorkspace;showToast('Workspace switch could not be saved. Free local storage and try again.');return;}closeModal();render();showToast('Workspace switched for this demo.');
      }));
    }
    let runDetailsRequestId = 0;
    async function openRunDetails(id){
      const requestId = ++runDetailsRequestId;
      const run=state.agentRuns.find(item=>item.id===id);if(!run)return;
      let localDraftOutput='';
      if(run.draftId&&window.BrandUpDesktop?.isAvailable){
        try{const draft=await window.BrandUpDesktop.getDraft(run.draftId);localDraftOutput=draft?.body||'';}
        catch(error){showToast(error.message||'Could not read the saved offline draft.');}
      }
      if (requestId !== runDetailsRequestId) return;
      const agentOutput=run.output||backendAgentOutputs.get(id)||localDraftOutput;
      const safeStatus=['Queued','Running','Completed','Failed','Cancelled'].includes(run.status)?run.status:'Queued';
      const safeTitle=String(run.title??'Untitled task').slice(0,160);
      document.getElementById('modalTitle').textContent=translateText('Run details')+': '+safeTitle;
      const steps=Array.isArray(run.steps)?run.steps.filter(step=>typeof step==='string').slice(0,100):[];
      const tools=Array.isArray(run.tools)?run.tools.filter(tool=>typeof tool==='string').slice(0,100):[];
      const progressValue=Number(run.progress);
      const progress=Number.isFinite(progressValue)?Math.max(0,Math.min(100,progressValue)):0;
      const activeIndex=steps.length===0?-1:run.status==='Completed'?steps.length-1:Math.min(steps.length-1,Math.floor(progress/Math.max(1,100/steps.length)));
      document.getElementById('modalBody').innerHTML=`<div class="run-detail-head"><span class="run-status-text ${safeStatus.toLowerCase()}">${escapeHtml(run.status)}</span><span>${escapeHtml(run.when)}</span></div><p>${escapeHtml(run.summary)}</p>${agentOutput?`<section class="panel" style="margin:12px 0"><div class="panel-head"><div><h3>Agent response</h3><p>${desktopOffline?'Saved in the encrypted device-local workspace.':"Saved in this workspace's Agent run history."}</p></div></div><div class="panel-body"><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:inherit">${escapeHtml(agentOutput)}</pre></div></section>`:''}<h3 class="subsection-title">Execution steps</h3><div class="timeline">${steps.map((step,i)=>`<div class="timeline-item"><span class="timeline-dot ${i<activeIndex?'done':i===activeIndex&&run.status==='Running'?'current':''}"></span><div><strong>${escapeHtml(step)}</strong><span>${i<activeIndex||run.status==='Completed'?'Completed':i===activeIndex&&run.status==='Running'?'In progress':'Waiting'}</span></div></div>`).join('')}</div><h3 class="subsection-title">Tool execution</h3><div class="tool-trace-list">${tools.map((tool,i)=>`<div class="tool-trace-row"><span class="tool-trace-number">0${i+1}</span><div><strong>${escapeHtml(tool)}</strong><small>${desktopOffline?'Local capability · deterministic result':'Demo trace · structured result recorded'}</small></div><span class="status-chip">Logged</span></div>`).join('')}</div><div class="run-detail-actions">${!desktopOffline&&run.status==='Queued'?`<button class="primary-button" data-run-action="start" data-run-id="${escapeHtml(run.id)}">Start</button><button class="quiet-button" data-run-action="cancel" data-run-id="${escapeHtml(run.id)}">Cancel</button>`:''}${!desktopOffline&&run.status==='Running'?`<button class="primary-button" data-run-action="advance" data-run-id="${escapeHtml(run.id)}">Advance demo</button><button class="quiet-button" data-run-action="cancel" data-run-id="${escapeHtml(run.id)}">Cancel</button>`:''}${!desktopOffline&&['Cancelled','Failed','Completed'].includes(run.status)?`<button class="primary-button" data-run-action="retry" data-run-id="${escapeHtml(run.id)}">Retry</button>`:''}</div>`;
      openModal();
      document.querySelectorAll('[data-run-action]').forEach(el=>el.addEventListener('click',()=>{updateAgentRun(el.dataset.runId,el.dataset.runAction);openRunDetails(el.dataset.runId);render();}));
    }
    function updateAgentRun(id,action){
      if(desktopOffline){showToast('Offline Agent briefs are completed synchronously. Simulated queue controls are unavailable.');return;}
      const run=state.agentRuns.find(item=>item.id===id);if(!run)return;
      if(action==='start'){run.status='Running';run.progress=Math.max(20,run.progress||0);run.when='Just now';}
      if(action==='advance'){
        run.progress=Math.min(100,(run.progress||0)+25);
        if(run.progress>=100){run.status='Completed';run.when='Just now';state.deliverables.unshift({id:'del-'+Date.now(),name:run.deliverable||run.title,type:'Agent output',date:'Just now',size:'Demo file'});}
        else run.status='Running';
      }
      if(action==='cancel'){run.status='Cancelled';run.when='Just now';}
      if(action==='retry'){const retry={...run,id:'run-'+Date.now(),status:'Queued',progress:0,when:'Just queued',summary:'Retry queued from the previous run'};state.agentRuns.unshift(retry);}
      const saved=persistAgentData();showToast(saved?(action==='cancel'?'Task cancelled':action==='retry'?'Task restarted':action==='advance'&&run.status==='Completed'?'Demo run completed':'Task state updated.'):'Task changed for this session but could not be saved. Free local storage before continuing.');
    }
    function updateApproval(id,choice){if(desktopOffline){showToast('External approvals are unavailable in the Offline edition.');return;}if(!['approve','reject'].includes(choice))return;const item=state.approvals.find(a=>a.id===id);if(!item||item.status!=='Pending')return;const previous=item.status;item.status=choice==='approve'?'Approved':'Rejected';const saved=persistAgentData();if(!saved)item.status=previous;render();showToast(saved?'Approval recorded':'Approval decision could not be saved. Try again after freeing local storage.');}
    function openConversation(id){const c=state.conversations.find(item=>item.id===id);if(!c)return;document.getElementById('modalTitle').textContent=c.title;document.getElementById('modalBody').innerHTML=`<p>${escapeHtml(c.preview)}</p><p>${desktopOffline?'This conversation is stored in the encrypted local workspace. Resume it by bringing its topic back into the Agent composer.':'This saved thread is a local demo record. Resume it by bringing its topic back into the Agent composer.'}</p><div class="run-detail-actions"><button class="primary-button" data-conversation-resume="${escapeHtml(c.id)}">Resume in composer</button></div>`;openModal();document.querySelector('[data-conversation-resume]').addEventListener('click',()=>{state.agentDraft=c.preview.replace(/…$/,'');state.agentTab='overview';state.view='agent';closeModal();render();});}
    function safeDownloadFilename(value){
      const raw=String(value||'').normalize('NFKC').replace(/[\u0000-\u001f\u007f<>:\"/\\|?*]/g,' ').replace(/[. ]+$/g,'').trim();
      let stem=raw.replace(/\s+/g,' ').slice(0,100)||'brandup-draft';
      if(/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(stem.split('.')[0]))stem='brandup-'+stem;
      return stem+'.txt';
    }
    async function downloadDemoFile(id){const item=state.deliverables.find(d=>d.id===id);if(!item)return;if(desktopOffline&&(!item.draftId||!window.BrandUpDesktop?.isAvailable)){showToast('This is not a saved local draft. Only drafts created by the Offline Agent can be exported.');return;}let content;if(item.draftId&&window.BrandUpDesktop?.isAvailable){try{const draft=await window.BrandUpDesktop.getDraft(item.draftId);content=draft?.body;}catch(error){showToast(error.message||'Could not read the saved offline draft.');return;}if(!content){showToast('The saved offline draft could not be found.');return;}}else{content=`BrandUp demo deliverable\n\n${item.name}\nType: ${item.type}\nDate: ${item.date}\n\nThis is sample content generated by the frontend-only demonstration. No live agent or backend is connected.`;}const blob=new Blob([content],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=safeDownloadFilename(item.name||'brandup-demo');document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast(item.draftId?'Offline campaign brief exported':'Demo export generated');}
    function openLocationForm(){
      document.getElementById('modalTitle').textContent=translateText('Add location');
      document.getElementById('modalBody').innerHTML=`<form id="newLocationForm" class="form-grid"><label class="form-field wide"><span>Location name</span><input class="form-control" name="name" required placeholder="e.g. Downtown branch"/></label><label class="form-field wide"><span>Address</span><input class="form-control" name="address" required placeholder="Street and district"/></label><label class="form-field wide"><span>City</span><input class="form-control" name="city" required value="${escapeHtml(state.business.city)}"/></label><div class="form-actions wide"><span class="form-help">Saved to this workspace.</span><button class="primary-button" type="submit">Save location</button></div></form>`;
      openModal();
      applyLanguage();
      const locationForm=document.getElementById('newLocationForm');if(locationForm)bindSingleFlightSubmit(locationForm,async e=>{e.preventDefault();if(!backendWorkspaceReady())return;const data=new FormData(e.currentTarget);const location={name:String(data.get('name')).trim(),addressLine:String(data.get('address')).trim(),city:String(data.get('city')).trim(),countryCode:'DZ',timezone:state.business.timezone||'Africa/Algiers'};if(window.BrandUpAI?.mode==='backend'){try{await window.BrandUpAI.createLocation(location);await loadBackendLocations();state.onboardingDone.location=true;closeModal();render();showToast('Location saved to the workspace.');}catch(error){showToast(error.message||'Could not save location.');}return;}const previousBranches=state.branches.slice(),previousDone=state.onboardingDone.location;state.branches.push({id:'loc-'+Date.now(),name:location.name,address:location.addressLine,city:location.city,status:'Active branch'});state.onboardingDone.location=true;if(!persistBusinessData()){state.branches=previousBranches;state.onboardingDone.location=previousDone;showToast('Location could not be saved. Your form is still open; free local storage and retry.');return;}closeModal();render();showToast('Location added');});
    }

    function bindInteractions() {
      // Make clickable non-button cards reachable and operable with a keyboard.
      document.querySelectorAll('#content [data-nav], #content [data-action], #content [data-competitor], #content [data-thread]').forEach(el=>{
        if(!['BUTTON','A','INPUT','SELECT','TEXTAREA'].includes(el.tagName)){el.setAttribute('role','button');if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','0');}
      });
      const contentRoot=document.getElementById('content');
      if(contentRoot&&!contentRoot.dataset.keyboardActivationBound){
        contentRoot.dataset.keyboardActivationBound='true';
        contentRoot.addEventListener('keydown',event=>{
          if(event.key!=='Enter'&&event.key!==' ')return;
          const target=event.target.closest('[data-nav], [data-action], [data-competitor], [data-thread]');
          if(!target||!contentRoot.contains(target)||['BUTTON','A','INPUT','SELECT','TEXTAREA'].includes(target.tagName))return;
          event.preventDefault();target.click();
        });
      }
      document.querySelectorAll('[data-auth-logout]').forEach(el => el.addEventListener('click', async () => {try{if(window.BrandUpAI?.mode==='backend')await window.BrandUpAI.signOut();}catch(_){}try{localStateStorage.removeItem('brandup-demo-auth');}catch(_){}try{['brandup-demo-auth','brandup-backend-csrf','brandup-backend-session'].forEach(k=>sessionStorage.removeItem(k));}catch(_){}window.location.replace('auth/login.html');}));
      document.querySelectorAll('[data-desktop-close]').forEach(el => el.addEventListener('click', async () => {try{await window.__TAURI__?.window?.getCurrentWindow?.().close();}catch(_){showToast('BrandUp could not close safely. Your local workspace remains open.');}}));
      document.querySelectorAll('#content [data-nav]').forEach(el => el.addEventListener('click', () => { state.view = el.dataset.nav; closeSidebar(); render(); }));
      document.querySelectorAll('[data-theme-choice]').forEach(el => el.addEventListener('click', () => {const selectedTheme = el.dataset.themeChoice;if (!['light','brand-dark','ocean-light','ocean-dark','grove-light','forest-dark'].includes(selectedTheme)) return;const previous={theme:state.theme,appearanceMode:state.appearanceMode};const previousStoredTheme=localStateStorage.getItem('brandup-theme'),previousStoredMode=localStateStorage.getItem('brandup-display-mode');state.theme = selectedTheme;state.appearanceMode = legacyDarkThemes.includes(selectedTheme) ? 'dark' : 'light';try { localStateStorage.setItem('brandup-theme', state.theme); localStateStorage.setItem('brandup-display-mode', state.appearanceMode); } catch (_) {state.theme=previous.theme;state.appearanceMode=previous.appearanceMode;try{if(previousStoredTheme===null)localStateStorage.removeItem('brandup-theme');else localStateStorage.setItem('brandup-theme',previousStoredTheme);if(previousStoredMode===null)localStateStorage.removeItem('brandup-display-mode');else localStateStorage.setItem('brandup-display-mode',previousStoredMode);}catch(__){}notifyLocalStorageFailure();}render();}));
      document.querySelectorAll('[data-agent-tab]').forEach(el=>el.addEventListener('click',()=>{state.agentTab=el.dataset.agentTab;render();}));
      document.querySelectorAll('[data-business-tab]').forEach(el=>el.addEventListener('click',()=>{state.businessTab=el.dataset.businessTab;render();}));
      document.querySelectorAll('[data-agent-prompt]').forEach(el=>el.addEventListener('click',()=>{const input=document.getElementById('agentInput');if(input){input.value=el.dataset.agentPrompt;input.focus();}else{state.agentTab='overview';render();const next=document.getElementById('agentInput');if(next){next.value=el.dataset.agentPrompt;next.focus();}}}));
      const taskForm=document.getElementById('agentTaskForm');if(taskForm)taskForm.addEventListener('submit',e=>{e.preventDefault();runAgent(e.submitter || taskForm.querySelector('[type=submit]'));});
      document.querySelectorAll('[data-run-details]').forEach(el=>el.addEventListener('click',()=>openRunDetails(el.dataset.runDetails)));
      document.querySelectorAll('[data-run-action]').forEach(el=>el.addEventListener('click',()=>{updateAgentRun(el.dataset.runId,el.dataset.runAction);render();}));
      document.querySelectorAll('#content [data-approval-choice]').forEach(el=>el.addEventListener('click',()=>updateApproval(el.dataset.approvalId,el.dataset.approvalChoice)));
      document.querySelectorAll('[data-approval-review]').forEach(el=>el.addEventListener('click',()=>{const a=state.approvals.find(item=>item.id===el.dataset.approvalReview);if(!a)return;document.getElementById('modalTitle').textContent=a.title;document.getElementById('modalBody').innerHTML=`<span class="eyebrow">${escapeHtml(a.kind)}</span><p><strong>${escapeHtml(a.requested)}</strong></p><p>${desktopOffline?'This is an illustrative sample approval record. The Offline edition does not support provider approvals or external delivery.':'This item is a frontend demonstration. Review the recommendation, then approve or reject it. No message will be sent and no external channel is connected.'}</p><div class="run-detail-actions"><button class="primary-button" data-approval-choice="approve" data-approval-id="${escapeHtml(a.id)}" ${desktopOffline?'disabled':''}>Approve</button><button class="quiet-button" data-approval-choice="reject" data-approval-id="${escapeHtml(a.id)}" ${desktopOffline?'disabled':''}>Reject</button></div>`;openModal();document.querySelectorAll('#modalBody [data-approval-choice]').forEach(btn=>btn.addEventListener('click',()=>{updateApproval(btn.dataset.approvalId,btn.dataset.approvalChoice);closeModal();}));}));
      const memoryForm=document.getElementById('memoryForm');if(memoryForm)bindSingleFlightSubmit(memoryForm,e=>{e.preventDefault();const input=memoryForm.elements.memory;const text=input.value.trim();if(!text)return;const previous=state.memories.slice();state.memories.unshift({id:'mem-'+Date.now(),text,source:'Added just now'});if(!persistAgentData()){state.memories=previous;render();showToast('Memory was not saved. Free local storage and try again.');return;}render();showToast('Memory saved');});
      document.querySelectorAll('[data-memory-remove]').forEach(el=>el.addEventListener('click',()=>{const previous=state.memories;state.memories=state.memories.filter(m=>m.id!==el.dataset.memoryRemove);if(!persistAgentData()){state.memories=previous;showToast('Memory could not be removed from storage. Try again after freeing space.');}render();}));
      document.querySelectorAll('[data-agent-context-reviewed]').forEach(el=>el.addEventListener('click',()=>{const previous=state.onboardingDone.context;state.onboardingDone.context=true;const saved=persistBusinessData();if(!saved)state.onboardingDone.context=previous;render();showToast(saved?'Agent context reviewed':'The review status could not be saved. Try again after freeing local storage.');}));
      document.querySelectorAll('[data-conversation-open]').forEach(el=>el.addEventListener('click',()=>openConversation(el.dataset.conversationOpen)));
      document.querySelectorAll('[data-conversation-save]').forEach(el=>el.addEventListener('click',()=>{const previous=state.conversations.slice();state.conversations.unshift({id:'conv-'+Date.now(),title:'New Agent session',preview:'A saved demo conversation ready to continue.',when:'Just now',saved:true});const saved=persistAgentData();if(!saved)state.conversations=previous;render();showToast(saved?'Conversation saved locally':'Conversation could not be saved. Free local storage and try again.');}));
      document.querySelectorAll('[data-deliverable-download]').forEach(el=>el.addEventListener('click',()=>downloadDemoFile(el.dataset.deliverableDownload)));
      document.querySelectorAll('[data-open-workspace-switcher]').forEach(el=>el.addEventListener('click',openWorkspaceSwitcher));
      document.querySelectorAll('[data-onboarding-action]').forEach(el=>el.addEventListener('click',()=>{
        const step=el.dataset.onboardingAction;
        if(step==='context'){state.view='agent';state.agentTab='memory';render();showToast('Review the Agent memory and business context.');return;}
        const targetTab=el.dataset.onboardingTab;
        if(!['business','locations','team','account'].includes(targetTab))return;
        state.view='business';state.businessTab=targetTab;render();
        window.requestAnimationFrame(()=>{
          const destinationSelector={business:'#businessProfileForm',locations:'.locations-panel',team:'#inviteTeamForm',account:'#accountProfileForm'}[targetTab];
          const destination=document.querySelector(destinationSelector);
          const section=destination?.closest('.panel')||destination;
          if(section)section.scrollIntoView({block:'start',behavior:'smooth'});
          const focusTarget=targetTab==='locations'?document.querySelector('.locations-panel [data-open-location-form]'):targetTab==='team'?document.querySelector('#inviteTeamForm input'):destination;
          if(focusTarget&&typeof focusTarget.focus==='function')focusTarget.focus({preventScroll:true});
        });
      }));
      const businessForm=document.getElementById('businessProfileForm');if(businessForm)bindSingleFlightSubmit(businessForm,async e=>{e.preventDefault();if(!backendWorkspaceReady())return;const data=new FormData(businessForm);const patch={name:String(data.get('name')||'').trim(),category:String(data.get('category')||''),website:String(data.get('website')||'').trim()||null,email:String(data.get('email')||'').trim()||null,phone:String(data.get('phone')||'').trim()||null,description:String(data.get('description')||''),timezone:String(data.get('timezone')||'UTC')};if(window.BrandUpAI?.mode==='backend'){const submit=businessForm.querySelector('[type=submit]');if(submit){submit.disabled=true;submit.textContent='Saving…';}let profileSaved=false;try{const saved=await window.BrandUpAI.saveBusiness(patch);profileSaved=true;state.business={...state.business,...saved};const countryText=String(data.get('country')||'').trim();const countryMap={'algeria':'DZ','dz':'DZ','france':'FR','fr':'FR','tunisia':'TN','tn':'TN','morocco':'MA','ma':'MA','united states':'US','usa':'US','us':'US','united kingdom':'GB','uk':'GB','gb':'GB','canada':'CA','ca':'CA'};const countryCode=countryMap[countryText.toLowerCase()]||(/^[a-z]{2}$/i.test(countryText)?countryText.toUpperCase():null);const primary=state.branches.find(location=>location.status==='Primary')||state.branches[0];const locationPatch={addressLine:String(data.get('address')||'').trim()||null,city:String(data.get('city')||'').trim()||null,phone:patch.phone,countryCode:countryCode||primary?.countryCode||'DZ',timezone:patch.timezone};if(primary?.id){await window.BrandUpAI.updateLocation(primary.id,locationPatch);}else{await window.BrandUpAI.createLocation({name:'Main location',...locationPatch,isPrimary:true});}await loadBackendLocations();state.onboardingDone.profile=true;render();showToast('Business profile and primary location saved to the workspace.');}catch(error){showToast(profileSaved?'Business profile saved, but primary location details could not be saved. Please retry the location update.':(error.message||'Could not save business profile.'));}finally{if(submit){submit.disabled=false;submit.textContent='Save business profile';}}return;}const previousBusiness={...state.business},previousDone=state.onboardingDone.profile,previousWorkspaces=state.workspaces.map(workspace=>({...workspace}));for(const key of Object.keys(state.business)){if(data.has(key))state.business[key]=String(data.get(key)).trim();}state.onboardingDone.profile=true;const active=state.workspaces.find(w=>w.id===state.activeWorkspace);if(active&&state.activeWorkspace==='ws-1')active.name=state.business.name;if(!persistBusinessData()){state.business=previousBusiness;state.onboardingDone.profile=previousDone;state.workspaces=previousWorkspaces;showToast('Business profile was not saved. Your changes were reverted; free local storage and try again.');return;}render();showToast('Business profile saved');});
      const inviteForm=document.getElementById('inviteTeamForm');if(inviteForm)bindSingleFlightSubmit(inviteForm,async e=>{e.preventDefault();if(!backendWorkspaceReady())return;const data=new FormData(inviteForm);const name=String(data.get('name')).trim(),email=String(data.get('email')).trim();if(!name||!email)return;const uiRole=String(data.get('role'));const role=uiRole==='Marketing manager'?'admin':uiRole.toLowerCase();if(window.BrandUpAI?.mode==='backend'){try{const invite=await window.BrandUpAI.inviteMember({email,role});state.onboardingDone.team=true;await loadBackendTeam();render();document.getElementById('modalTitle').textContent='Demo invitation token';document.getElementById('modalBody').innerHTML=`<p>${escapeHtml(invite.email)} was invited as ${escapeHtml(uiRole)}. No email was sent in this demo.</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(invite.inviteToken||'Token unavailable')}</pre><button class="primary-button" id="copyInviteToken">Copy invitation token</button>`;openModal();document.getElementById('copyInviteToken')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(invite.inviteToken||'');showToast('Invitation token copied.');}catch(_){showToast('Clipboard is unavailable; select and copy the token manually.');}});showToast('Invitation created. Share the token manually for this demo.');}catch(error){showToast(error.message||'Could not create invitation.');}return;}const previousTeam=state.team.slice(),previousDone=state.onboardingDone.team;state.team.push({id:'team-'+Date.now(),name,email,role:uiRole,status:desktopOffline?'Local contact':'Invited',initials:initials(name)});state.onboardingDone.team=true;if(!persistBusinessData()){state.team=previousTeam;state.onboardingDone.team=previousDone;showToast('Contact could not be saved. Free local storage and retry.');return;}render();showToast(desktopOffline?'Local contact added; no invitation was sent.':'Invitation added to demo team');});
      document.querySelectorAll('[data-team-role]').forEach(el=>el.addEventListener('change',async()=>{const member=state.team.find(m=>m.id===el.dataset.teamRole);if(member){if(window.BrandUpAI?.mode==='backend'){const role=el.value==='Marketing manager'?'admin':el.value.toLowerCase();try{await window.BrandUpAI.updateMemberRole(member.id,role);await loadBackendTeam();render();showToast('Team role updated on the backend.');}catch(error){showToast(error.message||'Could not update team role.');render();}return;}const previousRole=member.role;member.role=el.value;if(!persistBusinessData()){member.role=previousRole;el.value=previousRole;showToast('Role change could not be saved. Try again after freeing local storage.');return;}showToast('Team role updated');}}));
      const passwordForm=document.getElementById('passwordChangeForm');if(passwordForm)bindSingleFlightSubmit(passwordForm,async e=>{e.preventDefault();const data=new FormData(passwordForm),current=String(data.get('current')||''),next=String(data.get('next')||''),confirm=String(data.get('confirm')||'');if(next!==confirm){showToast('New passwords do not match.');passwordForm.elements.confirm.focus();return;}if(next.length<(window.BrandUpAI?.mode==='backend'?12:8)||next.length>128){showToast(window.BrandUpAI?.mode==='backend'?'Use a password between 12 and 128 characters.':'Use at least 8 characters.');return;}if(window.BrandUpAI?.mode==='backend'){const submit=passwordForm.querySelector('[type=submit]');if(submit){submit.disabled=true;submit.textContent='Updating…';}try{const result=await window.BrandUpAI.changePassword({currentPassword:current,newPassword:next});if(result.csrfToken)sessionStorage.setItem('brandup-backend-csrf',result.csrfToken);passwordForm.reset();await loadBackendSessions();render();showToast('Password changed. Other sessions were revoked. Use the new password next time.');}catch(error){showToast(error.message||'Could not change your password. Check the current password.');}finally{if(submit){submit.disabled=false;submit.textContent='Update password';}}return;}if(current!=='[local demo credential removed from hosted release]'){showToast('The current local demo password is incorrect.');passwordForm.elements.current.focus();return;}passwordForm.reset();showToast('Password update preview completed. The local demo password remains unchanged.');});
      document.querySelectorAll('[data-revoke-session]').forEach(el=>el.addEventListener('click',async()=>{try{await window.BrandUpAI.revokeSession(el.dataset.revokeSession);await loadBackendSessions();render();showToast('Session revoked.');}catch(error){showToast(error.message||'Could not revoke this session.');}}));
      document.querySelectorAll('[data-location-remove]').forEach(el=>el.addEventListener('click',async()=>{if(window.BrandUpAI?.mode==='backend'){try{await window.BrandUpAI.removeLocation(el.dataset.locationRemove);await loadBackendLocations();render();showToast('Location removed.');}catch(error){showToast(error.message||'Could not remove location.');}return;}const previousBranches=state.branches;state.branches=state.branches.filter(b=>b.id!==el.dataset.locationRemove);if(!persistBusinessData()){state.branches=previousBranches;showToast('Location could not be removed from storage. Try again after freeing space.');}render();}));
      document.querySelectorAll('[data-open-location-form]').forEach(el=>el.addEventListener('click',openLocationForm));
      const accountForm=document.getElementById('accountProfileForm');if(accountForm)bindSingleFlightSubmit(accountForm,async e=>{e.preventDefault();const data=new FormData(accountForm);const name=String(data.get('name')).trim();if(window.BrandUpAI?.mode==='backend'){try{const updated=await window.BrandUpAI.updateUserProfile({displayName:name});state.accountProfile.name=updated.displayName;const lang=String(data.get('language'));if(['en','fr','ar'].includes(lang)){state.language=lang;state.accountProfile.language=lang;try{localStateStorage.setItem('brandup-language',lang);}catch(_){}}render();showToast('Account profile saved to the backend.');}catch(error){showToast(error.message||'Could not save account profile.');}return;}const previousProfile={...state.accountProfile},previousLanguage=state.language;state.accountProfile.name=name;state.accountProfile.email=String(data.get('email')).trim();const lang=String(data.get('language'));if(['en','fr','ar'].includes(lang)){state.language=lang;state.accountProfile.language=lang;}if(!persistBusinessData()){state.accountProfile=previousProfile;state.language=previousLanguage;render();showToast('Account details could not be saved. Your changes were reverted.');return;}if(['en','fr','ar'].includes(lang)){try{localStateStorage.setItem('brandup-language',lang);}catch(_){}}render();showToast('Account details saved');});
      document.querySelectorAll('[data-feed-filter]').forEach(el => el.addEventListener('click', () => { state.feedFilter = el.dataset.feedFilter; render(); }));
      document.querySelectorAll('[data-brand-tab]').forEach(el => el.addEventListener('click', () => { state.brandTab = el.dataset.brandTab; render(); }));
      document.querySelectorAll('[data-brand-field]').forEach(el => {
        const update = () => { const key=el.dataset.brandField; if(!key)return; state.brandProfile[key]=el.value; state.brandProfile=window.BrandUpBrandStudio.normalizeProfile(state.brandProfile); updateBrandPreview(); };
        el.addEventListener('input',update);el.addEventListener('change',update);
      });
      document.querySelectorAll('[data-brand-tone]').forEach(el=>el.addEventListener('change',()=>{state.brandProfile.tones=[...document.querySelectorAll('[data-brand-tone]:checked')].map(input=>input.dataset.brandTone);}));
      document.querySelectorAll('[data-brand-palette]').forEach(el=>el.addEventListener('click',()=>{state.brandProfile=window.BrandUpBrandStudio.applyPalette(state.brandProfile,el.dataset.brandPalette);render();}));
      document.querySelectorAll('[data-brand-save]').forEach(el=>el.addEventListener('click',()=>{state.brandProfile=window.BrandUpBrandStudio.normalizeProfile(state.brandProfile);const saved=writeDemoStore('brandup-brand-profile',state.brandProfile);showToast(saved?'Brand profile saved on this device':'Brand profile could not be saved. Free local storage and try again.');}));
      document.querySelectorAll('[data-brand-agent]').forEach(el=>el.addEventListener('click',()=>{const p=window.BrandUpBrandStudio.normalizeProfile(state.brandProfile);const saved=writeDemoStore('brandup-brand-profile',p);state.agentDraft=`Develop a practical brand strategy using this saved brand profile. Business: ${p.name}. Industry: ${p.industry}. Market: ${p.location}. Audience: ${p.audience}. Offer: ${p.offer}. Positioning: ${p.positioning}. Value proposition: ${p.valueProposition}. Tagline: ${p.tagline}. Differentiator: ${p.differentiation}. Archetype: ${p.archetype}. Voice: ${p.voiceDescription}. Keep recommendations grounded, culturally appropriate for Algeria, and clearly separate evidence from assumptions.`;state.view='agent';state.agentTab='overview';render();showToast(saved?'Brand profile loaded into the Agent composer':'Brand profile loaded for this session, but could not be saved on this device.');}));
      document.querySelectorAll('[data-brand-export]').forEach(el=>el.addEventListener('click',()=>exportBrandAsset(el.dataset.brandExport)));
      document.querySelectorAll('[data-thread]').forEach(el => el.addEventListener('click', () => { state.inboxThread = Number(el.dataset.thread); render(); }));
      document.querySelectorAll('[data-competitor]').forEach(el => el.addEventListener('click', () => openCompetitor(el.dataset.competitor)));
      const radius = document.getElementById('radiusSelect'); if (radius) radius.addEventListener('change', e => { state.radarRadius = e.target.value; showToast(`Monitoring radius updated to ${state.radarRadius}`); if (state.view==='radar') render(); });
      document.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', () => {if (el.dataset.action === 'agent-run') runAgent(el);else runAction(el.dataset.action, el.dataset.label);}));
      const agentInput = document.getElementById('agentInput'); if (agentInput) { agentInput.addEventListener('keydown', e => { if (e.key==='Enter' && !document.getElementById('agentTaskForm')) runAgent(); }); }
      document.querySelectorAll('[data-notification-filter]').forEach(el=>el.addEventListener('click',()=>{state.notificationFilter=el.dataset.notificationFilter;render();}));
      document.querySelectorAll('[data-notification-open]').forEach(el=>el.addEventListener('click',()=>openNotification(el.dataset.notificationOpen)));
      document.querySelectorAll('[data-notification-mark]').forEach(el=>el.addEventListener('click',()=>{const item=state.notifications.find(n=>n.id===el.dataset.notificationMark);if(!item)return;const previous=item.unread;item.unread=false;const saved=persistOpsData();if(!saved)item.unread=previous;render();showToast(saved?'Notification opened':'Notification opened, but its read status could not be saved.');}));
      document.querySelectorAll('[data-notification-delete]').forEach(el=>el.addEventListener('click',()=>{const previous=state.notifications;state.notifications=state.notifications.filter(n=>n.id!==el.dataset.notificationDelete);if(!persistOpsData()){state.notifications=previous;showToast('Notification could not be deleted from storage.');}render();}));
      document.querySelectorAll('[data-notifications-mark-all]').forEach(el=>el.addEventListener('click',()=>{const previous=state.notifications.map(item=>item.unread);state.notifications.forEach(n=>n.unread=false);const saved=persistOpsData();if(!saved)state.notifications.forEach((item,index)=>{item.unread=previous[index];});render();showToast(saved?'All notifications marked as read':'Read status could not be saved.');}));
      document.querySelectorAll('[data-notifications-clear-read]').forEach(el=>el.addEventListener('click',()=>{const previous=state.notifications;const before=state.notifications.length;state.notifications=state.notifications.filter(n=>n.unread);const saved=persistOpsData();if(!saved)state.notifications=previous;render();showToast(!saved?'Read notifications could not be cleared from storage.':before===state.notifications.length?'No read notifications to clear':'Read notifications cleared');}));
      document.querySelectorAll('[data-notification-pref]').forEach(el=>el.addEventListener('change',()=>{const key=el.dataset.notificationPref,previous=state.notificationPreferences[key];state.notificationPreferences[key]=el.checked;if(!persistOpsData()){state.notificationPreferences[key]=previous;el.checked=previous;showToast('Notification setting could not be saved.');}else showToast('Notification settings saved');syncSwitchState(el);}));
      document.querySelectorAll('[data-integration-filter]').forEach(el=>el.addEventListener('click',()=>{state.integrationTab=el.dataset.integrationFilter;render();}));
      const integrationSearch=document.getElementById('integrationSearch');if(integrationSearch)integrationSearch.addEventListener('input',()=>{state.integrationSearch=integrationSearch.value;applyIntegrationSearch();});
      document.querySelectorAll('[data-integration-open]').forEach(el=>el.addEventListener('click',()=>openIntegrationDialog(el.dataset.integrationOpen)));
      document.querySelectorAll('[data-notification-pref]').forEach(el=>syncSwitchState(el));
      document.querySelectorAll('[data-settings-tab]').forEach(el=>el.addEventListener('click',()=>{state.settingsTab=el.dataset.settingsTab;state.apiEditingId=null;render();}));
      document.querySelectorAll('[data-api-edit]').forEach(el=>el.addEventListener('click',()=>{state.apiEditingId=el.dataset.apiEdit;state.settingsTab='providers';render();}));
      document.querySelectorAll('[data-api-default]').forEach(el=>el.addEventListener('click',async()=>{
        if(!backendWorkspaceReady())return;
        if(window.BrandUpAI?.mode==='backend'){
          try{await window.BrandUpAI.setDefaultProvider(el.dataset.apiDefault);await loadBackendProviders();showToast('Default AI provider updated on the backend.');render();}
          catch(error){showToast(error.message||'Could not update the default provider.');}
          return;
        }
        const previousProfiles=state.apiProfiles;state.apiProfiles=state.apiProfiles.map(p=>({...p,isDefault:p.id===el.dataset.apiDefault}));if(!writeDemoStore('brandup-ai-api-profiles',state.apiProfiles)){state.apiProfiles=previousProfiles;render();showToast('Default provider was not changed because the setting could not be saved.');return;}render();showToast('Default provider profile updated locally');
      }));
      document.querySelectorAll('[data-api-remove]').forEach(el=>el.addEventListener('click',async()=>{
        if(!backendWorkspaceReady())return;
        if(window.BrandUpAI?.mode==='backend'){
          try{await window.BrandUpAI.removeProvider(el.dataset.apiRemove);if(state.apiEditingId===el.dataset.apiRemove)state.apiEditingId=null;await loadBackendProviders();render();showToast('Provider profile removed from the workspace.');}
          catch(error){showToast(error.message||'Could not remove provider profile.');}
          return;
        }
        const previousProfiles=state.apiProfiles,previousEditingId=state.apiEditingId;state.apiProfiles=state.apiProfiles.filter(p=>p.id!==el.dataset.apiRemove);if(state.apiEditingId===el.dataset.apiRemove)state.apiEditingId=null;if(state.apiProfiles.length&&!state.apiProfiles.some(p=>p.isDefault))state.apiProfiles[0].isDefault=true;if(!writeDemoStore('brandup-ai-api-profiles',state.apiProfiles)){state.apiProfiles=previousProfiles;state.apiEditingId=previousEditingId;render();showToast('Provider profile could not be removed because the change was not saved.');return;}render();showToast('Provider profile removed');
      }));
      document.querySelectorAll('[data-api-test]').forEach(el=>el.addEventListener('click',async()=>{
        if(!backendWorkspaceReady()||window.BrandUpAI?.mode!=='backend')return;
        el.disabled=true;const old=el.textContent;el.textContent='Testing…';
        try{const result=await window.BrandUpAI.testProvider(el.dataset.apiTest);showToast(`Connection successful: ${result.provider} · ${result.model}`);}
        catch(error){showToast(error.message||'Provider test failed. Check the key, model, region and quota.');}
        finally{el.disabled=false;el.textContent=old;}
      }));
      document.querySelectorAll('[data-api-cancel]').forEach(el=>el.addEventListener('click',()=>{state.apiEditingId=null;render();}));
      const apiForm=document.getElementById('apiProviderForm');
      if(apiForm)bindSingleFlightSubmit(apiForm,async event=>{
        event.preventDefault();
        const data=new FormData(apiForm);
        const name=String(data.get('name')||'').trim();
        const provider=String(data.get('provider')||state.apiProfiles.find(p=>p.id===state.apiEditingId)?.provider||'gemini').trim();
        const baseUrl=String(data.get('baseUrl')||'').trim();
        const model=String(data.get('model')||'').trim();
        const key=String(data.get('apiKey')||'');
        if(!name||!model){showToast('Complete the profile name and exact model identifier.');return;}
        if(!['gemini','qwen','deepseek'].includes(provider)){showToast('Unsupported provider.');return;}
        if(provider==='qwen'&&!baseUrl){showToast('Qwen requires the endpoint for your Alibaba Cloud region.');apiForm.elements.baseUrl.focus();return;}
        if(baseUrl){let parsed;try{parsed=new URL(baseUrl);}catch(_){showToast('Enter a valid provider URL.');apiForm.elements.baseUrl.focus();return;}
          if(!['https:','http:'].includes(parsed.protocol)||(parsed.protocol==='http:'&&!['localhost','127.0.0.1','[::1]'].includes(parsed.hostname))||parsed.username||parsed.password||parsed.search||parsed.hash){showToast('Use a clean HTTPS endpoint without credentials, query strings or fragments.');apiForm.elements.baseUrl.focus();return;}}
        const existing=state.apiProfiles.find(p=>p.id===state.apiEditingId);
        if(window.BrandUpAI?.mode==='backend'){
          const submit=apiForm.querySelector('[type=submit]');if(submit){submit.disabled=true;submit.textContent='Saving…';}
          try{
            let profileId=existing?.id;
            if(existing){
              await window.BrandUpAI.updateProvider(profileId,{display_name:name,model,base_url:baseUrl||undefined,is_default:data.has('isDefault')});
            }else{
              const created=await window.BrandUpAI.createProvider({display_name:name,provider,model,base_url:baseUrl||undefined});
              profileId=created.id;
            }
            if(key)await window.BrandUpAI.setCredential(profileId,key);
            if(!existing && data.has('isDefault'))await window.BrandUpAI.setDefaultProvider(profileId);
            await loadBackendProviders();state.apiEditingId=null;render();showToast('Provider profile saved securely on the backend.');
          }catch(error){showToast(error.message||'Could not save provider profile. Your API key was not saved in browser storage.');}
          finally{if(submit){submit.disabled=false;submit.textContent=existing?'Save changes':'Save profile';}}
          return;
        }
        if(!baseUrl){showToast('Enter an endpoint for this local-only profile.');return;}
        if(!existing && state.apiProfiles.length>=20){showToast('This demo supports up to 20 provider profiles.');return;}
        const previousProfiles=state.apiProfiles;const isDefault=data.has('isDefault')||!state.apiProfiles.length||!!existing?.isDefault;
        const profile={id:existing?.id||'provider-'+Date.now(),name,provider,baseUrl,model,isDefault,updatedAt:new Date().toISOString()};
        state.apiProfiles=state.apiProfiles.filter(p=>p.id!==profile.id).map(p=>({...p,isDefault:isDefault?false:p.isDefault}));
        if(isDefault)state.apiProfiles.forEach(p=>p.isDefault=false);
        state.apiProfiles.unshift(profile);if(!state.apiProfiles.some(p=>p.isDefault))state.apiProfiles[0].isDefault=true;
        if(!writeDemoStore('brandup-ai-api-profiles',state.apiProfiles)){state.apiProfiles=previousProfiles;showToast('Provider profile was not saved. Your previous configuration was restored.');return;}state.apiEditingId=null;render();showToast('Local demo profile saved. No API key was stored.');
      });
    }
    let agentRunInProgress = false;
    async function runAgent(triggerButton = null) {
      if (agentRunInProgress) return;
      if(!backendWorkspaceReady())return;
      const input=document.getElementById('agentInput');const query=input?.value.trim();if(!query){showToast('Enter a task first.');input?.focus();return;}
      const title=query.length>58?query.slice(0,55)+'…':query;
      const button = triggerButton || document.querySelector('#agentTaskForm [type=submit]');
      const originalButtonText = button?.textContent || '';
      agentRunInProgress = true;
      if (button) { button.disabled = true; button.setAttribute('aria-busy', 'true'); button.textContent = window.BrandUpDesktop?.isAvailable ? 'Preparing offline brief…' : 'Working…'; }
      if(window.BrandUpDesktop?.isAvailable){
        try{
          const brief=await window.BrandUpDesktop.generateBrief({task:query,businessName:state.business.name||'',businessCategory:state.business.category||''});
          const draft=await window.BrandUpDesktop.saveDraft({kind:'campaign',title:brief.title.slice(0,160),body:brief.body});
          const run={id:draft.id,draftId:draft.id,title:brief.title,status:'Completed',progress:100,when:'Just now',summary:'Native Rust offline planner · deterministic rules · no network',steps:brief.actionSteps,tools:['Rust offline campaign planner','Encrypted local draft database'],deliverable:brief.title};
          state.agentRuns.unshift(run);state.agentRuns=state.agentRuns.slice(0,25);
          state.deliverables.unshift({id:'offline-del-'+draft.id,name:brief.title,type:'Offline campaign brief',date:'Just now',size:`${brief.body.length.toLocaleString()} characters`,draftId:draft.id});
          state.deliverables=state.deliverables.slice(0,25);
          const historyAccepted = persistAgentData();
          let savedToHistory=historyAccepted;
          try{await window.BrandUpDesktop.flush();}catch(_){savedToHistory=false;}
          state.agentDraft='';state.agentTab='runs';render();
          showToast(savedToHistory?'Offline campaign brief created and saved in the encrypted local workspace.':'The brief is saved locally, but some Agent history changes still need to be saved. Keep BrandUp open and retry.');
        }catch(error){showToast(error.message||'The offline planner could not create or save this brief.');}
        finally{if(button?.isConnected){button.disabled=false;button.removeAttribute('aria-busy');button.textContent=originalButtonText;} agentRunInProgress=false;}
        return;
      }
      if(window.BrandUpAI?.mode==='backend'){
        try{
          const run=await window.BrandUpAI.createDemoRun({task:query,title},{idempotencyKey:`ui-${window.crypto?.randomUUID?.()||Date.now()}`});
          let output='';let executionMode='Deterministic no-AI fallback';let selectedProvider=null;
          try{
            const providerResult=await window.BrandUpAI.listProviders();
            const provider=(providerResult.items||[]).find(item=>item.default&&item.enabled&&item.credentialConfigured);
            if(provider){selectedProvider=provider;
              const primaryLocation=state.branches.find(location=>location.status==='Primary')||state.branches[0]||{};
              const businessContext=[state.business.name,state.business.category,primaryLocation.city,primaryLocation.countryCode].filter(Boolean).join(' · ');
              const generated=await window.BrandUpAI.generate({profile_id:provider.id,messages:[
                {role:'system',content:'You are BrandUp, a careful marketing operations assistant. Give useful, structured, realistic recommendations. Distinguish assumptions from facts. Do not claim external research or actions you did not perform. Never publish or contact anyone.'},
                {role:'user',content:`Business context: ${businessContext||'Business details have not been configured yet.'}. Description: ${state.business.description||'Not provided'}. User task: ${query}\n\nReturn a concise, actionable response with a clear recommendation, rationale, steps, suggested copy if relevant, and measurable KPIs.`}
              ],parameters:{temperature:0.35,max_output_tokens:1200}});
              output=generated.text||'';executionMode=`AI generation · ${provider.provider} · ${provider.model}`;
            }
          }catch(error){executionMode=`Deterministic fallback · AI provider unavailable (${error.code||error.message||'request failed'})`;
          }
          if(!output){
            executionMode='Deterministic no-AI fallback';selectedProvider=null;
            const brief=run.result?.campaignBrief||{};
            output=[`DEMO EXECUTION — ${executionMode}`,`Task: ${query}`,`Workspace context: ${state.business.name||'Workspace business'}.`,`Objective: ${brief.objective||query}`,`Recommended next steps:`, '1. Confirm the target audience and commercial objective.', '2. Validate the offer, available budget and delivery capacity.', '3. Prepare a draft and route it for human approval.', '4. Measure reach, qualified enquiries and conversion against a baseline.', '', 'This run used deterministic business logic. No external research, messages or publishing were performed.'].join('\n');
          }
          let outputPersisted=true;
          try{await window.BrandUpAI.saveRunOutput(run.id,{output,mode:selectedProvider?'ai':'deterministic-fallback',provider:selectedProvider?.provider||undefined,model:selectedProvider?.model||undefined});}
          catch(_){outputPersisted=false;}
          backendAgentOutputs.set(run.id,output);
          state.agentRuns.unshift({id:run.id,title:run.title||title,status:'Completed',progress:100,when:'Just now',summary:executionMode,steps:['Read persisted workspace business context','Execute campaign brief / provider generation','Return result for human review'],tools:['Business context','AI provider gateway or deterministic fallback','Structured output boundary'],deliverable:title+' result'});
          state.agentDraft='';state.agentTab='runs';render();openRunDetails(run.id);showToast(!outputPersisted?'Agent finished, but its response could not be saved to run history.':selectedProvider?'Agent generation completed and saved.':'Agent completed using the no-AI fallback.');
        }catch(error){showToast(error.message||'Agent run failed. Please check the backend session and business profile.');}
        finally{if(button?.isConnected){button.disabled=false;button.removeAttribute('aria-busy');button.textContent=originalButtonText;} agentRunInProgress=false;}
        return;
      }
      try{
        state.agentRuns.unshift({id:'run-'+Date.now(),title,status:'Queued',progress:0,when:'Just queued',summary:'Local demo task; no backend or AI provider is connected.',steps:['Read local demo context','Prepare a deterministic sample result','Return the result for your review'],tools:['Local business context','Deterministic demo builder'],deliverable:title+' result'});
        const historyAccepted = persistAgentData();state.agentDraft='';state.agentTab='runs';render();showToast(historyAccepted?'Task added to local demo queue':'Task is visible for this session but could not be saved. Free local storage and retry before closing.');
      }catch(error){showToast(error.message||'The demo task could not be added. Your input remains available; please retry.');}
      finally{if(button?.isConnected){button.disabled=false;button.removeAttribute('aria-busy');button.textContent=originalButtonText;}agentRunInProgress=false;}
    }

    function updateBrandPreview() {
      const preview=document.querySelector('[data-brand-preview]');if(!preview)return;
      const p=window.BrandUpBrandStudio.normalizeProfile(state.brandProfile);
      preview.style.setProperty('--brand-primary',p.primary);preview.style.setProperty('--brand-secondary',p.secondary);preview.style.setProperty('--brand-accent',p.accent);preview.style.setProperty('--brand-background',p.background);preview.style.setProperty('--brand-text',p.text);preview.style.setProperty('--brand-font',`'${p.font}'`);
      const set=(selector,value)=>{const node=document.querySelector(selector);if(node)node.textContent=value;};
      set('[data-brand-preview-mark]',window.BrandUpBrandStudio.initials(p.name));set('[data-brand-preview-name]',p.name);set('[data-brand-preview-tagline]',p.tagline||'Your brand promise appears here.');
      const textRatio=window.BrandUpBrandStudio.contrastRatio(p.text,p.background),primaryRatio=window.BrandUpBrandStudio.contrastRatio('#FFFFFF',p.primary);
      set('[data-brand-contrast-text]',`${textRatio.toFixed(2)}:1 · ${textRatio>=4.5?'Pass · AA':'Needs adjustment'}`);
      set('[data-brand-contrast-primary]',`${primaryRatio.toFixed(2)}:1 · ${primaryRatio>=4.5?'Pass · AA':'Needs adjustment'}`);
    }
    function exportBrandAsset(format) {
      const profile=window.BrandUpBrandStudio.normalizeProfile(state.brandProfile);const profileSaved=writeDemoStore('brandup-brand-profile',profile);
      let contents,type,filename,message;
      if(format==='svg'){contents=window.BrandUpBrandStudio.logoSvg(profile);type='image/svg+xml;charset=utf-8';filename='brandup-brand-logo.svg';message='Brand logo SVG downloaded';}
      else if(format==='guide'){contents=window.BrandUpBrandStudio.brandGuideHtml(profile);type='text/html;charset=utf-8';filename='brandup-brand-guide.html';message='Brand guide downloaded';}
      else {contents=JSON.stringify(window.BrandUpBrandStudio.brandKit(profile),null,2);type='application/json;charset=utf-8';filename='brandup-brand-kit.json';message='Brand kit JSON downloaded';}
      const blob=new Blob([contents],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast(profileSaved?message:`${message}; however, the profile changes could not be saved on this device.`);
    }
    function runAction(action, label='') {
      const offlineUnavailableActions = new Set(['run-scan','add-competitor','refresh-feed','analyze','new-report','localize','export-inbox','new-automation','connect','locate','map-filter','approve','regenerate','review','export','export-activity','copy','download','upgrade']);
      if(desktopOffline && offlineUnavailableActions.has(action)){showToast('This sample action is unavailable in the Offline edition. No external service or live record is connected. Use BrandUp Cloud or Hybrid while connected.');return;}
      const messages = { 'run-scan':'Competitor scan started. New activity will appear here when ready.', 'add-competitor':'Add competitor flow opened for this demo.', 'review':`${label||'Item'} opened for review.`, 'approve':`${label||'Item'} approved and recorded in activity history.`, 'refresh-feed':'Competition feed refreshed — 2 new signals found.', 'analyze':`Analysis started for ${label||'this signal'}.`, 'create-counter':'Counter-campaign brief prepared in the Agent composer.', 'new-report':'Report generation started. You will get a review checkpoint when it is ready.', 'export':'Demo export prepared as CSV.', 'export-brand':'Brand kit prepared for export.', 'localize':'Localized versions queued: Darija, French and English.', 'new-campaign':'Campaign brief prepared in the Agent composer.', 'copy':'Draft copied to clipboard.', 'export-inbox':'Inbox export prepared for CRM.', 'regenerate':'A fresh version is being drafted.', 'download':'Download prepared for this demo file.', 'new-automation':'Automation setup opened for this demo.', 'connect':`${label||'Channel'} connection flow opened.`, 'locate':'Map centred on your business.', 'map-filter':'Activity filter applied to the map.', 'export-activity':'Audit history export prepared.', 'upgrade':'Plan comparison opened.', 'agent-history':'Agent history opened.', 'agent-suggestion':`${label||'Task'} added to the Agent composer.`, 'workspace':'Workspace selector opened.', 'help':'Help centre opened.' };
      if (!Object.prototype.hasOwnProperty.call(messages, action)) { showToast('This action is not available in this build yet.'); return; }
      showToast(messages[action]);
      if (action==='create-counter' || action==='new-campaign') { state.agentDraft = action==='create-counter' ? 'Develop a counter-marketing response to the competitor signal. Review the market evidence, identify a credible customer benefit, propose a differentiated offer and draft versions for Algerian Darija, French and Standard Arabic. Do not copy competitor creative or invent claims.' : 'Create a campaign brief using the current business context, audience, offer, budget constraints and selected channels. Include objective, key message, creative direction, schedule, KPIs and approval checkpoints.'; state.view='agent'; state.agentTab='overview'; setTimeout(render,180); }
      if (action==='new-report') { state.view='reports'; setTimeout(render,180); }
      if (action==='export-brand') { state.view='brand'; }
    }
    function openCompetitor(name) { const c = competitors.find(x=>x.name===name) || competitors[0]; document.getElementById('modalTitle').textContent = c.name; const safe={name:escapeHtml(c.name),initials:escapeHtml(c.initials),type:escapeHtml(c.type),status:escapeHtml(c.status),signal:escapeHtml(c.signal),detail:escapeHtml(c.detail)}; document.getElementById('modalBody').innerHTML = `<div class="entity" style="margin-bottom:15px"><div class="entity-mark">${safe.initials}</div><div><strong style="font-size:14px">${safe.type}</strong><span>${safe.status} · Centre district</span></div></div><p><strong>${safe.signal}.</strong> ${safe.detail}. BrandUp has enough signal to recommend a response, but not enough to claim causality. This demo keeps the reasoning visible so your team can decide.</p><div class="swot"><div class="swot-item good"><h3>Use as a signal</h3><ul><li>Compare the offer with your own margin.</li><li>Check whether the audience overlaps.</li></ul></div><div class="swot-item warn"><h3>Watch next</h3><ul><li>Repeat activity over 7 days.</li><li>Review new customer language.</li></ul></div></div><button class="primary-button" style="width:100%;margin-top:17px" data-action="create-counter">Build counter-campaign</button>`; openModal(); document.querySelector('#modalBody [data-action]').addEventListener('click', () => { closeModal(); runAction('create-counter'); }); }
    let modalRestoreFocus = null;
    function openModal() {
      const backdrop = document.getElementById('modalBackdrop');
      if (!backdrop) return;
      const appShell = document.querySelector('.app-shell');
      if (!backdrop.classList.contains('open')) modalRestoreFocus = document.activeElement;
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      if (appShell) { appShell.inert = true; appShell.setAttribute('aria-hidden', 'true'); }
      const modal = backdrop.querySelector('.modal');
      const focusTarget = backdrop.querySelector('[autofocus]') || backdrop.querySelector('.modal-body input:not([disabled]), .modal-body select:not([disabled]), .modal-body textarea:not([disabled]), .modal-body button:not([disabled]), .modal-body a[href]') || backdrop.querySelector('#closeModal') || modal;
      if (focusTarget && typeof focusTarget.focus === 'function') focusTarget.focus();
    }
    function closeModal() {
      const backdrop = document.getElementById('modalBackdrop');
      if (!backdrop) return;
      backdrop.classList.remove('open');
      backdrop.setAttribute('aria-hidden', 'true');
      const appShell = document.querySelector('.app-shell');
      if (appShell) { appShell.inert = false; appShell.removeAttribute('aria-hidden'); }
      const restore = modalRestoreFocus;
      modalRestoreFocus = null;
      if (restore && restore.isConnected && typeof restore.focus === 'function') { restore.focus(); return; }
      const fallback = document.querySelector('#content h1, #content h2, #content [data-view-heading]') || document.getElementById('content');
      if (fallback && typeof fallback.focus === 'function') { if (!fallback.hasAttribute('tabindex')) fallback.setAttribute('tabindex', '-1'); fallback.focus(); }
    }
    let toastTimer; function showToast(message) { let displayMessage=message; if(storageFailureNoticeShown && /\b(saved|updated|removed|created|added|recorded|reviewed|switched|connected|disconnected)\b/i.test(message)){displayMessage=desktopOffline?'Local save failed. Your change is visible for this session but is not confirmed on disk.':'Browser storage failed. Your change may not persist after reload.';} if(desktopOffline && /\b(saved|updated|removed|created|added)\b/i.test(message)){const desktop=window.BrandUpDesktop;if(desktop?.persistenceError)displayMessage='Local save failed. Your change is not confirmed on disk.';else if(desktop?.pendingWriteCount>0)displayMessage='Saving changes to encrypted local storage…';} const el=document.getElementById('toast'); el.dataset.originalMessage=displayMessage; el.textContent=translateText(displayMessage, state.language); el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),3100); }
    function closeSidebar() { document.getElementById('sidebar').classList.remove('open'); const button=document.getElementById('menuButton');button?.setAttribute('aria-expanded','false');button?.setAttribute('aria-label','Open navigation');button?.setAttribute('title','Open navigation'); }
    document.getElementById('menuButton').setAttribute('aria-expanded', 'false');
    document.getElementById('menuButton').setAttribute('aria-label', 'Open navigation');
    document.getElementById('menuButton').addEventListener('click', () => { const sidebar=document.getElementById('sidebar'); const opened=sidebar.classList.toggle('open');const button=document.getElementById('menuButton');button.setAttribute('aria-expanded', String(opened));button.setAttribute('aria-label',opened?'Close navigation':'Open navigation');button.setAttribute('title',opened?'Close navigation':'Open navigation'); });
    document.getElementById('closeModal').innerHTML = icon('close',16); document.getElementById('closeModal').addEventListener('click', closeModal); document.getElementById('modalBackdrop').addEventListener('click', e => { if (e.target.id==='modalBackdrop') closeModal(); });
    document.addEventListener('keydown', event => {
      const backdrop=document.getElementById('modalBackdrop');
      if(!backdrop?.classList.contains('open'))return;
      if(event.key==='Escape'){event.preventDefault();closeModal();return;}
      if(event.key!=='Tab')return;
      const focusable=[...backdrop.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(node=>node.getClientRects().length>0);
      if(!focusable.length){event.preventDefault();backdrop.querySelector('.modal')?.focus();return;}
      const first=focusable[0],last=focusable[focusable.length-1];
      if(event.shiftKey&&(document.activeElement===first||!backdrop.contains(document.activeElement))){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&(document.activeElement===last||!backdrop.contains(document.activeElement))){event.preventDefault();first.focus();}
    });
    document.getElementById('notificationButton').addEventListener('click', () => { state.view='notifications'; state.notificationFilter='All'; render(); });
    document.getElementById('appearanceToggle').addEventListener('click', () => {
      state.appearanceMode = state.appearanceMode === 'dark' ? 'light' : 'dark';
      try { localStateStorage.setItem('brandup-display-mode', state.appearanceMode); } catch (_) { notifyLocalStorageFailure(); }
      applyTheme();
    });
    document.getElementById('helpButton').addEventListener('click', () => showToast('Help centre opened for the BrandUp demo.'));
    document.getElementById('workspaceButton').addEventListener('click', openWorkspaceSwitcher);
    document.getElementById('languageSelect').addEventListener('change', event => {
      const language = event.target.value;
      if (!['en','fr','ar'].includes(language)) return;
      state.language = language;
      try { localStateStorage.setItem('brandup-language', language); } catch (_) { notifyLocalStorageFailure(); }
      render();
    });
    async function loadBackendProviders(isCurrent=()=>true){
      const result=await window.BrandUpAI.listProviders();
      const items=Array.isArray(result.items)?result.items:[];
      const mapped=normalizeApiProfiles(items.map(item=>({id:item.id,name:item.displayName,provider:item.provider,baseUrl:item.baseUrl||'',model:item.model,isDefault:item.default,credentialConfigured:item.credentialConfigured,enabled:item.enabled,updatedAt:''})), {ensureDefault:false});
      if(isCurrent())state.apiProfiles=mapped;
      return mapped;
    }
    async function loadBackendTeam(isCurrent=()=>true){
      const [result,invitations]=await Promise.all([window.BrandUpAI.listMembers(),window.BrandUpAI.listInvitations()]);
      const members=Array.isArray(result.items)?result.items:[];
      const pendingInvitations=Array.isArray(invitations.items)?invitations.items:[];
      const mapped=members.map(member=>({id:member.id,name:member.name||member.email,email:member.email,role:({owner:'Owner',admin:'Marketing manager',analyst:'Analyst',editor:'Editor',viewer:'Viewer'})[member.role]||member.role,status:member.status==='active'?'Active':'Invited',initials:initials(member.name||member.email)}));
      pendingInvitations.filter(inv=>inv.status==='pending').forEach(inv=>mapped.push({id:`invite-${inv.id}`,name:inv.email,email:inv.email,role:({admin:'Marketing manager',analyst:'Analyst',editor:'Editor',viewer:'Viewer'})[inv.role]||inv.role,status:'Invited',initials:initials(inv.email)}));
      if(isCurrent())state.team=mapped;
      return mapped;
    }
    async function loadBackendSessions(isCurrent=()=>true){
      const result=await window.BrandUpAI.listSessions();
      const mapped=(Array.isArray(result.items)?result.items:[]).map(item=>({id:item.id,current:item.current,lastSeenAt:item.lastSeenAt,createdAt:item.createdAt,expiresAt:item.expiresAt}));
      if(isCurrent())state.accountSessions=mapped;
      return mapped;
    }
    async function loadBackendLocations(isCurrent=()=>true){
      const result=await window.BrandUpAI.listLocations();
      const mapped=(Array.isArray(result.items)?result.items:[]).map(l=>({id:l.id,name:l.name,address:l.addressLine||'',city:l.city||'',countryCode:l.countryCode||'',phone:l.phone||'',status:l.isPrimary?'Primary':'Active'}));
      if(isCurrent())state.branches=mapped;
      return mapped;
    }
    function backendWorkspaceReady(){
      if(window.BrandUpAI?.mode!=='backend')return true;
      if(window.BRANDUP_CONFIG?.workspaceHydrated===true)return true;
      showToast('Your workspace is still loading. Please try again in a moment.');
      return false;
    }
    let backendHydrationRequestId=0;
    async function hydrateBackendWorkspace(){
      if(window.BrandUpAI?.mode!=='backend')return false;
      const requestId=++backendHydrationRequestId;
      const isCurrent=()=>requestId===backendHydrationRequestId;
      if(window.BRANDUP_CONFIG)window.BRANDUP_CONFIG.workspaceHydrated=false;
      try{
        const session=await window.BrandUpAI.getSession();
        if(!isCurrent())return false;
        if(!session?.authenticated)throw new Error('Session expired');
        try{sessionStorage.setItem('brandup-backend-csrf',session.csrfToken);}catch(_){}
        state.accountProfile.name=session.user?.displayName||state.accountProfile.name;
        state.accountProfile.email=session.user?.email||state.accountProfile.email;
        state.accountProfile.role=(session.workspaces||[]).find(w=>w.id===session.activeWorkspaceId)?.role||'Owner';
        state.workspaces=(session.workspaces||[]).map(w=>({id:w.id,name:w.name,subtitle:w.role||'Workspace'}));
        state.activeWorkspace=session.activeWorkspaceId||state.workspaces[0]?.id||state.activeWorkspace;
        const tasks=[loadBackendProviders(isCurrent),loadBackendTeam(isCurrent),loadBackendSessions(isCurrent),window.BrandUpAI.getBusiness().then(b=>{if(isCurrent()&&b&&typeof b==='object')state.business={...state.business,...b};}),loadBackendLocations(isCurrent),window.BrandUpAI.listRuns().then(r=>{if(!isCurrent())return;const items=Array.isArray(r.items)?r.items:[];const existing=new Set(state.agentRuns.map(x=>x.id));items.forEach(x=>{if(x?.result?.assistantOutput)backendAgentOutputs.set(x.id,x.result.assistantOutput);if(x&&!existing.has(x.id))state.agentRuns.push({id:x.id,title:x.title,status:x.status==='completed'?'Completed':x.status,progress:x.progress||0,when:new Date(x.createdAt).toLocaleString(),summary:x.result?.executionMode||x.result?.summary||'Persisted backend run',steps:Array.isArray(x.result?.steps)?x.result.steps.map(step=>step?.label||step?.id||'Step').slice(0,100):[],tools:['Backend Agent simulation'],deliverable:x.title});});})];
        const results=await Promise.allSettled(tasks);
        if(!isCurrent())return false;
        const businessReady=results[3]?.status==='fulfilled'&&results[4]?.status==='fulfilled';
        if(window.BRANDUP_CONFIG)window.BRANDUP_CONFIG.workspaceHydrated=businessReady;
        render();
        const fullyRefreshed=results.every(result=>result.status==='fulfilled');
        if(results.some(r=>r.status==='rejected'))showToast(businessReady?'Backend session is active; some workspace panels could not be refreshed.':'Workspace data could not be loaded completely. Refresh the page and try again.');
        return fullyRefreshed;
      }catch(error){
        if(!isCurrent())return false;
        if(error?.status===401||['UNAUTHORIZED','SESSION_REVOKED','SESSION_EXPIRED'].includes(error?.code)){
          try{['brandup-demo-auth','brandup-backend-csrf','brandup-backend-session'].forEach(k=>sessionStorage.removeItem(k));}catch(_){}
          try{localStateStorage.removeItem('brandup-demo-auth');}catch(_){}
          window.location.replace('auth/login.html?expired=1');
          return false;
        }
        if(window.BRANDUP_CONFIG)window.BRANDUP_CONFIG.workspaceHydrated=false;
        showToast('BrandUp could not reach the workspace API. Your session was kept; refresh the page to retry.');
        return false;
      }
    }
    render();
    if(window.BrandUpAI?.mode==='backend')void hydrateBackendWorkspace();
