import { defineStore } from 'pinia'
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore'

export const useArmadaStore = defineStore('armada', {
  state: () => ({
    items: [] as any[],
    loading: false,
  }),

  actions: {
    async fetchAll() {
      const { $db } = useNuxtApp()
      this.loading = true
      const q = query(collection($db, 'armada'), orderBy('createdAt', 'desc'))
      const snap = await getDocs(q)
      this.items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      this.loading = false
    },

    async create(payload: any) {
      const { $db } = useNuxtApp()
      await addDoc(collection($db, 'armada'), {
        ...payload,
        createdAt: Date.now()
      })
      await this.fetchAll()
    },

    async update(id: string, payload: any) {
      const { $db } = useNuxtApp()
      await updateDoc(doc($db, 'armada', id), payload)
      await this.fetchAll()
    },

    async remove(id: string) {
      const { $db } = useNuxtApp()
      await deleteDoc(doc($db, 'armada', id))
      this.items = this.items.filter(i => i.id !== id)
    }
  }
})
