import { db, Message, User } from '@/lib/db'
import { h } from '@buntal/http'
import { randomUUIDv7 } from 'bun'
import { publicEncrypt } from 'crypto'

export const GET = h((req, res) => {
  const { reply_to, page = 1 } = req.query as {
    reply_to?: string
    page?: string
  }

  const data = db.query('SELECT * FROM messages WHERE reply_to is $reply_to ORDER BY created_at DESC LIMIT $limit OFFSET $offset')
    .as(Message)
    .all({
      $reply_to: reply_to || null,
      $limit: 20,
      $offset: (Number(page) - 1) * 20,
    })
  return res.json(data)
})

export const POST = h(async (req, res) => {
  const { message, user_id, reply_to } = await req.json()

  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
  }

  if (message.length > 420) {
    return res.status(400).json({ error: 'Message is too long, maximum 420 characters' })
  }

  let user: User | null = null
  let realMessage = message
  if (user_id) {
    user = db.query('SELECT * FROM users WHERE id = ?1').as(User).get(user_id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const encrypedData = publicEncrypt(process.env.PUBLIC_KEY!, Buffer.from(message))
    realMessage = encrypedData.toString('base64')
  }

  db.query(`
    INSERT INTO messages (id, user_id, reply_to, message)
    VALUES ($id, $user_id, $reply_to, $message)
  `).run({
    $id: randomUUIDv7(),
    $user_id: user ? user_id : null,
    $reply_to: reply_to || null,
    $message: realMessage,
  })

  return res.json({})
})
