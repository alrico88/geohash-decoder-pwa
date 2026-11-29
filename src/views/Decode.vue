<template lang="pug">
van-row
  van-col(:span="24")
    van-row
      van-col(:span="24")
        geohash-map(:polygons="mapPolygons", :marker="mapMarker", :bbox="mapBBox")
    van-row
      van-col(:span="24")
        .block-title Geohash to Decode
    van-row
      van-col(:span="24")
        van-form
          van-field(
            v-model="geohash",
            name="Geohash",
            label="Geohash",
            placeholder="Ex. ezy"
          )
          van-notice-bar(
            text="The entered geohash has invalid characters",
            left-icon="warning-o",
            color="#890000",
            background="#ffb1b1",
            v-show="invalidGeohash"
          )
    van-row
      van-col(:span="24")
        .block-title Decoded coordinates
    van-row
      van-col(:span="24")
        van-cell(title="Latitude", :value="decoded.latitude")
        van-cell(title="Longitude", :value="decoded.longitude")
        van-button.mt(
          block,
          v-if="validInput",
          @click="copy(JSON.stringify(decoded))"
        ) Copy center to clipboard
        van-button.mt(
          block,
          v-if="validInput",
          @click="copy(JSON.stringify(decodedPoly))"
        ) Copy GeoJSON to clipboard
</template>

<script setup>
import {computed, ref} from 'vue';
import GeohashMap from '@/components/GeohashMap.vue';
import {decode, getBoundsFromHash, getPolygonFromHash} from '@/helpers/geohash';
import {useCopy} from '@/composables/useCopy';

defineOptions({name: 'Decode'});

const {copy} = useCopy();

const geohash = ref('');

const validGeohashChars = '0123456789bcdefghjkmnpqrstuvwxyz';

const validInput = computed(() => geohash.value !== '');
const decoded = computed(() => decode(geohash.value));
const decodedBBox = computed(() => getBoundsFromHash(geohash.value));
const decodedPoly = computed(() => getPolygonFromHash(geohash.value));
const invalidGeohash = computed(() => geohash.value.split('').some((d) => !validGeohashChars.includes(d)));

const showOnMap = computed(() => validInput.value && !invalidGeohash.value);
const mapPolygons = computed(() => (showOnMap.value ? [decodedPoly.value] : []));
const mapMarker = computed(() => (showOnMap.value ? [decoded.value.longitude, decoded.value.latitude] : null));
// ngeohash bbox is [minLat, minLon, maxLat, maxLon]; MapLibre wants lon first.
const mapBBox = computed(() => {
  if (!showOnMap.value) {
    return null;
  }
  const [minLat, minLon, maxLat, maxLon] = decodedBBox.value;
  return [minLon, minLat, maxLon, maxLat];
});
</script>

<style scoped lang="scss">
.mt {
  margin-top: 10px;
}
</style>
