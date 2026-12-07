function UserCard({ user }) { 
    return ( 
        <article className="user-card"> 
            <h3>{user.name}</h3> 
            <p><strong>Username:</strong> {user.username}</p> 
            <p><strong>Email:</strong> {user.email}</p> 
            <p><strong>Website:</strong> {user.website}</p> 
            <p><strong>City:</strong> {user.address.city}</p> 
        </article> 
    ); 
}

export default UserCard;