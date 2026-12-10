import Signature from '@/components/signature.svg' with { type: 'text' }
import { SITE_URL } from '@/lib/config'
import { Link, Meta, type MetaProps } from 'buntal'
import { useEffect } from 'react'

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
            title: '//lang',
            description: 'Thoughts from a random technical founder and software engineer',
            og: {
              image: `${SITE_URL}/og.png?v=0.0.2`,
              type: 'website',
              site_name: '//lang',
              url: SITE_URL
            },
            twitter: {
              image: `${SITE_URL}/og.png?v=0.0.2`,
              card: 'summary_large_image'
            },
            author: 'M Gilang Januar',
            ...(data?._meta || {})
          }}
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="/globals.css?v=0.0.26" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Noto+Sans:ital,wght@0,100..900;1,100..900&family=Noto+Serif:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" media="print" />
      </head>
      <body style={{ visibility: 'hidden' }}>
        <Template>
          {children}
        </Template>
        <div className="border-t border-current/10 max-w-4xl mx-auto mt-12">
          <div className="container prose max-w-full py-12 text-center text-sm">
            <p className="sm:text-balance text-current/75">
              This is a personal website, not affiliated with any of my employers.
              The views expressed here are my own and do not reflect the views of my employers.
            </p>
            <p className="flex items-center justify-center flex-wrap gap-2 text-current">
              <span>
                © {new Date().getFullYear()} <Link href="/" aria-label="M Gilang Januar">
                  <span
                    className="inline-block [&>svg]:inline-block [&>svg]:w-[72px] [&>svg]:h-auto !my-0 !mx-2"
                    // eslint-disable-next-line @eslint-react/dom/no-dangerously-set-innerhtml
                    dangerouslySetInnerHTML={{ __html: Signature }}
                  />
                </Link>
              </span>
              <span>
                Built with <a className="font-normal text-inherit" href="https://buntaljs.org" target="_blank" rel="noopener noreferrer">Buntal JS</a>
              </span>
            </p>
          </div>
        </div>
      </body>
    </html>
  )
}

function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.body.style.visibility = 'visible'
  }, [])

  return (
    <div className="min-h-screen">
      {children}
    </div>
  )
}
