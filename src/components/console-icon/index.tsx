'use client'

import Image from 'next/image'
import { useState } from 'react'
import { getBasePath } from '../../lib/project/get-base-path'
import { withBasePath } from '../../lib/project/with-base-path'

type ConsoleIconProps = {
  slug: string
  size?: number
  // MUI's Tab passes its spacing class here; without it the label touches
  // the icon.
  className?: string
}

const FALLBACK_ICON = 'console'

// Decorative: the console's name is always rendered next to the icon, so the
// image has an empty alt and screen readers do not hear it twice.
export function ConsoleIcon({
  slug,
  size = 28,
  className,
}: ConsoleIconProps) {
  const [iconName, setIconName] = useState(slug)

  return (
    <Image
      src={withBasePath(`/consoles/${iconName}.svg`, getBasePath())}
      alt=""
      width={size}
      height={size}
      unoptimized
      className={className}
      // Sized by height. Square logos stay square; the wide PlayStation and
      // Xbox wordmarks may grow up to 2.5 times wider instead of shrinking.
      style={{
        height: size,
        width: 'auto',
        maxWidth: size * 2.5,
        objectFit: 'contain',
      }}
      onError={() => setIconName(FALLBACK_ICON)}
    />
  )
}
