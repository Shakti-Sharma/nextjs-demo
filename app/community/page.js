import Link from 'next/link';
import NavBar from '@/client_components/nav-link';

function CommunityPages() { 
    return (        
        <div>
            <NavBar />
            <h1>Community Pages</h1>
            <p>Welcome to the community pages! Here you can connect with other members of the community, share your thoughts and ideas, and participate in discussions.</p>
            <p> <Link href="/meals">Go to Meals</Link></p>
            <p> <Link href="/meals/share">Go to Share Meals</Link></p>
            <p> <Link href="/community">Go to Community</Link></p>

        </div>
    );
}       
export default CommunityPages;  