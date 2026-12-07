import { useEffect, useState } from "react"; 
import UserCard from "./UserCard.jsx"; 
  
function UserList() { 
  const [users, setUsers] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(""); 
  
  useEffect(() => { 
    const controller = new AbortController(); 
  
    async function fetchUsers() { 
      try { 
        setLoading(true); 
        setError(""); 
  
        const response = await fetch( 
          "https://jsonplaceholder.typicode.com/users", 
          { signal: controller.signal } 
        ); 
  
        if (!response.ok) { 
          throw new Error(`Ошибка сервера: ${response.status}`); 
        } 
  
        const data = await response.json(); 
        setUsers(data); 
      } catch (err) { 
        if (err.name !== "AbortError") { 
          setError(err.message); 
        } 
      } finally { 
        if (!controller.signal.aborted) { 
          setLoading(false); 
        } 
      } 
    } 
  
    fetchUsers(); 
  
    return () => controller.abort(); 
  }, []); 
  
  if (loading) { 
    return <p className="message">Загрузка пользователей...</p>; 
  } 

   if (error) { 
    return <p className="error">Не удалось загрузить данные: {error}</p>; 
  } 
  
  if (users.length === 0) { 
    return <p className="message">Пользователи не найдены.</p>; 
  } 
  
  return ( 
    <section className="user-list"> 
      {users.map(user => ( 
        <UserCard key={user.id} user={user} /> 
      ))} 
    </section> 
  ); 
} 
  
export default UserList; 