import { createContext, useState } from 'react'

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Alice',
    email: 'alice@example.com'
  })

  const switchUser = () =>
    setUser((u) =>
      u.name === 'Alice'
        ? { name: 'Bob', email: 'bob@example.com' }
        : { name: 'Alice', email: 'alice@example.com' }
    )

  return (
    <UserContext.Provider value={{ user, setUser, switchUser }}>
      {children}
    </UserContext.Provider>
  )
}