import { h } from '@buntal/http'
import { ImageResponse } from '@vercel/og'

export const GET = h(async (req) => {
  const metadata = req.query?.metadata ? JSON.parse(
    atob(req.query.metadata)
  ) : null as {
    title?: string
    description?: string
    footer?: string
  } | null
  return new ImageResponse(metadata ? (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        backgroundColor: '#fff',
        color: '#000',
        padding: '0 80px',
        backgroundImage: `url(${new URL(req.url).origin}/bg.png)`,
        backgroundSize: 'cover',
      }}
    >
      {metadata.title ? <div style={{
        display: 'flex',
        fontSize: 52,
        fontWeight: 600,
        lineHeight: 1.2,
        textWrap: 'balance',
      }}>
        {metadata.title}
      </div> : <></>}
      <div style={{
        display: 'flex',
        marginTop: 40,
        fontSize: 32,
        lineHeight: 1.5,
        textWrap: 'balance',
      }}>
        {(metadata.description || '').substring(0, metadata.title ? 180 : 420)}
      </div>
      <div style={{
        display: 'flex',
        marginTop: 80,
        fontSize: 32,
        lineHeight: 1.5,
        opacity: 0.6,
      }}>
        {metadata.footer || '//lang'}
      </div>
    </div>
  ) : (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        backgroundColor: '#fff',
        color: '#000',
        padding: '0 80px',
        backgroundImage: `url(${new URL(req.url).origin}/bg.png)`,
        backgroundSize: 'cover',
      }}
    >
      <div style={{
        display: 'flex',
        fontSize: 52,
        lineHeight: 1.5,
        textWrap: 'balance',
        fontWeight: 600,
      }}>
        {'//lang'}
      </div>
    </div>
  ),
  {
    width: 1200,
    height: 630,
    fonts: [
      {
        name: 'Noto Sans',
        style: 'normal',
        weight: 400,
        data: await (
          await fetch('https://cdn.jsdelivr.net/fontsource/fonts/noto-sans@latest/latin-400-normal.ttf')
        ).arrayBuffer(),
      },
      {
        name: 'Noto Sans',
        style: 'normal',
        weight: 600,
        data: await (
          await fetch('https://cdn.jsdelivr.net/fontsource/fonts/noto-sans@latest/latin-600-normal.ttf')
        ).arrayBuffer(),
      },
    ]
  })
})
