const LOGO_FULL = '/logo.png'

export default function BrandLogo({ className = '', iconOnly = false, loading = 'eager' }) {
  const src = iconOnly ? '/logo-icon.png' : LOGO_FULL
  const dimensions = iconOnly
    ? { width: 40, height: 40 }
    : { width: 156, height: 52 }

  return (
    <img
      src={src}
      alt="Brand Marketers"
      className={className}
      width={dimensions.width}
      height={dimensions.height}
      loading={loading}
      decoding="async"
    />
  )
}