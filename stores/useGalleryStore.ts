// stores/useGalleryStore.ts
import { defineStore } from 'pinia'
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore'

export const useGalleryStore = defineStore('gallery', {
  state: () => ({
    items: [] as any[],
    loading: false
  }),
  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const { $db } = useNuxtApp()
        const snap = await getDocs(collection($db, 'gallery'))
        this.items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      } finally {
        this.loading = false
      }
    },
    async create(item: { title: string; image: string }) {
      const { $db } = useNuxtApp()
      const docRef = await addDoc(collection($db, 'gallery'), item)
      this.items.push({ id: docRef.id, ...item })
    },
    async remove(id: string) {
      const { $db } = useNuxtApp()
      await deleteDoc(doc($db, 'gallery', id))
      this.items = this.items.filter(i => i.id !== id)
    }
  }
})
