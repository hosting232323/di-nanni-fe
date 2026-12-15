<template>
  <v-card>
    <v-container style="padding: 6px;">
      <div ref="mapContainer" style="width: 100%; height: 400px;" />
      <div ref="popupContainer" class="ol-popup">
        <v-icon :icon="mdiWindowClose" class="popup-close-btn" aria-label="Chiudi" @click="closePopup"/>
        <div ref="popupContent" class="d-flex flex-column align-start">
          <v-img :src="logo" width="110" height="auto" object-fit style="margin-bottom: 10px;"/>
          <p style="font-size: 13px;" class="mb-1">Via Corfù 13, 70121 Bari</p>
          <a href="https://www.google.com/maps/search/?api=1&query=41.1184,16.8847" target="_blank" rel="noopener noreferrer" class="nav" style="color: #7d2636;">
            <v-icon :icon="mdiDirections" style="font-size: 16px;" class="mr-1"/>
            Navigazione
          </a>
        </div>
        <div class="ol-popup-arrow"></div>
      </div>
    </v-container>
  </v-card>
</template>

<script setup>
import { mdiDirections, mdiWindowClose } from '@mdi/js';
import { onMounted, onBeforeUnmount, ref } from 'vue';
import logo from '@/assets/logo.png';

const mapContainer = ref(null);
let popupContainer = ref(null);
let overlay;
let map;
let observer;

// OpenLayers e' pesante: viene caricato solo quando la mappa sta per entrare nel viewport.
async function initMap() {
  const [
    { default: Map },
    { default: View },
    { default: OSM },
    { default: Feature },
    { default: Point },
    { fromLonLat },
    { default: TileLayer },
    { Icon, Style },
    { default: VectorLayer },
    { default: VectorSource },
    { default: Overlay }
  ] = await Promise.all([
    import('ol/Map'),
    import('ol/View'),
    import('ol/source/OSM'),
    import('ol/Feature'),
    import('ol/geom/Point'),
    import('ol/proj'),
    import('ol/layer/Tile'),
    import('ol/style'),
    import('ol/layer/Vector'),
    import('ol/source/Vector'),
    import('ol/Overlay'),
    import('ol/ol.css')
  ]);

  const iconFeature = new Feature({
    geometry: new Point(fromLonLat([16.8847, 41.1184]))
  });

  const iconStyle = new Style({
    image: new Icon({
      anchor: [0.5, 1],
      anchorXUnits: 'fraction',
      anchorYUnits: 'fraction',
      src: 'image.png',
      scale: 1
    })
  });

  iconFeature.setStyle(iconStyle);

  const vectorSource = new VectorSource({ features: [iconFeature] });
  const vectorLayer = new VectorLayer({ source: vectorSource });

  map = new Map({
    target: mapContainer.value,
    layers: [ new TileLayer({ source: new OSM() }), vectorLayer ],
    view: new View({ center: fromLonLat([16.8847, 41.1184]), zoom: 15 })
  });

  overlay = new Overlay({
    element: popupContainer.value,
    autoPan: true,
    autoPanAnimation: { duration: 250 },
    positioning: 'bottom-center',
    offset: [0, -175]
  });

  map.addOverlay(overlay);

  map.on('singleclick', (evt) => {
    const feature = map.forEachFeatureAtPixel(evt.pixel, f => f);
    if (feature === iconFeature) {
      const coordinate = feature.getGeometry().getCoordinates();
      overlay.setPosition(coordinate);
    } else {
      overlay.setPosition(undefined);
    }
  });
}

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      initMap();
    }
  }, { rootMargin: '300px' });
  observer.observe(mapContainer.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  map?.setTarget(undefined);
});

function closePopup() {
  overlay?.setPosition(undefined);
}
</script>

<style scoped>
.ol-popup {
  position: absolute;
  background: white;
  border-radius: 8px;
  padding: 8px 12px;
  min-width: 220px;
  box-shadow: 0 3px 14px rgba(0, 0, 0, .2);
  pointer-events: auto;
  transform: translateX(-50%);
  white-space: nowrap;
  font-size: 14px;
  text-align: center;
  user-select: none;
  z-index: 1000;
}

.ol-popup-arrow {
  position: absolute;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid white;
  left: 50%;
  bottom: -10px;
  transform: translateX(-50%);
  filter: drop-shadow(0 1px 1px rgba(0,0,0,0.1));
  z-index: 1001;
}

.popup-close-btn {
  position: absolute;
  top: 8px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  line-height: 1;
  color: #999;
  transition: color 0.2s;
  z-index: 1002;
}

.popup-close-btn:hover {
  color: #333;
}
</style>
