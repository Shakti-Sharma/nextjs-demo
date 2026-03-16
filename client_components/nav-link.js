'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/client_components/nav-link.module.css";
function NavBar() {
    const path = usePathname(); // This will trigger a re-render when the pathname changes


    return (
        <nav>
            <ul>
                <li><Link href="/meals" className={path === "/meals" ? styles.active : ""}>Meals</Link></li>
                <li><Link href="/meals/sds" className={ (path.startsWith("/meals/") &&  path !== "/meals/share") ? styles.active : ""}>Meals List</Link></li>
                
                <li><Link href="/meals/share" className={path.startsWith("/meals/share") ? styles.active : ""}>Share Meals</Link></li>
                <li><Link href="/community" className={path.startsWith("/community") ? styles.active : ""}>Community</Link></li>
            </ul>
        </nav>
    );
}

export default NavBar;