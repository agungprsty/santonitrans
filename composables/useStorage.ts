import { supabase } from '~/utils/supabase'

export const useStorage = () => {
  const bucket = 'santonitrans'

  // Upload file ke folder spesifik
  const uploadFile = async (file: File, folder: 'armada' | 'setting' | 'galeri') => {
    const fileName = `${Date.now()}-${file.name}`
    const filePath = `${folder}/${fileName}`

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, file)

    if (error) throw error

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(filePath)

    return publicUrl
  }

  // Delete file by public URL
  const deleteFile = async (url: string) => {
    // contoh url: https://xxx.supabase.co/storage/v1/object/public/santonitrans/armada/123-file.jpg
    const path = url.split(`/storage/v1/object/public/${bucket}/`)[1]
    if (!path) return

    const { error } = await supabase.storage
      .from(bucket)
      .remove([path])

    if (error) throw error
  }

  // List file dari folder
  const listFiles = async (folder: 'armada' | 'setting' | 'galeri'): Promise<string[]> => {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list(folder, { limit: 100, sortBy: { column: 'created_at', order: 'desc' } })

    if (error) throw error

    return data.map(item => {
      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(`${folder}/${item.name}`)
      return publicUrl
    })
  }

  return { uploadFile, deleteFile, listFiles }
}
