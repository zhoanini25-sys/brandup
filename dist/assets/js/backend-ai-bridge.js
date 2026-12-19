/* BrandUp backend AI bridge.
 * This bridge is opt-in and requires a real cookie-authenticated backend session.
 * It never accepts or stores provider credentials in browser storage.
 */
(function (global) {
  'use strict';

  function services() {
    const runtime = global.BrandUpRuntime;
    if (!runtime || runtime.status !== 'ready' || !runtime.services) {
      const error = new Error('BrandUp backend is not configured.');
      error.code = 'BACKEND_UNAVAILABLE';
      throw error;
    }
    if (global.BRANDUP_CONFIG?.backendSessionReady !== true) {
      const error = new Error('Sign in through the backend before using connected AI features.');
      error.code = 'BACKEND_SESSION_REQUIRED';
      throw error;
    }
    return runtime.services;
  }

  const bridge = Object.freeze({
    listProviders: options => services().providers.list(options),
    createProvider: input => services().providers.create(input),
    updateProvider: (id, input) => services().providers.update(id, input),
    setDefaultProvider: id => services().providers.setDefault(id),
    setCredential: (id, secret) => services().providers.setCredential(id, secret),
    removeCredential: id => services().providers.deleteCredential(id),
    testProvider: id => services().providers.testConnection(id),
    removeProvider: id => services().providers.remove(id),
    generate: input => services().providers.generate(input),
    listRuns: options => services().agent.listRuns(options),
    createDemoRun: (input, options) => services().agent.createDemoRun(input, options),
    getDemoRun: id => services().agent.getDemoRun(id),
    saveRunOutput: (id, input, options) => services().agent.saveRunOutput(id, input, options),
    getBusiness: () => services().business.get(),
    saveBusiness: input => services().business.update(input),
    listLocations: () => services().business.locations({ limit: 100 }),
    addLocation: input => services().business.createLocation(input),
    removeLocation: id => services().business.removeLocation(id),
    createLocation: input => services().business.createLocation(input),
    updateLocation: (id, input) => services().business.updateLocation(id, input),
    listMembers: () => services().team.members({ limit: 100 }),
    listInvitations: () => services().team.invitations(),
    inviteMember: input => services().team.invite(input),
    updateMemberRole: (id, role) => services().team.updateRole(id, role),
    getSession: () => services().session.get(),
    switchWorkspace: id => services().workspaces.switchTo(id),
    updateUserProfile: input => services().profile.update(input),
    changePassword: input => services().profile.changePassword(input),
    listSessions: () => services().profile.sessions({ limit: 50 }),
    revokeSession: id => services().profile.revokeSession(id),
    getRssPreview: feed => services().integrations.rssPreview(feed),
    signOut: () => services().session.signOut(),
    get mode() {
      return global.BRANDUP_CONFIG?.agentMode === 'backend' ? 'backend' : 'local-demo';
    }
  });

  global.BrandUpAI = bridge;
})(window);
