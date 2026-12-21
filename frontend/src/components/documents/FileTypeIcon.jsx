import { FileImage, FileText, FileType2 } from 'lucide-react'

const TYPE_STYLES = {
  pdf: {
    icon: FileText,
    className: 'border-rose-500/25 bg-rose-500/10 text-rose-300',
    label: 'PDF',
  },
  docx: {
    icon: FileType2,
    className: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
    label: 'DOCX',
  },
  png: {
    icon: FileImage,
    className: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-300',
    label: 'PNG',
  },
  jpg: {
    icon: FileImage,
    className: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    label: 'JPG',
  },
}

function FileTypeIcon({ fileType, size = 'md' }) {
  const normalized = (fileType || '').toLowerCase()
  const config = TYPE_STYLES[normalized] || TYPE_STYLES.pdf
  const Icon = config.icon
  const boxClass = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-lg'
  const iconClass = size === 'sm' ? 'h-4 w-4' : 'h-4.5 w-4.5'

  return (
    <div
      className={`flex shrink-0 items-center justify-center border ${boxClass} ${config.className}`}
      title={config.label}
    >
      <Icon className={iconClass} />
    </div>
  )
}

export default FileTypeIcon
