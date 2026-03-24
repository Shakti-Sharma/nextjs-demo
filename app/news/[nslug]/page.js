export default async function NewsPage({ params }) {
    // In some Next.js/React configurations `params` is a Promise.
    // Await it before accessing properties.
    const resolved = await params;
    const { nslug } = resolved;
    console.log({ params: resolved });
    return (
        <div>
            <h1>News Page - {nslug}</h1>
            <p>Welcome to the news page! Here you can find the latest news and updates.</p>
        </div>
    );
}
