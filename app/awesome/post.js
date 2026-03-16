"use client";

export default function Post(props){

    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.desc}</p>
        </div>
    )
}