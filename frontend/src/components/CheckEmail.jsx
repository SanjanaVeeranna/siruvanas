// "We sent you a confirmation email" panel, shared by the signup page and popup.
export default function CheckEmail({ email, action }) {
  return (
    <div className="grid gap-4 text-center">
      <p className="mb-0">
        We’ve sent a confirmation link to <strong className="break-all text-mauve">{email}</strong>. Click it to activate your account, then log in.
      </p>
      <p className="mb-0 text-sm text-muted">Can’t see it? Check your spam folder.</p>
      {action}
    </div>
  )
}
