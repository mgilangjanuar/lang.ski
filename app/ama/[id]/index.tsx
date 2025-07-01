import Header from '@/components/header'
import ArrowLeft from '@/components/icons/arrow-left.svg' with { type: 'text' }
import { Message } from '@/lib/db'
import { cn } from '@/lib/utils'
import type { Req } from '@buntal/http'
import { Link, Svg, type MetaProps } from 'buntal'
import { useCallback, useEffect, useState } from 'react'

export const $ = async (req: Req<{ id: string }>) => {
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
      title: `${json.message.slice(0, 55)}${json.message.length > 55 ? '...' : ''}`,
      description: 'Ask me anything at lang.ski/ama',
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
    <Header force>
      <div className="flex items-center gap-4 w-full">
        <Link href="/ama">
          <Svg src={ArrowLeft} className="[&>svg]:size-4 shrink-0" />
        </Link>
        <div className="grid grid-cols-1">
          <span className="truncate font-medium">
            ask me anything
          </span>
        </div>
      </div>
    </Header>
    {messages.map((message, i) => (
      <div className={cn('container ml-0 prose md:prose-lg max-w-full whitespace-pre-line break-words', i > 0 ? 'border-l-4 ml-4 border-current/10 pl-6' : '')} key={message.id}>
        <p>
          {message.message.trim()}
        </p>
      </div>
    ))}
  </div>
}
