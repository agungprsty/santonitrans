import { createClient } from '@supabase/supabase-js'

let supabaseUrl: string
let supabaseKey: string

// ambil dari runtimeConfig (Nuxt 3/4 cara terbaru)
if (typeof useRuntimeConfig === 'function') {
  const config = useRuntimeConfig()
  supabaseUrl = config.public.supabaseUrl
  supabaseKey = config.public.supabaseKey
} else {
  // fallback kalau dipanggil di luar context Nuxt
  supabaseUrl = process.env.NUXT_PUBLIC_SUPABASE_URL || ''
  supabaseKey = process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || ''
}

export const supabase = createClient(supabaseUrl, supabaseKey)
