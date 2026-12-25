import { createPinia, defineStore, setActivePinia } from 'pinia'
import { beforeEach, vi } from 'vitest'
import { computed, onScopeDispose, reactive, ref, shallowRef, watch } from 'vue'

// Nuxt bu işlevleri kendiliğinden içe aktarır; testlerde Nuxt çalışmadığı için elle tanımlanır
for (const [name, value] of Object.entries({ computed, defineStore, onScopeDispose, reactive, ref, shallowRef, watch })) {
  vi.stubGlobal(name, value)
}

beforeEach(() => setActivePinia(createPinia()))
