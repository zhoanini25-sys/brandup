/*
 * Stable normalized domain contracts consumed by the BrandUp UI.
 * Backend adapters translate OpenWorker/LangGraph/LiteLLM and external tools into these shapes.
 */
(function (global) {
  'use strict';

  const JOB_STATES = Object.freeze(['queued', 'running', 'waiting_approval', 'completed', 'failed', 'cancelled']);
  const INTEGRATION_STATES = Object.freeze(['disconnected', 'pending', 'connected', 'degraded', 'error', 'revoked']);
  const TOOL_STATES = Object.freeze(['enabled', 'disabled', 'degraded', 'error', 'approval_required']);
  const AGENT_APPROVAL_STATES = Object.freeze(['pending', 'approved', 'rejected', 'expired', 'cancelled', 'executed', 'failed']);
  const RUNTIME_STATES = Object.freeze(['ready', 'starting', 'degraded', 'unavailable']);
  const NOTIFICATION_TYPES = Object.freeze(['agent', 'approval', 'competitor', 'integration', 'system']);
  const EVENT_TYPES = Object.freeze([
    'run.created', 'run.updated', 'run.step.updated', 'run.approval.required',
    'run.output.ready', 'run.failed', 'run.cancelled', 'notification.created',
    'notification.updated', 'integration.updated', 'integration.degraded',
    'integration.revoked', 'document.ready', 'job.created', 'job.updated',
    'job.completed', 'job.failed', 'job.cancelled', 'monitoring.watch.updated',
    'monitoring.change.detected', 'social.observation.created',
    'social.analysis.completed', 'message.draft.updated', 'message.delivery.updated',
    'schedule.updated', 'schedule.run.created', 'schedule.run.updated'
  ]);

  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const requiredString = (value, name, max = 300) => {
    if (typeof value !== 'string' || !value.trim() || value.length > max) {
      throw new TypeError(`Invalid ${name}: expected a non-empty string up to ${max} characters.`);
    }
    return value.trim();
  };
  const optionalString = (value, name, max = 2000) => {
    if (value === undefined || value === null) return null;
    if (typeof value !== 'string' || value.length > max) throw new TypeError(`Invalid ${name}.`);
    return value;
  };
  const boundedStringList = (value, maxItems = 50, maxLength = 120) => Array.isArray(value)
    ? value.filter(item => typeof item === 'string' && item.trim()).slice(0, maxItems).map(item => item.trim().slice(0, maxLength))
    : [];

  function assertPage(value, validateItem = item => item) {
    if (!isObject(value) || !Array.isArray(value.items)) throw new TypeError('Invalid paginated response: expected { items: [] }.');
    if (value.items.length > 100) throw new TypeError('Page exceeds the maximum supported response size of 100 items.');
    const nextCursor = optionalString(value.nextCursor ?? null, 'nextCursor', 2048);
    return Object.freeze({ items: value.items.map(validateItem), nextCursor });
  }

  function agentRun(value) {
    if (!isObject(value)) throw new TypeError('Invalid Agent run.');
    const status = requiredString(value.status, 'Agent run status', 40).toLowerCase();
    if (!JOB_STATES.includes(status)) throw new TypeError(`Unknown Agent run status: ${status}`);
    return Object.freeze({
      id: requiredString(value.id, 'Agent run id', 160),
      status,
      title: requiredString(value.title, 'Agent run title', 300),
      workspaceId: requiredString(value.workspaceId, 'Agent run workspace id', 160),
      progress: Number.isFinite(value.progress) ? Math.min(100, Math.max(0, value.progress)) : null,
      createdAt: optionalString(value.createdAt ?? null, 'createdAt', 80),
      updatedAt: optionalString(value.updatedAt ?? null, 'updatedAt', 80),
      result: value.result ?? null,
      error: value.error ?? null
    });
  }

  function operationJob(value) {
    if (!isObject(value)) throw new TypeError('Invalid background job.');
    const status = requiredString(value.status, 'job status', 40).toLowerCase();
    if (!JOB_STATES.includes(status)) throw new TypeError(`Unknown job status: ${status}`);
    return Object.freeze({
      id: requiredString(value.id, 'job id', 160),
      type: requiredString(value.type, 'job type', 100),
      status,
      progress: Number.isFinite(value.progress) ? Math.min(100, Math.max(0, value.progress)) : null,
      createdAt: optionalString(value.createdAt ?? null, 'job createdAt', 80),
      updatedAt: optionalString(value.updatedAt ?? null, 'job updatedAt', 80),
      resultRef: optionalString(value.resultRef ?? null, 'job resultRef', 500),
      errorCode: optionalString(value.errorCode ?? null, 'job errorCode', 100)
    });
  }

  function notification(value) {
    if (!isObject(value)) throw new TypeError('Invalid notification.');
    const type = requiredString(value.type, 'notification type', 40).toLowerCase();
    if (!NOTIFICATION_TYPES.includes(type)) throw new TypeError(`Unknown notification type: ${type}`);
    return Object.freeze({
      id: requiredString(value.id, 'notification id', 160),
      type,
      title: requiredString(value.title, 'notification title', 300),
      message: optionalString(value.message ?? '', 'notification message', 4000) || '',
      unread: value.unread === true,
      createdAt: requiredString(value.createdAt, 'notification createdAt', 80),
      target: optionalString(value.target ?? null, 'notification target', 400)
    });
  }

  function integration(value) {
    if (!isObject(value)) throw new TypeError('Invalid integration.');
    const status = requiredString(value.status, 'integration status', 40).toLowerCase();
    if (!INTEGRATION_STATES.includes(status)) throw new TypeError(`Unknown integration status: ${status}`);
    return Object.freeze({
      id: requiredString(value.id, 'integration id', 160),
      provider: requiredString(value.provider, 'integration provider', 100),
      label: requiredString(value.label, 'integration label', 160),
      status,
      workspaceId: requiredString(value.workspaceId, 'integration workspace id', 160),
      capabilities: boundedStringList(value.capabilities, 50, 100),
      connectedAt: optionalString(value.connectedAt ?? null, 'connectedAt', 80)
    });
  }

  function providerProfile(value) {
    if (!isObject(value)) throw new TypeError('Invalid AI provider profile.');
    return Object.freeze({
      id: requiredString(value.id, 'provider id', 160),
      displayName: requiredString(value.displayName, 'provider display name', 120),
      provider: requiredString(value.provider, 'provider type', 100),
      model: requiredString(value.model, 'model identifier', 160),
      default: value.default === true,
      credentialConfigured: value.credentialConfigured === true
    });
  }

  function tool(value) {
    if (!isObject(value)) throw new TypeError('Invalid Agent tool.');
    const status = requiredString(value.status, 'tool status', 40).toLowerCase();
    if (!TOOL_STATES.includes(status)) throw new TypeError(`Unknown Agent tool status: ${status}`);
    return Object.freeze({
      id: requiredString(value.id, 'tool id', 160),
      name: requiredString(value.name, 'tool name', 160),
      category: requiredString(value.category, 'tool category', 100),
      status,
      capabilities: boundedStringList(value.capabilities, 50, 100),
      approvalRequired: value.approvalRequired === true,
      version: optionalString(value.version ?? null, 'tool version', 80)
    });
  }

  function agentApproval(value) {
    if (!isObject(value)) throw new TypeError('Invalid Agent approval.');
    const status = requiredString(value.status, 'approval status', 40).toLowerCase();
    if (!AGENT_APPROVAL_STATES.includes(status)) throw new TypeError(`Unknown Agent approval status: ${status}`);
    return Object.freeze({
      id: requiredString(value.id, 'approval id', 160),
      workspaceId: requiredString(value.workspaceId, 'approval workspace id', 160),
      requesterId: requiredString(value.requesterId, 'approval requester id', 160),
      toolId: requiredString(value.toolId, 'approval tool id', 160),
      title: requiredString(value.title, 'approval title', 300),
      status,
      arguments: isObject(value.arguments) ? Object.freeze({ ...value.arguments }) : Object.freeze({}),
      simulationOnly: value.simulationOnly === true,
      externalSideEffects: value.externalSideEffects === true,
      createdAt: requiredString(value.createdAt, 'approval createdAt', 80),
      expiresAt: requiredString(value.expiresAt, 'approval expiresAt', 80)
    });
  }

  function runtimeStatus(value) {
    if (!isObject(value)) throw new TypeError('Invalid Agent runtime status.');
    const status = requiredString(value.status, 'runtime status', 40).toLowerCase();
    if (!RUNTIME_STATES.includes(status)) throw new TypeError(`Unknown Agent runtime status: ${status}`);
    return Object.freeze({
      id: requiredString(value.id, 'runtime id', 100),
      status,
      version: optionalString(value.version ?? null, 'runtime version', 80),
      capabilities: boundedStringList(value.capabilities, 100, 100),
      checkedAt: optionalString(value.checkedAt ?? null, 'runtime checkedAt', 80)
    });
  }

  function businessProfile(value) {
    if (!isObject(value)) throw new TypeError('Invalid business profile.');
    return Object.freeze({
      id: requiredString(value.id, 'business id', 160),
      name: requiredString(value.name, 'business name', 200),
      category: optionalString(value.category ?? null, 'business category', 120),
      website: optionalString(value.website ?? null, 'business website', 500),
      timezone: optionalString(value.timezone ?? null, 'business timezone', 100)
    });
  }

  function teamMember(value) {
    if (!isObject(value)) throw new TypeError('Invalid team member.');
    const role = requiredString(value.role, 'team member role', 40).toLowerCase();
    if (!['owner', 'admin', 'editor', 'analyst', 'viewer'].includes(role)) throw new TypeError(`Unknown team role: ${role}`);
    return Object.freeze({
      id: requiredString(value.id, 'team member id', 160),
      email: requiredString(value.email, 'team member email', 254),
      name: optionalString(value.name ?? null, 'team member name', 200),
      role,
      status: requiredString(value.status, 'team member status', 40).toLowerCase()
    });
  }

  function subscription(value) {
    if (!isObject(value)) throw new TypeError('Invalid subscription.');
    const status = requiredString(value.status, 'subscription status', 40).toLowerCase();
    if (!['trialing', 'active', 'past_due', 'cancelled', 'incomplete', 'paused'].includes(status)) {
      throw new TypeError(`Unknown subscription status: ${status}`);
    }
    return Object.freeze({
      id: requiredString(value.id, 'subscription id', 160),
      planId: requiredString(value.planId, 'subscription plan id', 100),
      status,
      currentPeriodEnd: optionalString(value.currentPeriodEnd ?? null, 'subscription period end', 80),
      cancelAtPeriodEnd: value.cancelAtPeriodEnd === true
    });
  }

  function event(value) {
    if (!isObject(value)) throw new TypeError('Invalid event payload.');
    const type = requiredString(value.type, 'event type', 80);
    // Preserve forward compatibility: consumers can safely ignore a new event type.
    return Object.freeze({
      id: requiredString(value.id, 'event id', 160),
      type,
      knownType: EVENT_TYPES.includes(type),
      occurredAt: requiredString(value.occurredAt, 'event timestamp', 80),
      workspaceId: requiredString(value.workspaceId, 'event workspace id', 160),
      data: isObject(value.data) ? Object.freeze({ ...value.data }) : Object.freeze({})
    });
  }

  global.BrandUpContracts = Object.freeze({
    JOB_STATES, INTEGRATION_STATES, TOOL_STATES, RUNTIME_STATES, NOTIFICATION_TYPES, EVENT_TYPES, AGENT_APPROVAL_STATES,
    assertPage, agentRun, operationJob, notification, integration, providerProfile,
    businessProfile, teamMember, subscription, tool, agentApproval, runtimeStatus, event
  });
})(window);
