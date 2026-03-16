import Post from "./post";

export function PostList(props){
    return (
        <div>
            {Array.isArray(props.posts) && props.posts.length > 0 && props.posts.map((post, index) => (
                <Post key={index} name={post.name} desc={post.desc} />
            ))}
            {(!Array.isArray(props.posts) || props.posts.length === 0) && <p>No posts yet!</p>}
        </div>
    )
}   