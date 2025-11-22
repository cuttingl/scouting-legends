<script setup>
import { ref } from 'vue';
import { http } from '../services/http.ts';

defineProps({
  msg: {
    type: String,
    required: true,
  },
})

const regions = ['EUW', 'NA', 'KR'];
const loading = ref(false);
const error = ref(null);
const data = ref(null);
const active = ref(null);

async function fetchRegion(region) {
  active.value = region;
  loading.value = true;
  error.value = null;
  data.value = null;
  try {
    const res = await http.get(`/api/region/${region.toLowerCase()}`);
    data.value = res.data;
  } catch (e) {
    error.value = e?.response?.data?.message || e.message || 'Request failed';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="hello-wrapper">
    <nav class="nav-regions">
      <button
        v-for="r in regions"
        :key="r"
        type="button"
        :disabled="loading && active === r"
        @click="fetchRegion(r)"
        :style="active === r ? 'background:#3a3d42' : ''"
      >
        {{ r }}
      </button>
    </nav>
    <div v-if="loading" style="margin-top:1rem;font-size:.85rem;">Loading {{ active }}...</div>
    <div v-else-if="error" style="margin-top:1rem;color:#f55;font-size:.85rem;">{{ error }}</div>
    <pre v-else-if="data" style="margin-top:1rem;max-width:480px;font-size:.7rem;white-space:pre-wrap;">{{ data }}</pre>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 1024px) {
  .greetings h1,
  .greetings h3 {
    text-align: left;
  }
}

.hello-wrapper {
  /* centered layout */
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.nav-regions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  /* removed sticky + margin */
  background: #1e1f22;
  padding: 0.5rem 1rem;
  border: 1px solid #2a2c30;
  border-radius: 8px;
}

.nav-regions button {
  background: #2d2f33;
  color: #fff;
  border: 1px solid #3f4247;
  padding: 0.5rem 1.1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background .15s, transform .15s;
}

.nav-regions button:hover {
  background: #3a3d42;
}

.nav-regions button:active {
  transform: translateY(1px);
}
</style>
