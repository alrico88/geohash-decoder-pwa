<template lang="pug">
van-row
  van-col(:span="24")
    van-row
      van-col(:span="24")
        geohash-map(
          :polygons="mapPolygons",
          :marker="mapMarker",
          :bbox="mapBBox",
          :fill-opacity="0.1",
          :line-opacity="0.2",
          @click="onMapClick"
        )
    van-row
      van-col(:span="24")
        .block-title Encoded geohashes {{ geohashes.length > 0 ? '(Tap to copy and focus)' : '' }}
    van-row(v-if="geohashes.length === 0")
      van-col(:span="24")
        van-cell(icon="warn-o", title="Tap on the map to encode a point")
    van-row(v-if="geohashes.length > 0")
      van-col(:span="24")
        van-cell(
          v-for="item of geohashes",
          :key="item.precision",
          :title="'Precision ' + item.precision",
          :label="sizes[item.precision]",
          :value="item.geohash",
          @click="drawGeohash(item.geohash)"
        )
</template>

<script setup>
import {computed, reactive, ref, watch} from 'vue';
import GeohashMap from '@/components/GeohashMap.vue';
import sizes from '@/helpers/sizes';
import {encodeAllPrecisions, getBoundsFromHash} from '@/helpers/geohash';
import {useCopy} from '@/composables/useCopy';

const {copy} = useCopy();
const mapBBox = ref(null);

const coordinate = reactive({
  latitude: null,
  longitude: null,
});

const geohashes = computed(() => {
  if (coordinate.latitude === null) {
    return [];
  }
  return encodeAllPrecisions(coordinate.latitude, coordinate.longitude);
});

const mapPolygons = computed(() => geohashes.value.map((d) => d.polygon));
const mapMarker = computed(() => (coordinate.latitude === null ? null : [coordinate.longitude, coordinate.latitude]));

watch(geohashes, (list) => {
  if (list.length > 0) {
    mapBBox.value = list[0].bbox;
  }
});

function onMapClick({latitude, longitude}) {
  coordinate.latitude = latitude;
  coordinate.longitude = longitude;
}

function drawGeohash(geohash) {
  copy(geohash, {duration: 2000});
  // ngeohash bbox is [minLat, minLon, maxLat, maxLon]; MapLibre wants lon first.
  const [minLat, minLon, maxLat, maxLon] = getBoundsFromHash(geohash);
  mapBBox.value = [minLon, minLat, maxLon, maxLat];
}
</script>

<style lang="scss">
.help-text {
  margin-left: 10px;
}
</style>
