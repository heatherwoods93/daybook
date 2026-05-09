import {
  FileText,
  Film,
  FolderOpen,
  LayoutTemplate,
  Link as LinkIcon,
  Plus,
  GraduationCap,
  ClipboardList,
} from 'lucide-react'

// Icon map

const RESOURCE_ICONS = {
  drive: FolderOpen,
  video: Film,
  doc: FileText,
  template: LayoutTemplate,
  link: LinkIcon,
  add: Plus,
  lessons: ClipboardList,
  course: GraduationCap,
  grades: FileText,
}

// Pill

export default function ResourcePill({ resource }) {
  const Icon = RESOURCE_ICONS[resource.type] ?? LinkIcon
  const isAdd = resource.type === 'add'

  function handleClick(event) {
    event.stopPropagation()
    if (!resource.url) event.preventDefault()
  }

  return (
    <a
      className={`resource-pill ${isAdd ? 'resource-pill--add' : ''}`}
      href={resource.url ?? '#'}
      onClick={handleClick}
    >
      <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
      <span>{resource.label}</span>
    </a>
  )
}
