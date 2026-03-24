import Link from "next/link";
import NavBar from "@/client_components/nav-link";
import sql from 'better-sqlite3';
const db = sql('example.db');

function getUsers() {
    return db.prepare('SELECT * FROM users').all();
} 
async function MealPage({ params }) {     
    const result = await params;  
    
    const users = await getUsers();
    return (    
        <div>
            <NavBar />
            
            <h1>111 Meal Page - {result.slug}</h1>
            <p>Welcome to the meal page! Here you can find delicious meal recipes and ideas.</p>

            <h3>Users List</h3>
            <ul>
                {
                users.map((user) => {
                        return <li key={user.id}> {user.name}  </li>
                    })
                }
            </ul>
        </div>
    );
}               
export default MealPage;