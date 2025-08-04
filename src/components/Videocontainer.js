import React, { useEffect,useState } from "react";
import VideoCards from "./VideoCards";
import { YOUTUBE_API_URL } from "./constants";
import { Link } from "react-router-dom";


const Videocontainer = ()=>{   

    const[videos, setVideos]= useState([]);

    useEffect(()=>{ 
        givenVideo();
    },[]);

    const givenVideo = async ()=>{
        const data =await fetch(YOUTUBE_API_URL);
        const json =await data.json();
        console.log(json.items);
        setVideos(json.items);
    }

    return(
        <div className="flex flex-wrap">
            {videos.map(video=>(
                <Link key ={video.id} to ={"/watch?v="+video.id}><VideoCards  info={video}/>
                </Link>))}
            
        </div>
    )
};

export default Videocontainer; 