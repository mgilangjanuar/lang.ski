import Card, { CardContent, CardFooter } from '@/components/card'
import Header from '@/components/header'
import type { Message } from '@/lib/db'
import { dateFormat } from '@/lib/utils'
import { useRouter, type MetaProps } from 'buntal'
import { useCallback, useEffect, useState } from 'react'

export const $ = {
  _meta: {
    title: 'Ask Me Anything',
    description: 'Have a question? Ask me anything here.'
  } satisfies MetaProps
}

export default function Ama() {
  const r = useRouter()
  const [messages, setMessages] = useState<Message[]>([])

  const fetchMessages = useCallback(async (page: number = 1) => {
    const res = await fetch(`/api/messages?page=${page}`)
    if (res.ok) {
      const data = await res.json()
      setMessages(data)
    }
  }, [])

  useEffect(() => {
    fetchMessages()
  }, [fetchMessages])

  return <div className="pb-8 space-y-8 max-w-4xl mx-auto">
    <Header />
    <div className="container max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="space-y-4">
          {messages.filter((_, i) => i % 3 === 0).map((message) => (
            <Card key={message.id} className="cursor-pointer max-w-sm mx-auto" onClick={() => r.push(`/ama/${message.id}`)}>
              <CardContent>
                {message.message.trim()}
              </CardContent>
              <CardFooter className="text-sm text-current/70 border-t border-gray-100 pt-4">
                {dateFormat(message.created_at)}
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="space-y-4">
          {messages.filter((_, i) => i % 3 === 1).map((message) => (
            <Card key={message.id} className="cursor-pointer max-w-sm mx-auto" onClick={() => r.push(`/ama/${message.id}`)}>
              <CardContent>
                {message.message.trim()}
              </CardContent>
              <CardFooter className="text-sm text-current/70 border-t border-gray-100 pt-4">
                {dateFormat(message.created_at)}
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="space-y-4">
          {messages.filter((_, i) => i % 3 === 2).map((message) => (
            <Card key={message.id} className="cursor-pointer max-w-sm mx-auto" onClick={() => r.push(`/ama/${message.id}`)}>
              <CardContent>
                {message.message.trim()}
              </CardContent>
              <CardFooter className="text-sm text-current/70 border-t border-gray-100 pt-4">
                {dateFormat(message.created_at)}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </div>
}
