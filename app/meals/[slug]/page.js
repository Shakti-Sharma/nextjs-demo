import Link from "next/link";

function MealPage(params) {       
    
    return (    
        <div>
            <h1>Meal Page - {params.slug}</h1>
            <p>Welcome to the meal page! Here you can find delicious meal recipes and ideas.</p>
            <p> <Link href="/meals">Go to Meals</Link></p>
            <p> <Link href="/meals/share">Go to Share Meals</Link></p>
            <p> <Link href="/community">Go to Community</Link></p>
        </div>
    );
}               
export default MealPage;