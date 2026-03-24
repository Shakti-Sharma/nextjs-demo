import Link from "next/link";

export default function NewsPage({ children }) {
    return (
        <div>
            <h1>Header</h1>
            <p><Link href="/news">News 1</Link></p>
            <p><Link href="/news/test">News 2</Link></p>
            {children}
        </div>
    );
}