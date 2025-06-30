import { db, Message, User } from '@/lib/db'
import { publicEncrypt } from 'crypto'

const id = process.argv[2]
const replyMessage = process.argv[3]
if (!id) {
  console.error('Usage: bun reply.ts <message_id> <reply_message>')
  process.exit(1)
}
if (!replyMessage) {
  console.error('Usage: bun reply.ts <message_id> <reply_message>')
  process.exit(1)
}

const message = db.query('SELECT * FROM messages WHERE id = ?').as(Message).get(id)
if (!message) {
  console.error(`Message with id ${id} not found`)
  process.exit(1)
}

const user = message.user_id ? db.query('SELECT * FROM users WHERE id = ?').as(User).get(message.user_id) : null

db.query('INSERT INTO messages (user_id, reply_to, message) VALUES ($user_id, $reply_to, $message)')
  .run({
    $user_id: user?.id || null,
    $reply_to: message.id,
    $message: user ? publicEncrypt(user.pub_key, Buffer.from(replyMessage)).toString('base64') : replyMessage
  })

console.log(`Replied to message ${id}`)
