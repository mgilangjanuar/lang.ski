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
  const [encrypt, setEncrypt] = useState(false)
  const [pubKey, setPubKey] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])

  const fetchMessages = useCallback(async (page: number = 1) => {
    const res = await fetch(`/api/messages?page=${page}`)
    if (res.ok) {
      const data = await res.json()
      setMessages(prev => [...prev, ...data].reduce((acc: Message[], curr) => {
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

  useEffect(() => {
    if (pubKey) {
      localStorage.setItem('pub_key', pubKey)
    }
  }, [pubKey])

  useEffect(() => {
    const storedPubKey = localStorage.getItem('pub_key')
    if (storedPubKey) {
      setPubKey(storedPubKey)
    }
  }, [])

  return <div className="pb-8 space-y-8 max-w-4xl mx-auto">
    <Header />
    <div className="container space-y-8">
      <form className="space-y-2" onSubmit={async (e) => {
        e.preventDefault()
        if (encrypt && !pubKey) {
          alert('Please provide your OpenSSL public key to encrypt the message.')
          return
        }

        let uid: string | null = null
        if (pubKey) {
          const userRes = await fetch('/api/users', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              pub_key: pubKey
            })
          })
          const user = await userRes.json()
          if (!userRes.ok) {
            alert(user.error || 'Failed to create user')
            return
          }
          uid = user.id
        }

        const res = await fetch('/api/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: input.trim(),
            user_id: uid,
          })
        })
        if (!res.ok) {
          const error = await res.json()
          alert(error.error || 'Failed to post message')
          return
        }
        setInput('')
        setEncrypt(false)
        fetchMessages(1)
      }}>
        <Textarea
          name="message"
          maxLength={420}
          value={input}
          onChange={({ target }) => setInput(target.value)}
          placeholder="Ask me anything..."
          required
          onKeyDown={e => {
            if (e.key.toLowerCase() === 'enter' && e.metaKey) {
              e.preventDefault()
              if (input.trim()) {
                e.currentTarget.form?.requestSubmit()
              }
            }
          }}
        />
        {encrypt && (
          <div>
            <Textarea
              name="pubkey"
              placeholder="Your OpenSSL public key"
              value={pubKey ?? ''}
              onChange={({ target }) => setPubKey(target.value)}
              required={encrypt}
            />
            <p className="text-[0.8rem] text-current/70">
              I will encrypt the answer to your question with your public key. <a href="https://cryptotools.net/rsagen" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">See</a> this for guidance.
            </p>
          </div>
        )}
        <div className="flex justify-end gap-4 w-full">
          <Checkbox name="encrypt" id="encrypt" checked={encrypt} onChange={setEncrypt}>
            encrypt
          </Checkbox>
          <Button className="flex gap-2 items-center" aria-label="Post a message" disabled={!input.trim()} type="submit">
            <Svg className="[&>svg]:size-4" src={ArrowUp} />
            post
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
      <div className="flex justify-center">
        <Button variant="ghost" onClick={() => fetchMessages(Math.ceil(messages.length / 20) + 1)} disabled={messages.length % 20 !== 0}>
          Load more
        </Button>
      </div>
    </div>
  </div>
}
