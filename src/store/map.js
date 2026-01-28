export default {
  state: {
    center: [-74.5, 40],
    zoom: 9,
    bearing: 0,
    pitch: 0,
    style: 'mapbox://styles/mapbox/standard'
  },

  mutations: {
    SET_CENTER(state, center) {
      state.center = center
    },
    
    SET_ZOOM(state, zoom) {
      state.zoom = zoom
    },
    
    SET_BEARING(state, bearing) {
      state.bearing = bearing
    },
    
    SET_PITCH(state, pitch) {
      state.pitch = pitch
    },
    
    SET_STYLE(state, style) {
      state.style = style
    }
  },

  actions: {
    setCenter({ commit }, center) {
      commit('SET_CENTER', center)
    },
    
    setZoom({ commit }, zoom) {
      commit('SET_ZOOM', zoom)
    },
    
    setBearing({ commit }, bearing) {
      commit('SET_BEARING', bearing)
    },
    
    setPitch({ commit }, pitch) {
      commit('SET_PITCH', pitch)
    },
    
    setStyle({ commit }, style) {
      commit('SET_STYLE', style)
    }
  }
}