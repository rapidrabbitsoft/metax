import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'faviconx-configs';

export function getAllConfigs() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveConfig(name, data, id = null) {
  const configs = getAllConfigs();
  const now = new Date().toISOString();
  let config;
  if (id) {
    // Update existing
    config = configs.find(c => c.id === id);
    if (config) {
      config.name = name;
      config.data = data;
      config.lastModified = now;
    }
  }
  if (!id || !config) {
    // New config
    config = {
      id: uuidv4(),
      name,
      data,
      lastModified: now,
    };
    configs.push(config);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(configs));
  return config.id;
}

export function deleteConfig(id) {
  const configs = getAllConfigs().filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(configs));
}

export function getConfig(id) {
  return getAllConfigs().find(c => c.id === id);
}

export function exportConfigs() {
  const configs = getAllConfigs();
  return JSON.stringify(configs, null, 2);
}

export function importConfigs(json, merge = true) {
  let imported;
  try {
    imported = JSON.parse(json);
    if (!Array.isArray(imported)) throw new Error('Invalid format');
  } catch (e) {
    throw new Error('Invalid JSON');
  }
  const configs = merge ? getAllConfigs() : [];
  // Merge by id, or add new
  imported.forEach(newConfig => {
    const idx = configs.findIndex(c => c.id === newConfig.id);
    if (idx !== -1) {
      configs[idx] = newConfig;
    } else {
      configs.push(newConfig);
    }
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(configs));
}

export function resetConfigs() {
  localStorage.removeItem(STORAGE_KEY);
} 