<template lang="pug">
van-row
  geohash-map(:polygons="mapPolygons", :marker="mapMarker", :bbox="mapBBox")
  .block-title Geohash to display
  van-dropdown-menu
    van-dropdown-item(v-model="precision", :options="precisions")
  .block-title Your position encoded as geohashes
  van-loading.pl(v-if="location.loading && location.available") Getting coordinates
  van-empty(
    v-if="!location.available",
    image="error",
    description="Geolocation not supported"
  )
  van-cell-group(v-if="geohashes.length > 0")
    van-cell(
      v-for="item of geohashes",
      :key="item.precision",
      :title="'Precision ' + item.precision",
      :label="sizes[item.precision]",
      :value="item.geohash",
      @click="copy(item.geohash)"
    )
</template>

<script setup>
import {computed, onMounted, reactive, ref} from 'vue';
import GeohashMap from '@/components/GeohashMap.vue';
import sizes from '@/helpers/sizes';
import {encodeAllPrecisions} from '@/helpers/geohash';
import {useCopy} from '@/composables/useCopy';

const {copy} = useCopy();

const myCoords = reactive({
  latitude: null,
  longitude: null,
});
const location = reactive({
  available: true,
  loading: true,
});

const precision = ref(8);
const precisions = Array.from({length: 12}, (_, i) => ({
  text: `Precision ${i + 1}`,
  value: i + 1,
}));

const geohashes = computed(() => {
  if (myCoords.latitude === null) {
    return [];
  }
  return encodeAllPrecisions(myCoords.latitude, myCoords.longitude).reverse();
});

const selectedGeohash = computed(() => geohashes.value.find((d) => d.precision === precision.value) ?? null);
const mapPolygons = computed(() => (selectedGeohash.value ? [selectedGeohash.value.polygon] : []));
const mapMarker = computed(() => (myCoords.latitude === null ? null : [myCoords.longitude, myCoords.latitude]));
const mapBBox = computed(() => selectedGeohash.value?.bbox ?? null);

onMounted(() => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        location.loading = false;
        myCoords.latitude = position.coords.latitude;
        myCoords.longitude = position.coords.longitude;
      },
      (err) => {
        console.error(err);
        location.available = false;
      },
    );
  } else {
    location.available = false;
  }
});
</script>

<style scoped>
.pl {
  padding-left: 10px;
}
</style>
