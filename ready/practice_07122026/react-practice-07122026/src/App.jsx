import UserList from "./components/UserList.jsx"; 
import "./App.css"; 
  
function App() { 
  return ( 
    <main className="container"> 
      <h1>Каталог пользователей</h1> 
      <p>Данные загружаются с тестового API.</p> 
      <UserList /> 
    </main> 
  ); 
} 
  
export default App; 