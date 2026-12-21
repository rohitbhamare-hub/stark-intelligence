import {
  ACCEPTED_EXTENSIONS,
  MAX_FILE_SIZE_BYTES,
} from '../data/mockDocumentsData'

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B'
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`
  const mb = kb / 1024
  return `${mb.toFixed(mb >= 10 ? 1 : 2)} MB`
}

export function getNormalizedFileType(filename = '') {
  const parts = filename.split('.')
  if (parts.length < 2) return ''
  const ext = parts.pop().toLowerCase()
  return ext === 'jpeg' ? 'jpg' : ext
}

export function validateUploadFile(file) {
  const rawExt = file.name.includes('.')
    ? file.name.split('.').pop().toLowerCase()
    : ''

  if (!rawExt || !ACCEPTED_EXTENSIONS.includes(rawExt)) {
    return `"${file.name}" is not supported. Allowed types: PDF, DOCX, PNG, JPG.`
  }

  if (file.size === 0) {
    return `"${file.name}" is empty and cannot be queued.`
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `"${file.name}" exceeds the ${formatFileSize(MAX_FILE_SIZE_BYTES)} limit.`
  }

  return null
}

export function formatUploadTimestamp(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${year}-${month}-${day} ${hours}:${minutes}`
}
