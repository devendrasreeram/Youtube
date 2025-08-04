import { useDispatch, useSelector } from "react-redux";
import ChatMessage from "./ChatMessage";
import React, { useEffect } from 'react';
import { addMessage } from "./chatSlice";
import { generateRandomName, makeRandomMessage } from "./helper";

const LiveChat = ()=>{

    const [LiveMessage, setLiveMessage] = React.useState("");

    const dispatch = useDispatch();

    const chatMessages=useSelector((store)=>store.chat.messages);
    useEffect(()=>{

     const i=setInterval(()=>{
        console.log("Live Chat message");
        dispatch(
            addMessage({
            name:generateRandomName(),
            message:makeRandomMessage(5)+"🚀",
        })
     )},500)

        return ()=>clearInterval(i);

    },[]);
    return (
        <>
        <div className="w-full h-[500px] ml-2 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll flex-col-reverse">
          <div> { chatMessages.map((c,i)=>(
            <ChatMessage key={i} name={c.name} message={c.message}/>))}
            </div>
            </div>
              <form className="border border-black w-full p-2 ml-2 rounded-md" onSubmit={(e)=>{e.preventDefault();
                dispatch(
                    addMessage({
                        name:"Sreeram",
                        message:LiveMessage,
                    })
                );
                setLiveMessage("");
              }}> 
                <input  className="px-2 w-96"
                type = "text"
                 value={LiveMessage} 
                 onChange={(e)=>{
                    setLiveMessage(e.target.value);
                }}/>
                <button className="px-2 mx-2 bg-green-200">Send</button>
            </form>
            </>
    )
};

export default LiveChat;
