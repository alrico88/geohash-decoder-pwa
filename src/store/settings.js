import {defineStore} from 'pinia';
import {computed, ref} from 'vue';

const STORAGE_KEY = 'settings';
// Key used by vuex-persist in the Vue 2 version of the app.
const LEGACY_STORAGE_KEY = 'vuex';

// OpenFreeMap vector styles. Keys match the old CARTO raster ones so a saved
// choice keeps working.
const mapStyles = {
  color: 'https://tiles.openfreemap.org/styles/liberty',
  light: 'https://tiles.openfreemap.org/styles/positron',
  dark: 'https://tiles.openfreemap.org/styles/dark',
};

// Seed the new storage key from the old vuex-persist one, once, so saved
// options survive the upgrade.
function migrateLegacyState() {
  try {
    if (localStorage.getItem(STORAGE_KEY) !== null) {
      return;
    }
    const legacy = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY));
    if (legacy && legacy.mapStyle in mapStyles) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({mapStyle: legacy.mapStyle}));
    }
  } catch {
    // Unreadable or missing legacy state: start from defaults.
  }
}

export const useSettingsStore = defineStore(STORAGE_KEY, () => {
  migrateLegacyState();

  const mapStyle = ref('color');
  const styleURL = computed(() => mapStyles[mapStyle.value] ?? mapStyles.color);

  function changeMapStyle(newStyle) {
    mapStyle.value = newStyle;
  }

  return {mapStyle, styleURL, changeMapStyle};
}, {
  persist: {
    key: STORAGE_KEY,
    pick: ['mapStyle'],
  },
});
