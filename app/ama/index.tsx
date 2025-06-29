import Button from '@/components/button'
import Card, { CardContent, CardFooter } from '@/components/card'
import Checkbox from '@/components/checkbox'
import Header from '@/components/header'
import ArrowUp from '@/components/icons/arrow-up.svg' with { type: 'text' }
import Textarea from '@/components/textarea'
import type { Message } from '@/lib/db'
import { dateFormat } from '@/lib/utils'
import { Svg, useRouter, type MetaProps } from 'buntal'
import { useCallback, useEffect, useState } from 'react'

export const $ = {
  _meta: {
    title: 'Ask Me Anything',
    description: 'Have a question? Ask me anything here.'
  } satisfies MetaProps
}

export default function Ama() {
  const r = useRouter()
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])

  const fetchMessages = useCallback(async (page: number = 1) => {
    const res = await fetch(`/api/messages?page=${page}`)
    if (res.ok) {
      const data = await res.json()
      setMessages(prev => [...data, ...prev].reduce((acc: Message[], curr) => {
        if (!acc.find(item => item.id === curr.id)) {
          acc.push(curr)
        }
        return acc
      }, []))
    }
  }, [])

  useEffect(() => {
    fetchMessages()
  }, [fetchMessages])

  return <div className="pb-8 space-y-8 max-w-4xl mx-auto">
    <Header />
    <div className="container space-y-8">
      <form className="space-y-2" onSubmit={async (e) => {
        e.preventDefault()
        const data = Object.fromEntries(new FormData(e.currentTarget).entries())
        console.log('Submitting message:', data)
      }}>
        <Textarea
          name="message"
          maxLength={420}
          value={input}
          onChange={({ target }) => setInput(target.value)}
          onKeyDown={e => {
            if (e.key.toLowerCase() === 'enter' && e.metaKey) {
              e.preventDefault()
              if (input.trim()) {
                e.currentTarget.form?.requestSubmit()
              }
            }
          }}
        />
        <div className="flex justify-end gap-4 w-full">
          <Checkbox name="encrypt" id="encrypt">
            Encrypt
          </Checkbox>
          <Button className="flex gap-2 items-center" aria-label="Post a message" disabled={!input.trim()} type="submit">
            <Svg className="[&>svg]:size-4" src={ArrowUp} />
            Post
          </Button>
        </div>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-4">
          {messages.filter((_, i) => i % 3 === 0).map((message) => (
            <Card key={message.id} className="cursor-pointer" onClick={() => r.push(`/ama/${message.id}`)}>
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
            <Card key={message.id} className="cursor-pointer" onClick={() => r.push(`/ama/${message.id}`)}>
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
            <Card key={message.id} className="cursor-pointer" onClick={() => r.push(`/ama/${message.id}`)}>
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
