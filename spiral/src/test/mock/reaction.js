class MockReaction {
  constructor(data = {}) {
    this.emoji = data.emoji || { name: '👍', id: null, toString: () => '👍' };
    this.message = data.message || null;
    this.users = new Map();
    this.count = data.count || 1;
    this.me = data.me || false;
  }

  async addUser(user) {
    this.users.set(user.id, user);
    this.count = this.users.size;
  }

  async removeUser(user) {
    this.users.delete(user.id);
    this.count = this.users.size;
  }

  async remove(user) {
    this.users.delete(user?.id);
    this.count = this.users.size;
  }
}

module.exports = MockReaction;
