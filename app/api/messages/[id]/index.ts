import { db, Message } from '@/lib/db'
import { h } from '@buntal/http'

export const GET = h((req, res) => {
  const data = db.query('SELECT * FROM messages WHERE id = ?1 LIMIT 1')
    .as(Message)
    .get(req.params.id as string)
  if (!data) {
    return res.status(404).json({ error: 'Message not found' })
  }
  return res.json(data)
})
