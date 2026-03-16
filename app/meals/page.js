import Link from "next/link";
import NavBar from "@/client_components/nav-link";

function MealsPage() {
    return (
        <div>
            <NavBar />
            <h1>Meals Page Imp</h1>
            <p>Welcome to the meals page! Here you can find delicious meal recipes and ideas.</p>
            <p> <Link href="/meals">Go to Meals</Link></p>
            <p> <Link href="/meals/share">Go to Share Meals</Link></p>
            <p> <Link href="/community">Go to Community</Link></p>
        </div>
    );
}

export default MealsPage;   