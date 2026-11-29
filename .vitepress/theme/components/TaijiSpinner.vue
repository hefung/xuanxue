<template>
  <div class="taiji-stage">
    <svg class="taiji-glow" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffdd70" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#ffdd70" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#glowGrad)"/>
    </svg>

    <svg ref="taijiRef" class="taiji-body" viewBox="0 0 100 100">
      <defs>
        <radialGradient id="bodyGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#e3c88f"/>
          <stop offset="65%" stop-color="#c9a96a"/>
          <stop offset="100%" stop-color="#a8863f"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="47" fill="url(#bodyGrad)"/>
      <path d="M50,3 A47,47 0 0 1 50,97 A23.5,23.5 0 0 1 50,50 A23.5,23.5 0 0 0 50,3 Z" fill="#161616"/>
      <circle cx="50" cy="26.5" r="4.3" fill="#161616"/>
      <circle cx="50" cy="73.5" r="4.3" fill="#e3c88f"/>
    </svg>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const taijiRef = ref(null)
let rafId = null
let deg = 0
const perFrame = 360 / 36 / 60

function animate() {
  deg += perFrame
  if (taijiRef.value) {
    taijiRef.value.style.transform = `rotate(${deg}deg)`
  }
  rafId = requestAnimationFrame(animate)
}

onMounted(() => {
  setTimeout(() => animate(), 30)
})
onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.taiji-stage {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: clamp(180px, 22vw, 280px);
  height: clamp(180px, 22vw, 280px);
  pointer-events: none;
  z-index: 0;
}
@media (min-width: 1024px) {
  .taiji-stage {
    width: 280px;
    height: 280px;
  }
}
.taiji-glow,
.taiji-body {
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}
.taiji-body {
  shape-rendering: geometricPrecision;
}
</style>