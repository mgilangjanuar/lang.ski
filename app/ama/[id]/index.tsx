import Header from '@/components/header'
import type { Message } from '@/lib/db'
import { cn } from '@/lib/utils'
import type { Req } from '@buntal/http'
import type { MetaProps } from 'buntal'
import { useCallback, useEffect, useState } from 'react'

export const $ = async (req: Req) => {
  const resp = await fetch(`${new URL(req.url).origin}/api/messages/${req.params.id}`)
  const json = await resp.json()
  const og = `${new URL(req.url).origin}/og.png?v=0.0.2&metadata=${btoa(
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

export default function AmaDetail({ params, data }: Readonly<{ params: { id: string }, data?: Awaited<ReturnType<typeof $>> }>) {
  const [messages, setMessages] = useState<Message[]>([])

  const fetchMessage = useCallback(async () => {
    if (!params.id) return
    const res = await fetch(`/api/messages/${params.id}`)
    if (res.ok) {
      const data = await res.json()
      const messages = [data]

      const fetchChildren = async (id: string): Promise<Message | null> => {
        const res = await fetch(`/api/messages?reply_to=${id}`)
        if (res.ok) {
          const data = await res.json()
          return data[0] || null
        }
        return null
      }

      let lastMessage: Message | null = data
      while (lastMessage) {
        lastMessage = await fetchChildren(lastMessage.id)
        if (lastMessage) messages.push(lastMessage)
      }

      setMessages(messages)
    }
  }, [params.id])

  useEffect(() => {
    fetchMessage()
  }, [fetchMessage])

  return <div className="pb-8 space-y-8 max-w-4xl mx-auto">
    <Header />
    {data?._meta && (
      <div className="container prose max-w-full">
        <img src={data._meta.og?.image} alt="Open Graph Image" className="w-full h-auto rounded-md shadow" />
      </div>
    )}
    {messages.slice(1).map((message, i) => (
      <div className={cn('container ml-0 prose md:prose-lg max-w-full whitespace-pre-line', i > 0 ? 'border-l-4 ml-4 border-current/10 pl-6' : '')} key={message.id}>
        <p>
          {message.message.trim()}
        </p>
      </div>
    ))}
  </div>
}
