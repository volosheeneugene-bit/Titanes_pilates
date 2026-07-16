import Image from 'next/image'
import { cn } from '@/lib/utils'

/** Full lockup: emblem + "SCOUT PILATES ACADEMY" wordmark (dark background baked in). */
export function BrandLockup({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-lockup.png"
      alt="Scout Pilates Academy"
      width={830}
      height={300}
      priority
      className={cn('h-auto w-auto select-none [mix-blend-mode:screen]', className)}
    />
  )
}

/** Standalone Scout Regiment emblem (dark background baked in). */
export function BrandEmblem({
  className,
  priority = false,
}: {
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src="/logo-emblem.png"
      alt="Scout Pilates Academy emblem"
      width={515}
      height={640}
      priority={priority}
      className={cn('h-auto w-auto select-none [mix-blend-mode:screen]', className)}
    />
  )
}
