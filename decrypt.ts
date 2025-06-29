import { privateDecrypt } from 'crypto'

const text = privateDecrypt(process.env.PRIVATE_KEY!, Buffer.from(process.argv[2] as string, 'base64'))
console.log(text.toString('utf-8'))
