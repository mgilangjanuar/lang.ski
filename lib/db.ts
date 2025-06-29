import { Database } from 'bun:sqlite'

export const db = new Database('db.sqlite')

export function initDatabase() {
  db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      pub_key TEXT NOT NULL,
      email TEXT,
      name TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `).run()

  db.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      reply_to TEXT,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `).run()
}

export class User {
  id: string = ''
  pub_key: string = ''
  email?: string
  name?: string
  created_at: Date = new Date()
}

export class Message {
  id: string = ''
  user_id?: string
  reply_to?: string
  message: string = ''
  created_at: Date = new Date()
}
