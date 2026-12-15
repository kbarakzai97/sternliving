// Social / listing links shared by the top bar and footer.
// Icons are 24x24 stroke paths; the consuming CSS sets fill/stroke.
const socials = [
  {
    label: 'Instagram',
    handle: '@sternlifeal',
    href: 'https://www.instagram.com/sternlifeal',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" />
      </>
    ),
  },
  {
    label: 'Google',
    handle: 'Google',
    href: 'https://www.google.com/maps/search/?api=1&query=Stern+Life+Assisted+Living+Frederick+MD',
    icon: (
      <>
        <path d="M20.5 12H12" />
        <path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" />
      </>
    ),
  },
]

export default socials
