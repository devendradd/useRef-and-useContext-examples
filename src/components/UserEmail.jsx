import { useContext } from 'react'
import { UserContext } from './context/UserContext'

export default function UserEmail() {
  const { user } = useContext(UserContext)
  return <div>User email: {user.email}</div>
}