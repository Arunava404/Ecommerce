import react from 'react'

function User({ isOnline }) {
    if (isOnline) {
        return (
            <div>user is online</div>
        )
    }
    return null
}
export default User