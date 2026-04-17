import { useContext } from 'react'
import { UserContext } from './context/UserContext'

export default function SwitchUser() {
  const { switchUser } = useContext(UserContext)
  return <button onClick={switchUser}>Switch User</button>
}