import { useState } from "react"
import { useParams } from "react-router-dom"

const UserPage = () => {
    const { id } = useParams('')
    const [user, setUser] = useState([])

    const user1 = {
        name: 'Jone',
        id: 1
    }

    setUser.id(user1)

    const user2 = {
        name: 'Alex',
        id: 2
    }

    setUser.id(user2)

    return (
        <h1>User Page</h1>,
        <h3>(user.id)</h3>
    )
}

export default UserPage