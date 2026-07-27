class MockPresence {
  constructor(data = {}) {
    this.user = data.user || null;
    this.guild = data.guild || null;
    this.status = data.status || 'online';
    this.activities = data.activities || [];
    this.clientStatus = data.clientStatus || { desktop: 'online' };
  }

  equals(presence) {
    return this.status === presence?.status;
  }
}

module.exports = MockPresence;
