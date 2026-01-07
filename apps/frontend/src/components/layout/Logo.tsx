import logoImage from '@/assets/images/logo_rafiq.png'

export const Logo = () => {
  return (
    <div className="size-10 shrink-0 rounded-lg overflow-hidden shadow-sm">
      <img
        src={logoImage}
        alt="RAFIQ Logo"
        className="w-full h-full object-cover"
      />
    </div>
  )
}
