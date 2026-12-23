import { Camera, MessageCircle, Mic, Package, Sparkles, Video, type LucideIcon } from 'lucide-react'

import type { ServiceItem } from '@/lib/siteContent'
import { InstagramIcon, TikTokIcon } from '@/components/social-icons'

const icons: Record<ServiceItem['icon'], LucideIcon> = {
  video: Video,
  camera: Camera,
  package: Package,
  message: MessageCircle,
  mic: Mic,
  sparkles: Sparkles,
}

export function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const Icon = icons[icon] ?? Video
  return <Icon className="size-8 stroke-[1.25]" aria-hidden />
}
