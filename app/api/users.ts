import { db } from '@/lib/db'
import { h } from '@buntal/http'
import { randomUUIDv7 } from 'bun'

export const POST = h(async (req, res) => {
  const { pub_key, email, name } = await req.json()

  if (!pub_key) {
    return res.status(400).json({ error: 'Public key is required' })
  }

  const id = randomUUIDv7()
  db.query(`
    INSERT INTO users (id, pub_key, email, name)
    VALUES ($id, $pub_key, $email, $name)
  `).run({
    $id: id,
    $pub_key: pub_key,
    $email: email || null,
    $name: name || null,
  })

  return res.json({ id })
})
