import { Meta, type MetaProps } from 'buntal'

export default function RootLayout({
  children,
  data
}: Readonly<{
  children: React.ReactNode
  data?: {
    _meta: MetaProps
  }
}>) {
  return (
    <html lang="en">
      <head>
        <Meta
          {...{
            title: '//lang.ski',
            description: 'Thoughts from a random technical founder and software engineer',
            og: {
              image: 'https://lang.ski/og.png',
              type: 'website',
              site_name: '//lang.ski',
              url: 'https://lang.ski'
            },
            twitter: {
              image: 'https://lang.ski/og.png',
              card: 'summary_large_image'
            },
            author: 'M Gilang Januar',
            ...(data?._meta || {})
          }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="/globals.css?v=0.0.4" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Noto+Sans:ital,wght@0,100..900;1,100..900&family=Noto+Serif:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
