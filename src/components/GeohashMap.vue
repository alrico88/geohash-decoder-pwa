<template lang="pug">
mgl-map(
  :map-style="settings.styleURL",
  :bounds="initialBounds",
  :fit-bounds-options="fitOptions",
  :attribution-control="false",
  height="calc(50vh - 50px)",
  @map:load="onLoad",
  @map:click="onClick"
)
  mgl-navigation-control(:show-compass="false")
  mgl-attribution-control(:compact="true")
  mgl-geo-json-source(source-id="geohashes", :data="polygonCollection")
    mgl-fill-layer(layer-id="geohashes-fill", :paint="fillPaint")
    mgl-line-layer(layer-id="geohashes-line", :paint="linePaint")
  mgl-marker(v-if="marker", :coordinates="marker")
</template>

<script setup>
import {computed, shallowRef, watch} from 'vue';
import {
  MglMap,
  MglNavigationControl,
  MglAttributionControl,
  MglGeoJsonSource,
  MglFillLayer,
  MglLineLayer,
  MglMarker,
} from '@indoorequal/vue-maplibre-gl';
import {useSettingsStore} from '@/store/settings';

const props = defineProps({
  // GeoJSON polygon features to draw.
  polygons: {type: Array, default: () => []},
  // [lon, lat] for the marker, or null.
  marker: {type: Array, default: null},
  // [minLon, minLat, maxLon, maxLat] to fit the camera to, or null.
  bbox: {type: Array, default: null},
  // Styles for the polygons; the Encode view draws many nested cells faintly.
  fillOpacity: {type: Number, default: 0.2},
  lineOpacity: {type: Number, default: 1},
});

const emit = defineEmits(['click']);

const settings = useSettingsStore();
const map = shallowRef(null);

const initialBounds = [-45, -45, 45, 45];
const fitOptions = {padding: 20, maxZoom: 22};

const polygonCollection = computed(() => ({
  type: 'FeatureCollection',
  features: props.polygons,
}));

const color = '#3388ff';
const fillPaint = computed(() => ({'fill-color': color, 'fill-opacity': props.fillOpacity}));
const linePaint = computed(() => ({'line-color': color, 'line-width': 2, 'line-opacity': props.lineOpacity}));

function fit(bbox) {
  if (map.value && bbox) {
    map.value.fitBounds(bbox, fitOptions);
  }
}

function onLoad({map: loaded}) {
  map.value = loaded;
  fit(props.bbox);
}

function onClick({event}) {
  emit('click', {latitude: event.lngLat.lat, longitude: event.lngLat.lng});
}

watch(() => props.bbox, fit);
</script>
