<template lang="pug">
van-row
  van-col(:span="24")
    .block-title Style options
    van-field(
      readonly,
      clickable,
      label="Map style",
      :model-value="selectedStyleName",
      placeholder="Choose a map style",
      @click="showMapStylePicker = true"
    )
    van-popup(v-model:show="showMapStylePicker", round, position="bottom")
      van-picker(
        title="Map style",
        :columns="styles",
        :model-value="[settings.mapStyle]",
        @cancel="showMapStylePicker = false",
        @confirm="confirmMapStyle"
      )
        template(#confirm) Save
        template(#cancel) Cancel
</template>

<script setup>
import {computed, ref} from 'vue';
import {useSettingsStore} from '@/store/settings';

const settings = useSettingsStore();

const styles = [
  {text: 'Colourful', value: 'color'},
  {text: 'Light', value: 'light'},
  {text: 'Dark', value: 'dark'},
];

const showMapStylePicker = ref(false);

const selectedStyleName = computed(() => styles.find((d) => d.value === settings.mapStyle)?.text);

function confirmMapStyle({selectedValues}) {
  settings.changeMapStyle(selectedValues[0]);
  showMapStylePicker.value = false;
}
</script>
