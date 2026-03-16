"use client";

import Form from "./form";
import { useState } from "react";
import { PostList } from "./postList";
import { NewPost } from "./newPost";    

export default function AwesomePage(){
    const [posts, setPosts] = useState([]);
    const [form, setForm] = useState({});
    const lookGood = (e) => {
        console.log({e});
        setForm((form) =>{
            console.log(form);
            console.log("e.target.value ", e.target[0].value);
            console.log("e.target.id ", e.target[1].value);
            return {
                ...form,
            name: e.target[0].value,
            desc: e.target[1].value
            }
        })
    }
    return (
        <div>
            <h1>NextJs is Awesome!</h1>
            <Form lookGood={lookGood} updatePosts={setPosts} />
            <NewPost name={form.name} desc={form.desc} />
            <PostList posts={posts} /> 
            
        </div>
    )
}