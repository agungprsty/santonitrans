<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Testimoni</h2>
      <button
        @click="openModal()"
        class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm"
      >
        + Tambah Testimoni
      </button>
    </div>

    <!-- Table Wrapper -->
    <div class="overflow-x-auto bg-white border rounded-xl shadow-sm">
      <table class="w-full min-w-full text-sm">
        <thead class="bg-slate-100 text-left">
          <tr>
            <th class="px-4 py-2 whitespace-nowrap">Nama</th>
            <th class="px-4 py-2 whitespace-nowrap">Kota</th>
            <th class="px-4 py-2">Deskripsi</th>
            <th class="px-4 py-2 whitespace-nowrap">Rate</th>
            <th class="px-4 py-2 whitespace-nowrap">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in s.items"
            :key="item.id"
            class="border-t hover:bg-slate-50"
          >
            <td class="px-4 py-2 font-medium">{{ item.name }}</td>
            <td class="px-4 py-2">{{ item.city }}</td>
            <td class="px-4 py-2 max-w-xs truncate">{{ item.description }}</td>
            <td class="px-4 py-2">{{ item.rate }}</td>
            <td class="px-4 py-2 flex gap-2">
              <button
                @click="openModal(item)"
                class="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-xs"
              >
                Edit
              </button>
              <button
                @click="remove(item.id)"
                class="px-3 py-1 rounded bg-rose-500 hover:bg-rose-600 text-white text-xs"
              >
                Hapus
              </button>
            </td>
          </tr>
          <tr v-if="s.items.length === 0">
            <td colspan="5" class="text-center text-slate-500 text-sm py-4">
              Belum ada testimoni.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    >
      <div
        class="bg-white rounded-xl p-6 max-w-md md:max-w-lg shadow-lg relative"
      >
        <h3 class="text-lg font-semibold mb-4">
          {{ editingId ? 'Edit Testimoni' : 'Tambah Testimoni' }}
        </h3>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <input
              v-model="form.name"
              placeholder="Nama"
              class="w-full border rounded-lg px-3 py-2"
            />
            <p v-if="errors.name" class="text-red-500 text-sm mt-1">
              {{ errors.name }}
            </p>
          </div>

          <div>
            <input
              v-model="form.city"
              placeholder="Kota"
              class="w-full border rounded-lg px-3 py-2"
            />
            <p v-if="errors.city" class="text-red-500 text-sm mt-1">
              {{ errors.city }}
            </p>
          </div>

          <div>
            <textarea
              v-model="form.description"
              placeholder="Deskripsi"
              rows="3"
              class="w-full border rounded-lg px-3 py-2"
            />
            <p v-if="errors.description" class="text-red-500 text-sm mt-1">
              {{ errors.description }}
            </p>
          </div>

          <div>
            <label class="block text-sm font-medium mb-1">Rate</label>
            <select
              v-model.number="form.rate"
              class="w-full border rounded-lg px-3 py-2"
            >
              <option v-for="r in validRates" :key="r" :value="r">{{ r }}</option>
            </select>
            <p v-if="errors.rate" class="text-red-500 text-sm mt-1">
              {{ errors.rate }}
            </p>
          </div>

          <div class="flex justify-end gap-2 mt-4">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 rounded-lg border text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTestimoniStore } from '~/stores/useTestimoniStore'

definePageMeta({ layout: 'admin' })

const s = useTestimoniStore()

// Modal states
const showModal = ref(false)
const editingId = ref<string | null>(null)

// valid rate 1–5 (kelipatan 0.5)
const validRates = Array.from({ length: 9 }, (_, i) => 1 + i * 0.5)

const form = ref({
  name: '',
  city: '',
  description: '',
  rate: 5
})

const errors = ref<{ [key: string]: string }>({})

const validate = () => {
  errors.value = {}
  if (!form.value.name || form.value.name.length < 1 || form.value.name.length > 20) {
    errors.value.name = 'Nama wajib 1–20 karakter.'
  }
  if (!form.value.city || form.value.city.length < 1 || form.value.city.length > 20) {
    errors.value.city = 'Kota wajib 1–20 karakter.'
  }
  if (!form.value.description || form.value.description.length < 1 || form.value.description.length > 100) {
    errors.value.description = 'Deskripsi wajib 1–100 karakter.'
  }
  if (!validRates.includes(form.value.rate)) {
    errors.value.rate = 'Rate harus 1–5 (kelipatan 0.5).'
  }
  return Object.keys(errors.value).length === 0
}

const openModal = (item: any = null) => {
  if (item) {
    editingId.value = item.id
    form.value = {
      name: item.name,
      city: item.city,
      description: item.description,
      rate: item.rate
    }
  } else {
    editingId.value = null
    form.value = { name: '', city: '', description: '', rate: 5 }
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingId.value = null
  form.value = { name: '', city: '', description: '', rate: 5 }
  errors.value = {}
}

const handleSubmit = async () => {
  if (!validate()) return
  if (editingId.value) {
    await s.update(editingId.value, form.value)
  } else {
    await s.create(form.value)
  }
  closeModal()
}

const remove = async (id: string) => {
  if (confirm('Yakin ingin menghapus testimoni ini?')) {
    await s.remove(id)
  }
}

onMounted(() => s.fetchAll())
</script>
