"use client";
import { useState } from "react";
export default function Form(props){
    const [desc, setDesc] = useState(""); 
    const [name, setName] = useState("");
    const onSubmit = (e) => {
        e.preventDefault();
        // props.lookGood(e);
        props.updatePosts((posts) => {
            const list = [{name, desc},...posts]
            console.log(list);
            return list;
        });
        console.log( {name, desc});
    }


  return (
    <form onSubmit={onSubmit}>
        <div>
            <label htmlFor="message">Message:</label>
            <textarea placeholder="Enter your message" id="desc" onChange={(e) => setDesc(e.target.value)} value={desc}></textarea>
        </div>
        <div>
            <label htmlFor="name">Name:</label>
            <input type="text" placeholder="Enter your name" id="name" onChange={(e) => setName(e.target.value)} value={name} />
        </div>
        <br />
        <button type="submit">Submit</button>
    </form>
  );
}