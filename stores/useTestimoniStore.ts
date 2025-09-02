// stores/useTestimoniStore.ts
import { defineStore } from 'pinia'
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy
} from 'firebase/firestore'

export const useTestimoniStore = defineStore('testimoni', {
  state: () => ({
    items: [] as any[],
    loading: false,
    error: null as string | null
  }),

  actions: {
    // Ambil semua data testimoni
    async fetchAll() {
      try {
        const { $db } = useNuxtApp()
        this.loading = true
        const q = query(
          collection($db, 'testimoni'),
          orderBy('createdAt', 'desc')
        )
        const snap = await getDocs(q)

        this.items = snap.docs.map(d => ({
          id: d.id, // Firestore document ID
          ...d.data()
        }))
      } catch (err: any) {
        this.error = err.message
        console.error('Fetch testimonis error:', err)
      } finally {
        this.loading = false
      }
    },

    // Tambah testimoni baru
    async create(payload: {
      name: string
      description: string
      rate: number
      city: string
    }) {
      try {
        const { $db } = useNuxtApp()

        // Validasi rate (1, 1.5, 2, dst - 5)
        const validRates = Array.from({ length: 9 }, (_, i) => 1 + i * 0.5)
        if (!validRates.includes(payload.rate)) {
          throw new Error('Rate harus di antara 1 dan 5, kelipatan 0.5')
        }

        const createdAt = Date.now()
        const docRef = await addDoc(collection($db, 'testimoni'), {
          name: payload.name,
          description: payload.description,
          rate: payload.rate,
          city: payload.city,
          createdAt
        })

        // Masukkan ke state tanpa fetch ulang
        this.items.unshift({
          id: docRef.id,
          ...payload,
          createdAt
        })
      } catch (err: any) {
        this.error = err.message
        console.error('Create testimoni error:', err)
      }
    },

    // Update testimoni
    async update(id: string, payload: any) {
      try {
        const { $db } = useNuxtApp()
        const ref = doc($db, 'testimoni', id)
        await updateDoc(ref, payload)

        // Update di state
        this.items = this.items.map(item =>
          item.id === id ? { ...item, ...payload } : item
        )
      } catch (err: any) {
        this.error = err.message
        console.error('Update testimoni error:', err)
      }
    },

    // Hapus testimoni
    async remove(id: string) {
      try {
        const { $db } = useNuxtApp()
        const ref = doc($db, 'testimoni', id)
        await deleteDoc(ref)

        // Hapus dari state
        this.items = this.items.filter(i => i.id !== id)
      } catch (err: any) {
        this.error = err.message
        console.error('Delete testimoni error:', err)
      }
    }
  }
})
