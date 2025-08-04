import React from "react";

const commentsData=[{
    name:"Sreeram Devendra",
    text:"lorem ipsum dolor sit amet, consectetur adip",
    replies:[]
},
{
    name:"Sreeram Devendra",
    text:"lorem ipsum dolor sit amet, consectetur adip",
    replies:[]
},{
    name:"Sreeram Devendra",
    text:"lorem ipsum dolor sit amet, consectetur adip",
    replies:[]
},{
    name:"Sreeram Devendra",
    text:"lorem ipsum dolor sit amet, consectetur adip",
    replies:[]
},{
    name:"Sreeram Devendra",
    text:"lorem ipsum dolor sit amet, consectetur adip",
    replies:[]
},
];

const Comment =({data})=>{
    const {name,text,replies}=data
    return( 
    <div className="flex bg-slate-300 p-2 rounded-lg my-2">
        <img  className="w-12 h-12 " 
        alt="User"
        src ="https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o="
        />
        <div className="px-3">
            <p className="font-bold">{name}</p>
            <p>{text}</p>
    </div>
    </div>
    )
};

const CommentsList = ({comments})=>{
    return comments.map((comment,index)=>(
        <div key={index} >
            <Comment data={comment}/>
            <div className="pl-5 border border-l-black ml-5">
                <CommentsList  comments={comment.replies}/>
            </div>
        </div>
))};
const commentsContainer =  ()=>{
    return (
        <div className="m-5 p-2">
            <h1 className="font-bold text-2xl">Commets:</h1>
            <CommentsList comments = {commentsData}/>
        </div>
    )
};

export default commentsContainer;