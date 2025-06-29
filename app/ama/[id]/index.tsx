import type { Message } from '@/lib/db'
import type { Req } from '@buntal/http'
import type { MetaProps } from 'buntal'
import { useCallback, useEffect, useState } from 'react'

export const $ = async (req: Req) => {
  const resp = await fetch(`${new URL(req.url).origin}/api/messages/${req.params.id}`)
  const json = await resp.json()
  const og = `https://lang.ski/og.png?v=0.0.2&metadata=${btoa(
    JSON.stringify({
      description: json.message,
      footer: 'lang.ski/ama',
    })
  )}`
  return {
    _meta: {
      title: req.params.id,
      description: `Someone asked: ${json.message}`,
      og: {
        image: og,
        type: 'article',
        site_name: '//lang',
        url: `https://lang.ski/ama/${req.params.id}`,
      },
      twitter: {
        image: og,
        card: 'summary_large_image'
      },
    } satisfies MetaProps
  }
}

export default function AmaDetail({ params }: Readonly<{ params: { id: string } }>) {
  const [message, setMessage] = useState<Message>()

  const fetchMessage = useCallback(async () => {
    if (!params.id) return
    const res = await fetch(`/api/messages/${params.id}`)
    if (res.ok) {
      const data = await res.json()
      setMessage(data)
    }
  }, [params.id])

  useEffect(() => {
    fetchMessage()
  }, [fetchMessage])

  return <div>
    {params.id}
  </div>
}
