<script setup lang="ts">
defineProps<{ name: 'visitors' | 'commission' | 'shipping' | 'customers' | 'stores' }>()
</script>

<template>
  <svg class="art" viewBox="0 0 140 80" aria-hidden="true">
    <path stroke="#e2dcd9" d="M0 79h140" />
    <template v-if="name === 'visitors'">
      <path fill="#fff" stroke="#ddd" stroke-width="2" d="M1 2h85v40H1z" /><path fill="#e2701f" d="M0 0h87v5H0z" />
      <path stroke="#e2701f" stroke-width="2.500" d="M21 15h22M21 23h34M21 31h28" /><path stroke="#ddd" stroke-width="2.500" d="M45 15h20M57 23h8M51 31h14" />
      <g fill="#2f2e41"><circle cx="103" cy="19" r="5" /><path d="M96 26h13l5 14-4 9h-13zM97 48h6l-1 30h-4zM104 48h6l-1 30h-4z" /><path d="m97 27 3 5-13 4-1-3z" /></g>
      <circle cx="86" cy="34" r="2" fill="#f0a88a" />
    </template>
    <template v-else-if="name === 'commission'">
      <g fill="#f8e3d8"><circle cx="26" cy="36" r="10" /><circle cx="100" cy="13" r="12" /><circle cx="56" cy="30" r="8" /></g>
      <path fill="#2f2e41" d="M12 46h42v5H12z" /><text x="64" y="74">%</text>
      <g fill="#e2701f"><circle cx="8" cy="58" r="4" /><circle cx="14" cy="66" r="4" /><circle cx="131" cy="56" r="4" /><circle cx="126" cy="65" r="4" /></g>
      <ellipse cx="69" cy="77" rx="66" ry="3" fill="#2f2e41" />
    </template>
    <template v-else-if="name === 'shipping'">
      <path fill="#fff" stroke="#ddd" d="m18 50 30-4 8 6v26H18z" /><circle cx="19" cy="52" r="6" fill="#e2701f" /><path fill="none" stroke="#fff" stroke-width="1.600" d="m16 52 2 2 4-4" />
      <path fill="#d8691f" d="m38 14 27-4 2 18-27 3z" /><path stroke="#9c4511" stroke-dasharray="2 2" d="m39 19 26-3" />
      <g fill="#2f2e41"><circle cx="72" cy="7" r="6" /><path d="M66 14h12l4 25H67zM68 38h7l-3 40h-4zM75 38h7l5 40h-4z" /><path d="M66 78h8v-3h-6zM81 78h9v-3h-7z" /></g>
      <path stroke="#f0a88a" stroke-width="3" d="m76 20-13 3" />
    </template>
    <template v-else-if="name === 'customers'">
      <path fill="#ececec" d="M36 48q0-6 8-6h58q8 0 8 6v20H36z" /><path fill="#d4d4d4" d="M29 56q0-5 5-5t5 5v8h68v-8q0-5 5-5t5 5v22H29z" />
      <g fill="#2f2e41"><circle cx="103" cy="42" r="5" /><path d="m98 48 10 2v13H92zM94 63 78 52l-12 10-2-4 14-11 19 9z" /></g>
      <path stroke="#f0a88a" stroke-width="2.500" d="m100 52-9-3" /><path fill="#e2701f" d="m88 44 4 1-1 6-4-1z" /><path fill="#fff" stroke="#ddd" d="M60 14h12v11H60z" /><circle cx="66" cy="19" r="2" fill="#e2701f" />
    </template>
    <template v-else>
      <path fill="#d9d9d9" d="M12 30h80v48H12z" /><path fill="#fff" d="M19 37h15v10H19zM37 37h24v10H37zM64 37h22v10H64zM19 50h27v10H19zM49 50h12v10H49zM64 50h22v10H64zM19 63h15v9H19zM37 63h24v9H37zM64 63h22v9H64z" />
      <path fill="#e2701f" d="M56 1a19 19 0 0 1 19 19c0 13-19 28-19 28S37 33 37 20A19 19 0 0 1 56 1z" /><path fill="#fff" d="m56 9 9 8v11H47V17z" /><circle cx="56" cy="55" r="3" fill="#e2701f" />
      <path fill="#e4e4e4" d="M124 3c10 12 15 26 14 38s-6 20-14 20-13-8-14-20 4-26 14-38z" /><path stroke="#bbb" d="M124 20v58" /><path fill="#2f2e41" d="M106 39c5 6 8 13 7 19s-3 10-7 10-7-4-7-10 2-13 7-19z" /><path stroke="#2f2e41" d="M106 60v18" />
    </template>
  </svg>
</template>

<style scoped>
.art {
  display: block;
  width: 140px;
  height: 80px;
}

text {
  fill: #2f2e41;
  font-family: Georgia, serif;
  font-size: 84px;
  font-weight: 700;
}
</style>
