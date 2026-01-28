<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useStore } from 'vuex'
import mapboxgl from 'mapbox-gl'

const store = useStore()
const mapContainer = ref(null)
let map = null

// Set up Mapbox access token
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN

onMounted(() => {
  // Initialize map with state from store
  const mapState = store.state.map
  
  map = new mapboxgl.Map({
    container: mapContainer.value,
    style: mapState.style,
    center: mapState.center,
    zoom: mapState.zoom,
    bearing: mapState.bearing,
    pitch: mapState.pitch
  })

  // Add navigation controls
  map.addControl(new mapboxgl.NavigationControl())
  map.addControl(new mapboxgl.ScaleControl())
  map.addControl(new mapboxgl.FullscreenControl())

  // Map → Vuex: Update store on map interactions
  map.on('moveend', () => {
    const center = map.getCenter()
    store.commit('SET_CENTER', [center.lng, center.lat])
  })

  map.on('zoomend', () => {
    store.commit('SET_ZOOM', map.getZoom())
  })

  map.on('rotateend', () => {
    store.commit('SET_BEARING', map.getBearing())
  })

  map.on('pitchend', () => {
    store.commit('SET_PITCH', map.getPitch())
  })
})

// Vuex → Map: Watch for state changes and update map
watch(() => store.state.map.center, (newCenter) => {
  if (map && map.getCenter().lng !== newCenter[0] || map.getCenter().lat !== newCenter[1]) {
    map.setCenter(newCenter)
  }
})

watch(() => store.state.map.zoom, (newZoom) => {
  if (map && map.getZoom() !== newZoom) {
    map.setZoom(newZoom)
  }
})

watch(() => store.state.map.bearing, (newBearing) => {
  if (map && map.getBearing() !== newBearing) {
    map.setBearing(newBearing)
  }
})

watch(() => store.state.map.pitch, (newPitch) => {
  if (map && map.getPitch() !== newPitch) {
    map.setPitch(newPitch)
  }
})

watch(() => store.state.map.style, (newStyle) => {
  if (map && map.getStyle() && map.getStyle().name !== newStyle) {
    map.setStyle(newStyle)
  }
})

onBeforeUnmount(() => {
  if (map) {
    map.remove()
  }
})
</script>

<template>
  <div ref="mapContainer" class="map-container"></div>
</template>

<style scoped>
.map-container {
  width: 100vw;
  height: 100vh;
}
</style>