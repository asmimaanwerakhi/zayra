import { useEffect, useState, type FormEvent } from 'react'
import { ImagePlus, LoaderCircle } from 'lucide-react'
import {
  adminApi,
  getAdminApiError,
  type AdminProduct,
} from '../../lib/admin-api'

interface AdminProductFormProps {
  onCreated: (product: AdminProduct) => void
}

const initialForm = {
  name: '',
  description: '',
  category: '',
  price: '',
  stock: '',
}

export default function AdminProductForm({ onCreated }: AdminProductFormProps) {
  const [form, setForm] = useState(initialForm)
  const [image, setImage] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handleImageChange(file: File | undefined) {
    setError('')
    setImage(file ?? null)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!image) {
      setError('Choose a product image before publishing.')
      return
    }

    setError('')
    setIsSaving(true)
    const formData = new FormData()
    Object.entries(form).forEach(([key, value]) => formData.append(key, value))
    formData.append('image', image)

    try {
      const { data } = await adminApi.post<{ product: AdminProduct }>(
        '/admin/products',
        formData,
      )
      onCreated(data.product)
      setForm(initialForm)
      setImage(null)
      setPreviewUrl(null)
    } catch (requestError) {
      setError(getAdminApiError(requestError, 'Could not publish the product. Try again.'))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-5">
          <label className="block space-y-2 text-sm font-medium">
            Product name
            <input
              className="h-12 w-full rounded-xl border border-stone-200 px-4 outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100"
              maxLength={120}
              minLength={2}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
              value={form.name}
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block space-y-2 text-sm font-medium">
              Category
              <select
                className="h-12 w-full rounded-xl border border-stone-200 bg-white px-4 outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100"
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                required
                value={form.category}
              >
                <option value="">Select category</option>
                <option>Set Collection</option>
                <option>Shirt Outfit</option>
                <option>T-Shirt</option>
                <option>Jacket</option>
              </select>
            </label>
            <label className="block space-y-2 text-sm font-medium">
              Price
              <input
                className="h-12 w-full rounded-xl border border-stone-200 px-4 outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100"
                min="0.01"
                onChange={(event) => setForm({ ...form, price: event.target.value })}
                required
                step="0.01"
                type="number"
                value={form.price}
              />
            </label>
          </div>

          <label className="block space-y-2 text-sm font-medium">
            Description
            <textarea
              className="min-h-32 w-full resize-y rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100"
              maxLength={3000}
              minLength={5}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              required
              value={form.description}
            />
          </label>

          <label className="block space-y-2 text-sm font-medium">
            Stock quantity
            <input
              className="h-12 w-full rounded-xl border border-stone-200 px-4 outline-none focus:border-neutral-700 focus:ring-4 focus:ring-neutral-100 sm:max-w-52"
              min="0"
              onChange={(event) => setForm({ ...form, stock: event.target.value })}
              required
              step="1"
              type="number"
              value={form.stock}
            />
          </label>
        </div>

        <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-stone-300 bg-stone-50 text-center transition hover:border-neutral-700">
          {previewUrl ? (
            <img alt="Product preview" className="h-full min-h-64 w-full object-cover" src={previewUrl} />
          ) : (
            <span className="flex flex-col items-center gap-3 px-5 text-neutral-500">
              <ImagePlus size={30} />
              <span className="text-sm font-medium text-neutral-800">Choose product image</span>
              <span className="text-xs">PNG, JPEG, or WebP · up to 8 MB</span>
            </span>
          )}
          <input
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={(event) => handleImageChange(event.target.files?.[0])}
            required
            type="file"
          />
        </label>
      </div>

      {error && <p className="mt-5 text-sm text-red-700" role="alert">{error}</p>}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-6">
        <p className="text-xs text-neutral-500">
          Product image is optimized by Cloudinary on delivery.
        </p>
        <button
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSaving}
          type="submit"
        >
          {isSaving && <LoaderCircle className="animate-spin" size={17} />}
          {isSaving ? 'Publishing…' : 'Publish product'}
        </button>
      </div>
    </form>
  )
}
