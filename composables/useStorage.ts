import { supabase } from '~/utils/supabase'

export const useStorage = () => {
  const bucket = 'santonitrans'

  const uploadFile = async (file: File) => {
    const fileName = `${Date.now()}-${file.name}`
    const { error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file)

    if (error) throw error

    const { data: { publicUrl } } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName)

    return publicUrl
  }

  const deleteFile = async (url: string) => {
    // extract path dari public URL
    const path = url.split(`/storage/v1/object/public/${bucket}/`)[1]
    if (!path) return

    const { error } = await supabase.storage
      .from(bucket)
      .remove([path])

    if (error) throw error
  }

  const listFiles = async (): Promise<string[]> => {
    const { data, error } = await supabase.storage
      .from(bucket)
      .list('', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } })

    if (error) throw error

    return data.map(item => {
      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(item.name)
      return publicUrl
    })
  }

  return { uploadFile, deleteFile, listFiles }
}
