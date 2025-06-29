import { db, Message, User } from '@/lib/db'
import { h } from '@buntal/http'
import { randomUUIDv7 } from 'bun'
import { publicEncrypt } from 'crypto'

export const GET = h((req, res) => {
  const { pub_key, user_id, page = 1 } = req.query as {
    pub_key?: string
    user_id?: string
    page?: string
  }

  let uid: string | null = user_id || null
  if (uid) {
    const user = db.query('SELECT * FROM users WHERE id = ?1 ORDER BY created_at DESC LIMIT 1').as(User).get(uid)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
  } else if (pub_key) {
    const user = db.query('SELECT * FROM users WHERE pub_key = ?1 ORDER BY created_at DESC LIMIT 1').as(User).get(pub_key)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    uid = user.id
  }

  const data = db.query('SELECT * FROM messages WHERE user_id is ? ORDER BY created_at DESC LIMIT ? OFFSET ?')
    .as(Message)
    .all(uid || null, 20, (Number(page) - 1) * 20)
  return res.json(data)
})

export const POST = h(async (req, res) => {
  const { message, user_id, reply_to } = await req.json()

  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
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
