import { db, Message } from '@/lib/db'
import { privateDecrypt } from 'crypto'

const id = process.argv[2]
if (!id) {
  console.error('Usage: bun decrypt.ts <message_id>')
  process.exit(1)
}

const message = db.query('SELECT * FROM messages WHERE id = ?').as(Message).get(id)
if (!message) {
  console.error(`Message with id ${id} not found`)
  process.exit(1)
}

const text = message.user_id ? privateDecrypt(process.env.PRIVATE_KEY!, Buffer.from(message.message, 'base64')) : message.message
console.log(text.toString('utf-8'))
