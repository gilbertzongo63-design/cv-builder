import { useRef } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { ImagePlus, X } from 'lucide-react'

export default function PhotoUpload() {
  const { cv, setHasPhoto, setPhotoUrl } = useAppStore()
  const fileInputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setPhotoUrl(reader.result)
    reader.readAsDataURL(file)
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-800">Photo de profil</h3>
        <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
          <input type="checkbox" checked={cv.hasPhoto} onChange={(e) => setHasPhoto(e.target.checked)} />
          Inclure une photo
        </label>
      </div>

      {cv.hasPhoto && (
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-100 border flex items-center justify-center overflow-hidden">
            {cv.photoUrl ? (
              <img src={cv.photoUrl} alt="profil" className="w-full h-full object-cover" />
            ) : (
              <ImagePlus size={20} className="text-gray-400" />
            )}
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="text-xs font-medium px-3 py-1.5 rounded-md bg-gray-100 hover:bg-gray-200"
          >
            Choisir une image
          </button>
          {cv.photoUrl && (
            <button onClick={() => setPhotoUrl(null)} className="text-xs text-red-500 flex items-center gap-1">
              <X size={12} /> Retirer
            </button>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </div>
      )}
    </div>
  )
}
