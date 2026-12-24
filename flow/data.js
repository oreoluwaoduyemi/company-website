const StudioXData = {
  get(key) {
    return JSON.parse(localStorage.getItem("studiox_" + key) || "[]");
  },

  save(key, data) {
    localStorage.setItem("studiox_" + key, JSON.stringify(data));
  },

  add(key, item) {
    const items = this.get(key);
    items.push(item);
    this.save(key, items);
    return items;
  },

  update(key, id, changes) {
    const items = this.get(key).map(item =>
      item.id === id ? { ...item, ...changes } : item
    );
    this.save(key, items);
    return items;
  },

  remove(key, id) {
    const items = this.get(key).filter(item => item.id !== id);
    this.save(key, items);
    return items;
  }
};