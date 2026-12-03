// Usage: npm run admin:hash -w server -- "your-password"
import bcrypt from 'bcryptjs'

const password = process.argv[2]
if (!password) {
  console.error('Usage: npm run admin:hash -w server -- "your-password"')
  process.exit(1)
}
console.log(bcrypt.hashSync(password, 12))
