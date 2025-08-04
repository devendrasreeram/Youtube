import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "./appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./commentsContainer";
import LiveChat from "./LiveChat";
const Watchpage = ()=>{

    const[searchParam]=useSearchParams();
    console.log(searchParam.get("v"));
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(closeMenu());
    },[]);
    return (
        <div className="flex flex-col w-full">
        <div className="px-5 flex w-full">
            <div className="">
            <iframe
            width="1000" 
            height="500" 
            src={"https://www.youtube.com/embed/"+searchParam.get("v")}
            title="YouTube video player"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerpolicy="strict-origin-when-cross-origin"
            allowFullScreen>
            </iframe>
            </div>
            <div>
            <LiveChat/>
            </div>
            </div>
            <CommentsContainer />
            </div>
    )
};

export default Watchpage;