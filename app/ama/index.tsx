import type { Message } from '@/lib/db'
import type { MetaProps } from 'buntal'
import { useCallback, useState } from 'react'

export const $ = {
  _meta: {
    title: 'Ask Me Anything',
    description: 'Have a question? Ask me anything here.'
  } satisfies MetaProps
}

export default function Ama() {
  const [messages, setMessages] = useState<Message[]>([])

  const fetchMessages = useCallback(async (page: number = 1) => {
    const res = await fetch(`/api/messages?page=${page}`)
    if (res.ok) {
      const data = await res.json()
      setMessages(data)
    }
  }, [])

  return <div className="py-8">
    <div className="container max-w-4xl mx-auto">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure laudantium dolorum incidunt mollitia sunt voluptatibus ipsam at deleniti laborum, officiis in omnis praesentium neque, earum necessitatibus, autem reiciendis minima natus.
    </div>
  </div>
}
