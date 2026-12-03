// Two linked nodes: the product is about connecting steps.
export default function BrandMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0E1A2B" />
      <path d="M11 11v4.5a3 3 0 0 0 3 3h4.5" fill="none" stroke="#1F4BFF" strokeWidth="2.2" />
      <circle cx="11" cy="10" r="3.2" fill="#F7F9FB" />
      <circle cx="21.5" cy="18.5" r="3.2" fill="#FF6A1A" />
    </svg>
  )
}
