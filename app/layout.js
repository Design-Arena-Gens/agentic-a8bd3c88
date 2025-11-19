export const metadata = {
  title: 'BWA - Broken Wings Angel',
  description: 'Dark glitch-style angel emblem with cyberpunk aesthetic',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
