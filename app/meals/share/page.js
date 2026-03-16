import Link from "next/link";
import NavBar from "@/client_components/nav-link";


function ShareMealsPage() { 
    return (
        <div>
            <NavBar />
            <h1>Share Your Meals</h1>
            <p>Welcome to the share meals page! Here you can share your favorite meal recipes and ideas with others.</p>
            <p> <Link href="/meals">Go to Meals</Link></p>
            <p> <Link href="/meals/share">Go to Share Meals</Link></p>
            <p> <Link href="/community">Go to Community</Link></p>
        </div>
        
    );
}               
export default ShareMealsPage;