import { useContext } from 'react'
import { UserContext } from './context/UserContext'

export default function UserName() {
  const { user } = useContext(UserContext)
  return <div>User name: {user.name}</div>
}