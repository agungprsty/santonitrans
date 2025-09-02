// stores/useSettingStore.ts
import { defineStore } from 'pinia'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'

type Website = {
  title?: string
  subtitle?: string
  tagline?: string
  subtagline?: string
  logo?: string
}

type About = {
  about_logo?: string
  description?: string
}

type SimpleContent = {
  description?: string
}

type ContactInfo = {
  address?: string
  phone?: string
  email?: string
  instagram?: string
  facebook?: string
  tiktok?: string
}

export const useSettingStore = defineStore('setting', {
  state: () =>
    ({
      website: {
        title: '',
        subtitle: '',
        tagline: '',
        subtagline: '',
        logo: ''
      } as Website,
      about: {
        about_logo: '',
        description: ''
      } as About,
      tos: {
        description: ''
      } as SimpleContent,
      privacy: {
        description: ''
      } as SimpleContent,
      // <-- ditambahkan contactInfo
      contactInfo: {
        address: '',
        phone: '',
        email: '',
        instagram: '',
        facebook: '',
        tiktok: ''
      } as ContactInfo,

      loading: false,
      error: null as string | null,
      lastFetchedAt: null as number | null
    } as any),

  actions: {
    /**
     * Ambil semua setting (website, about, tos, privacy, contactInfo)
     */
    async fetchAll() {
      try {
        const { $db } = useNuxtApp()
        this.loading = true
        this.error = null

        const keys = ['website', 'about', 'tos', 'privacy', 'contactInfo']
        for (const key of keys) {
          try {
            const snap = await getDoc(doc($db, 'settings', key))
            if (snap.exists()) {
              // merge existing state dengan data dari firestore
              // gunakan assign supaya tidak menghapus properti lain
              this[key] = { ...this[key], ...(snap.data() as Record<string, any>) }
            }
          } catch (e: any) {
            // log per-key error tapi lanjutkan fetch kunci lain
            console.error(`Failed to fetch settings/${key}`, e)
          }
        }

        this.lastFetchedAt = Date.now()
      } catch (e: any) {
        this.error = e?.message || 'Gagal fetch settings'
        console.error('fetchAll settings error', e)
      } finally {
        this.loading = false
      }
    },

    /**
     * Simpan/update satu key settings (website|about|tos|privacy|contactInfo)
     * payload = object yang ingin disimpan
     */
    async save(key: string, payload: Record<string, any>) {
      try {
        const { $db } = useNuxtApp()
        const refDoc = doc($db, 'settings', key)
        const snap = await getDoc(refDoc)

        if (snap.exists()) {
          await updateDoc(refDoc, payload)
        } else {
          await setDoc(refDoc, payload)
        }

        // update local store agar sesuai
        this[key] = { ...this[key], ...payload }
        this.lastFetchedAt = Date.now()
      } catch (e: any) {
        this.error = e?.message || `Gagal menyimpan settings/${key}`
        console.error('save settings error', e)
        throw e
      }
    },

    // helper khusus untuk contact (opsional)
    async saveContact(payload: ContactInfo) {
      return this.save('contactInfo', payload as Record<string, any>)
    },

    /**
     * Ambil 1 key saja (jika diperlukan)
     */
    async fetchKey(key: string) {
      try {
        const { $db } = useNuxtApp()
        this.loading = true
        const snap = await getDoc(doc($db, 'settings', key))
        if (snap.exists()) {
          this[key] = { ...this[key], ...(snap.data() as Record<string, any>) }
        }
        this.lastFetchedAt = Date.now()
      } catch (e: any) {
        this.error = e?.message || `Gagal fetch settings/${key}`
        console.error('fetchKey error', e)
      } finally {
        this.loading = false
      }
    }
  },

  // simpan ke localStorage agar cepat di reload
  persist: {
    key: 'settings',
    storage: typeof window !== 'undefined' ? localStorage : undefined
  }
})
