class MockDatabase {
  constructor() {
    this._data = {};
  }

  get(key) {
    return this._data[key] ?? null;
  }

  set(key, value) {
    this._data[key] = value;
    return value;
  }

  add(key, amount) {
    const current = typeof this._data[key] === 'number' ? this._data[key] : 0;
    this._data[key] = current + amount;
    return this._data[key];
  }

  subtract(key, amount) {
    return this.add(key, -amount);
  }

  delete(key) {
    const existed = key in this._data;
    delete this._data[key];
    return existed;
  }

  has(key) {
    return key in this._data;
  }

  all() {
    return { ...this._data };
  }

  clear() {
    this._data = {};
  }

  get size() {
    return Object.keys(this._data).length;
  }
}

module.exports = MockDatabase;
