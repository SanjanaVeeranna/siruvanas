import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { useAuthModal } from '../auth/useAuthModal'

// Looks and works like <Link>, but if the visitor isn't logged in it opens the login popup first,
// then takes them to `to` once they're in.
export default function CtaLink({ to, message = 'Login to create your own template.', onClick, ...props }) {
  const { user } = useAuth()
  const { openAuth } = useAuthModal()
  return (
    <Link
      to={to}
      {...props}
      onClick={(e) => {
        onClick?.(e)
        if (!user) {
          e.preventDefault()
          openAuth({ message, next: to })
        }
      }}
    />
  )
}
