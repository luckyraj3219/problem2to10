import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null
        }

        const users = [
          { id: '1', name: 'Admin User', email: 'admin@example.com', role: 'admin' },
          { id: '2', name: 'Regular User', email: 'user@example.com', role: 'user' },
          { id: '3', name: 'Guest User', email: 'guest@example.com', role: 'guest' }
        ]

        const user = users.find(u => 
          u.email === credentials.username && 
          credentials.password === 'password123'
        )

        if (user) {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          }
        }

        return null
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.role = token.role
      }
      return session
    }
  },
  pages: {
    signIn: '/auth/signin',
  },
  session: {
    strategy: 'jwt',
  }
})

export { handler as GET, handler as POST }

