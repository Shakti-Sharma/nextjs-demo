import Link from "next/link";
export default function NewsPage() {
    
    return (
        <div>
            <h1>News Page</h1>
            <p>Welcome to the news page! Here you can find the latest news and updates.</p>
            <Link href="/news/id">Show News Detail Page</Link>
        </div>
    );
}