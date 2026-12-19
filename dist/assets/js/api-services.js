/*
 * BrandUp domain service adapters.
 * Browser UI calls only first-party BrandUp API routes. Provider SDKs, credentials,
 * agent runtimes, map data sources, collectors, bots and databases stay server-side.
 */
(function (global) {
  'use strict';

  const cleanId = value => {
    const id = String(value ?? '').trim();
    if (!id || id.length > 180 || id === '.' || id === '..' || /[\\/?#\u0000-\u001f\u007f]/.test(id)) {
      throw new TypeError('Resource IDs must be non-empty, bounded single path segments.');
    }
    return id;
  };
  const idPath = value => encodeURIComponent(cleanId(value));
  const cleanText = (value, max = 200) => typeof value === 'string' ? value.trim().slice(0, max) : undefined;
  const cleanLimit = value => Number.isFinite(Number(value)) ? Math.max(1, Math.min(100, Math.floor(Number(value)))) : 25;
  const pageOptions = options => ({
    query: {
      cursor: cleanText(options?.cursor, 2048),
      limit: cleanLimit(options?.limit),
      q: cleanText(options?.q, 200),
      status: cleanText(options?.status, 80),
      workspaceId: cleanText(options?.workspaceId, 120),
      category: cleanText(options?.category, 80),
      updatedAfter: cleanText(options?.updatedAfter, 80)
    },
    signal: options?.signal
  });
  const requestOptions = options => ({ signal: options?.signal });
  const mutationOptions = options => ({
    signal: options?.signal,
    idempotencyKey: cleanText(options?.idempotencyKey, 200)
  });

  function createServices(api, config = {}) {
    if (!api || ['get', 'post', 'patch', 'put', 'delete', 'url'].some(method => typeof api[method] !== 'function')) {
      throw new TypeError('A complete BrandUpApi client is required.');
    }
    const EventSourceImpl = config.EventSourceImpl || global.EventSource;
    const streamEvents = Object.freeze({
      run: ['run.created', 'run.updated', 'run.step.updated', 'run.approval.required', 'run.output.ready', 'run.failed', 'run.cancelled'],
      notifications: ['notification.created', 'notification.updated'],
      integrations: ['integration.updated', 'integration.degraded', 'integration.revoked'],
      jobs: ['job.created', 'job.updated', 'job.completed', 'job.failed', 'job.cancelled'],
      monitoring: ['monitoring.watch.updated', 'monitoring.change.detected'],
      social: ['social.observation.created', 'social.analysis.completed'],
      messaging: ['message.draft.updated', 'message.delivery.updated'],
      automation: ['schedule.updated', 'schedule.run.created', 'schedule.run.updated']
    });

    function openEventStream(path, handlers = {}, query = {}, namedEvents = []) {
      if (typeof EventSourceImpl !== 'function') throw new Error('EventSource is not available in this browser.');
      const source = new EventSourceImpl(api.url(path, query), { withCredentials: true });
      let closed = false;
      const dispatch = (event, type) => {
        try {
          let data = event.data;
          try { data = JSON.parse(event.data); } catch (_) { /* Event payload can be plain text. */ }
          handlers.onEvent?.({ type: type || event.type || 'message', data, lastEventId: event.lastEventId || null });
        } catch (error) {
          handlers.onMalformedEvent?.(error, event);
        }
      };
      source.onmessage = event => dispatch(event, 'message');
      source.onerror = event => handlers.onError?.(event);
      namedEvents.forEach(type => source.addEventListener(type, event => dispatch(event, type)));
      return Object.freeze({
        source,
        close() {
          if (closed) return;
          closed = true;
          source.close();
        }
      });
    }

    const session = Object.freeze({
      get: options => api.get('/session', requestOptions(options)),
      update: (input, options) => api.patch('/session', input, requestOptions(options)),
      signOut: options => api.post('/session/logout', {}, mutationOptions(options))
    });

    const profile = Object.freeze({
      get: options => api.get('/profile', requestOptions(options)),
      update: (input, options) => api.patch('/profile', input, requestOptions(options)),
      changePassword: (input, options) => api.post('/profile/password', input, mutationOptions(options)),
      sessions: options => api.get('/profile/sessions', pageOptions(options)),
      revokeSession: (id, options) => api.delete(`/profile/sessions/${idPath(id)}`, mutationOptions(options))
    });

    const workspaces = Object.freeze({
      list: options => api.get('/workspaces', pageOptions(options)),
      get: (id, options) => api.get(`/workspaces/${idPath(id)}`, requestOptions(options)),
      create: (input, options) => api.post('/workspaces', input, mutationOptions(options)),
      update: (id, input, options) => api.patch(`/workspaces/${idPath(id)}`, input, requestOptions(options)),
      remove: (id, options) => api.delete(`/workspaces/${idPath(id)}`, requestOptions(options)),
      switchTo: (id, options) => api.post('/session/workspace', { workspaceId: cleanId(id) }, mutationOptions(options))
    });

    const business = Object.freeze({
      get: options => api.get('/business/profile', requestOptions(options)),
      update: (input, options) => api.patch('/business/profile', input, requestOptions(options)),
      locations: options => api.get('/business/locations', pageOptions(options)),
      createLocation: (input, options) => api.post('/business/locations', input, mutationOptions(options)),
      updateLocation: (id, input, options) => api.patch(`/business/locations/${idPath(id)}`, input, requestOptions(options)),
      removeLocation: (id, options) => api.delete(`/business/locations/${idPath(id)}`, mutationOptions(options))
    });

    const team = Object.freeze({
      members: options => api.get('/team/members', pageOptions(options)),
      invitations: options => api.get('/team/invitations', requestOptions(options)),
      invite: (input, options) => api.post('/team/invitations', input, mutationOptions(options)),
      resendInvite: (id, options) => api.post(`/team/invitations/${idPath(id)}/resend`, {}, mutationOptions(options)),
      updateRole: (id, role, options) => api.patch(`/team/members/${idPath(id)}/role`, { role }, requestOptions(options)),
      removeMember: (id, options) => api.delete(`/team/members/${idPath(id)}`, mutationOptions(options)),
      cancelInvite: (id, options) => api.delete(`/team/invitations/${idPath(id)}`, mutationOptions(options))
    });

    const billing = Object.freeze({
      plans: options => api.get('/billing/plans', requestOptions(options)),
      subscription: options => api.get('/billing/subscription', requestOptions(options)),
      usage: options => api.get('/billing/usage', requestOptions(options)),
      invoices: options => api.get('/billing/invoices', pageOptions(options)),
      beginCheckout: (input, options) => api.post('/billing/checkout', input, mutationOptions(options)),
      cancelSubscription: (input = {}, options) => api.post('/billing/subscription/cancel', input, mutationOptions(options)),
      resumeSubscription: options => api.post('/billing/subscription/resume', {}, mutationOptions(options))
    });

    const search = Object.freeze({
      query: (term, options = {}) => api.get('/search', { ...pageOptions(options), query: { ...pageOptions(options).query, q: cleanText(term, 200), scope: cleanText(options.scope, 100) } })
    });

    const jobs = Object.freeze({
      list: options => api.get('/jobs', pageOptions(options)),
      get: (id, options) => api.get(`/jobs/${idPath(id)}`, requestOptions(options)),
      cancel: (id, options) => api.post(`/jobs/${idPath(id)}/cancel`, {}, mutationOptions(options)),
      subscribe: handlers => openEventStream('/jobs/events', handlers, {}, streamEvents.jobs)
    });

    const agent = Object.freeze({
      listRuns: options => api.get('/agent/runs', pageOptions(options)),
      createDemoRun: (input, options) => api.post('/agent/runs', input, mutationOptions(options)),
      getDemoRun: (id, options) => api.get(`/agent/runs/${idPath(id)}`, requestOptions(options)),
      saveRunOutput: (id, input, options) => api.patch(`/agent/runs/${idPath(id)}/output`, input, mutationOptions(options)),
      createRun: (input, options) => api.post('/agent/runs', input, mutationOptions(options)),
      getRun: (id, options) => api.get(`/agent/runs/${idPath(id)}`, requestOptions(options)),
      cancelRun: (id, options) => api.post(`/agent/runs/${idPath(id)}/cancel`, {}, mutationOptions(options)),
      retryRun: (id, options) => api.post(`/agent/runs/${idPath(id)}/retry`, {}, mutationOptions(options)),
      listApprovals: options => api.get('/agent/approvals', pageOptions(options)),
      requestApproval: (input, options) => api.post('/agent/approvals', input, mutationOptions(options)),
      decideApproval: (id, decision, comment = '', options) => api.post(`/agent/approvals/${idPath(id)}/decision`, { decision, comment: cleanText(comment, 2000) || '' }, mutationOptions(options)),
      executeApproval: (id, options) => api.post(`/agent/approvals/${idPath(id)}/execute`, {}, mutationOptions(options)),
      listConversations: options => api.get('/agent/conversations', pageOptions(options)),
      getConversation: (id, options) => api.get(`/agent/conversations/${idPath(id)}`, requestOptions(options)),
      listMemory: options => api.get('/agent/memory', pageOptions(options)),
      createMemory: (input, options) => api.post('/agent/memory', input, mutationOptions(options)),
      updateMemory: (id, input, options) => api.patch(`/agent/memory/${idPath(id)}`, input, requestOptions(options)),
      deleteMemory: (id, options) => api.delete(`/agent/memory/${idPath(id)}`, requestOptions(options)),
      getTrace: (id, options) => api.get(`/agent/runs/${idPath(id)}/trace`, requestOptions(options)),
      subscribeToRun(id, handlers = {}) {
        const query = handlers.lastEventId ? { after: cleanText(handlers.lastEventId, 200) } : {};
        return openEventStream(`/agent/runs/${idPath(id)}/events`, handlers, query, streamEvents.run);
      }
    });

    const notifications = Object.freeze({
      list: options => api.get('/notifications', pageOptions(options)),
      markRead: (id, options) => api.patch(`/notifications/${idPath(id)}`, { unread: false }, requestOptions(options)),
      markAllRead: options => api.post('/notifications/read-all', {}, mutationOptions(options)),
      remove: (id, options) => api.delete(`/notifications/${idPath(id)}`, requestOptions(options)),
      preferences: options => api.get('/notification-preferences', requestOptions(options)),
      updatePreferences: (input, options) => api.patch('/notification-preferences', input, requestOptions(options)),
      subscribe: handlers => openEventStream('/notifications/events', handlers, {}, streamEvents.notifications)
    });

    const integrations = Object.freeze({
      catalog: options => api.get('/integrations/catalog', requestOptions(options)),
      list: options => api.get('/integrations/connections', pageOptions(options)),
      rssPreview: feed => api.get('/connectors/rss/preview', { query: { feed: cleanText(feed, 40) || 'bbc_business' } }),
      publicSearch: (provider, input = {}, options) => api.get(`/integrations/public/${idPath(provider)}/search`, { ...pageOptions(options), query: { ...input } }),
      create: (provider, input, options) => api.post(`/integrations/connections/${idPath(provider)}`, input, mutationOptions(options)),
      updateConfig: (id, config, options) => api.patch(`/integrations/connections/${idPath(id)}/config`, { config }, mutationOptions(options)),
      rotateCredentials: (id, credentials, options) => api.put(`/integrations/connections/${idPath(id)}/credentials`, { credentials }, mutationOptions(options)),
      testConnection: (id, options) => api.post(`/integrations/connections/${idPath(id)}/test`, {}, mutationOptions(options)),
      query: (id, capability, payload = {}, options) => api.post(`/integrations/connections/${idPath(id)}/query`, { capability: cleanText(capability, 100), payload }, mutationOptions(options)),
      beginOAuth: (provider, input = {}, options) => api.post(`/integrations/oauth/${idPath(provider)}/start`, input, mutationOptions(options)),
      disconnect: (id, options) => api.delete(`/integrations/connections/${idPath(id)}`, mutationOptions(options)),
      rotateWebhook: (id, options) => api.post(`/integrations/connections/${idPath(id)}/webhook/rotate`, {}, mutationOptions(options)),
      registerTelegramWebhook: (id, options) => api.post(`/integrations/connections/${idPath(id)}/webhook/register`, {}, mutationOptions(options)),
      requestActionApproval: (id, capability, payload, options) => api.post(`/integrations/connections/${idPath(id)}/approvals`, { capability, payload }, mutationOptions(options)),
      approvals: options => api.get('/integrations/approvals', pageOptions(options)),
      approvalDetail: (id, options) => api.get(`/integrations/approvals/${idPath(id)}`, requestOptions(options)),
      decideActionApproval: (id, decision, comment = '', options) => api.post(`/integrations/approvals/${idPath(id)}/decision`, { decision, comment: cleanText(comment, 1000) || '' }, mutationOptions(options)),
      enqueueApprovedAction: (id, options) => api.post(`/integrations/approvals/${idPath(id)}/enqueue`, {}, mutationOptions(options)),
      deliveries: options => api.get('/integrations/deliveries', pageOptions(options)),
      deliveryAttempts: (id, options) => api.get(`/integrations/deliveries/${idPath(id)}/attempts`, requestOptions(options)),
      webhookEvents: options => api.get('/integrations/webhook-events', pageOptions(options))
    });

    const providers = Object.freeze({
      list: options => api.get('/ai/providers', pageOptions(options)),
      models: (id, options) => api.get(`/ai/providers/${idPath(id)}/models`, pageOptions(options)),
      create: (input, options) => api.post('/ai/providers', input, mutationOptions(options)),
      update: (id, input, options) => api.patch(`/ai/providers/${idPath(id)}`, input, requestOptions(options)),
      remove: (id, options) => api.delete(`/ai/providers/${idPath(id)}`, requestOptions(options)),
      setDefault: (id, options) => api.post(`/ai/providers/${idPath(id)}/default`, {}, mutationOptions(options)),
      // Secret write endpoint: server must return metadata only, never submitted secret.
      setCredential: (id, secret, options) => api.put(`/ai/providers/${idPath(id)}/credential`, { secret }, mutationOptions(options)),
      rotateCredential: (id, options) => api.post(`/ai/providers/${idPath(id)}/credential/rotate`, {}, mutationOptions(options)),
      deleteCredential: (id, options) => api.delete(`/ai/providers/${idPath(id)}/credential`, mutationOptions(options)),
      testConnection: (id, options) => api.post(`/ai/providers/${idPath(id)}/test`, {}, mutationOptions(options)),
      usage: (options) => api.get('/ai/usage', pageOptions(options)),
      generate: (input, options) => api.post('/ai/generate', input, { ...mutationOptions(options), timeoutMs: Number.isFinite(options?.timeoutMs) ? options.timeoutMs : 95000 })
    });

    const runtime = Object.freeze({
      status: options => api.get('/agent-runtime/status', requestOptions(options)),
      capabilities: options => api.get('/agent-runtime/capabilities', requestOptions(options))
    });

    const tools = Object.freeze({
      list: options => api.get('/agent-tools', pageOptions(options)),
      get: (id, options) => api.get(`/agent-tools/${idPath(id)}`, requestOptions(options)),
      updatePolicy: (id, input, options) => api.put(`/agent-tools/${idPath(id)}/policy`, input, requestOptions(options)),
      test: (id, input = {}, options) => api.post(`/agent-tools/${idPath(id)}/test`, input, mutationOptions(options))
    });

    const observability = Object.freeze({
      listTraces: options => api.get('/observability/traces', pageOptions(options)),
      getTrace: (id, options) => api.get(`/observability/traces/${idPath(id)}`, requestOptions(options)),
      listScores: options => api.get('/observability/scores', pageOptions(options)),
      submitScore: (input, options) => api.post('/observability/scores', input, mutationOptions(options)),
      listDatasets: options => api.get('/observability/datasets', pageOptions(options))
    });

    const maps = Object.freeze({
      discoverPlaces: (input, options) => api.post('/maps/places/discover', input, mutationOptions(options)),
      geocode: (input, options) => api.get('/maps/geocode', { ...pageOptions(options), query: { ...input } }),
      reverseGeocode: (input, options) => api.get('/maps/reverse-geocode', { ...pageOptions(options), query: { ...input } }),
      listCompetitors: options => api.get('/competitors', pageOptions(options)),
      createCompetitor: (input, options) => api.post('/competitors', input, mutationOptions(options)),
      updateCompetitor: (id, input, options) => api.patch(`/competitors/${idPath(id)}`, input, requestOptions(options)),
      removeCompetitor: (id, options) => api.delete(`/competitors/${idPath(id)}`, requestOptions(options)),
      observations: (id, options) => api.get(`/competitors/${idPath(id)}/observations`, pageOptions(options)),
      features: options => api.get('/maps/features', pageOptions(options)),
      tileManifest: options => api.get('/maps/tile-manifest', requestOptions(options))
    });

    const monitoring = Object.freeze({
      listWatches: options => api.get('/monitoring/watches', pageOptions(options)),
      createWatch: (input, options) => api.post('/monitoring/watches', input, mutationOptions(options)),
      getWatch: (id, options) => api.get(`/monitoring/watches/${idPath(id)}`, requestOptions(options)),
      updateWatch: (id, input, options) => api.patch(`/monitoring/watches/${idPath(id)}`, input, requestOptions(options)),
      pauseWatch: (id, options) => api.post(`/monitoring/watches/${idPath(id)}/pause`, {}, mutationOptions(options)),
      resumeWatch: (id, options) => api.post(`/monitoring/watches/${idPath(id)}/resume`, {}, mutationOptions(options)),
      removeWatch: (id, options) => api.delete(`/monitoring/watches/${idPath(id)}`, requestOptions(options)),
      listChanges: (id, options) => api.get(`/monitoring/watches/${idPath(id)}/changes`, pageOptions(options)),
      subscribe: handlers => openEventStream('/monitoring/events', handlers, {}, streamEvents.monitoring)
    });

    const social = Object.freeze({
      listSources: options => api.get('/social/sources', pageOptions(options)),
      createSource: (input, options) => api.post('/social/sources', input, mutationOptions(options)),
      removeSource: (id, options) => api.delete(`/social/sources/${idPath(id)}`, requestOptions(options)),
      listObservations: options => api.get('/social/observations', pageOptions(options)),
      getObservation: (id, options) => api.get(`/social/observations/${idPath(id)}`, requestOptions(options)),
      analyzeObservation: (id, input = {}, options) => api.post(`/social/observations/${idPath(id)}/analysis`, input, mutationOptions(options)),
      subscribe: handlers => openEventStream('/social/events', handlers, {}, streamEvents.social)
    });

    const messaging = Object.freeze({
      listThreads: options => api.get('/inbox/threads', pageOptions(options)),
      getThread: (id, options) => api.get(`/inbox/threads/${idPath(id)}`, requestOptions(options)),
      listMessages: (id, options) => api.get(`/inbox/threads/${idPath(id)}/messages`, pageOptions(options)),
      createDraft: (id, input, options) => api.post(`/inbox/threads/${idPath(id)}/drafts`, input, mutationOptions(options)),
      decideDraft: (threadId, draftId, decision, comment = '', options) => api.post(`/inbox/threads/${idPath(threadId)}/drafts/${idPath(draftId)}/decision`, { decision, comment: cleanText(comment, 2000) || '' }, mutationOptions(options)),
      sendApprovedDraft: (threadId, draftId, options) => api.post(`/inbox/threads/${idPath(threadId)}/drafts/${idPath(draftId)}/send`, {}, mutationOptions(options)),
      subscribe: handlers => openEventStream('/inbox/events', handlers, {}, streamEvents.messaging)
    });

    const automation = Object.freeze({
      listSchedules: options => api.get('/automation/schedules', pageOptions(options)),
      createSchedule: (input, options) => api.post('/automation/schedules', input, mutationOptions(options)),
      updateSchedule: (id, input, options) => api.patch(`/automation/schedules/${idPath(id)}`, input, requestOptions(options)),
      runSchedule: (id, options) => api.post(`/automation/schedules/${idPath(id)}/run`, {}, mutationOptions(options)),
      pauseSchedule: (id, options) => api.post(`/automation/schedules/${idPath(id)}/pause`, {}, mutationOptions(options)),
      resumeSchedule: (id, options) => api.post(`/automation/schedules/${idPath(id)}/resume`, {}, mutationOptions(options)),
      removeSchedule: (id, options) => api.delete(`/automation/schedules/${idPath(id)}`, requestOptions(options)),
      subscribe: handlers => openEventStream('/automation/events', handlers, {}, streamEvents.automation)
    });

    const documents = Object.freeze({
      list: options => api.get('/files', pageOptions(options)),
      generate: (input, options) => api.post('/documents/generate', input, mutationOptions(options)),
      getJob: (id, options) => api.get(`/documents/jobs/${idPath(id)}`, requestOptions(options)),
      downloadUrl: (id, options) => api.get(`/files/${idPath(id)}/download`, requestOptions(options))
    });

    const reports = Object.freeze({
      list: options => api.get('/reports', pageOptions(options)),
      create: (input, options) => api.post('/reports', input, mutationOptions(options)),
      get: (id, options) => api.get(`/reports/${idPath(id)}`, requestOptions(options)),
      export: (id, format, options) => api.post(`/reports/${idPath(id)}/exports`, { format }, mutationOptions(options))
    });

    const evaluations = Object.freeze({
      listDatasets: options => api.get('/agent-evaluations/datasets', pageOptions(options)),
      listRuns: options => api.get('/agent-evaluations/runs', pageOptions(options)),
      submitFeedback: (input, options) => api.post('/agent-evaluations/feedback', input, mutationOptions(options)),
      listHarnessProposals: options => api.get('/agent-evaluations/harness-proposals', pageOptions(options)),
      decideHarnessProposal: (id, decision, comment = '', options) => api.post(`/agent-evaluations/harness-proposals/${idPath(id)}/decision`, { decision, comment: cleanText(comment, 2000) || '' }, mutationOptions(options))
    });

    const audit = Object.freeze({ list: options => api.get('/audit-events', pageOptions(options)) });

    return Object.freeze({
      session, profile, workspaces, business, team, billing, search, jobs,
      agent, notifications, integrations, providers, runtime, tools, observability,
      maps, monitoring, social, messaging, automation, documents, reports, evaluations, audit
    });
  }

  global.BrandUpServices = Object.freeze({ createServices });
})(window);
