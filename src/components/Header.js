import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "./appSlice";
import { useEffect, useState } from "react";
import { YOUTUBE_SUG_SEARCH_API_KEY } from "./constants";
import { cacheResults } from "./searchSlice";

const Header = ()=>{

const dispatch = useDispatch();

const [searchQuery, setSearchQuery] = useState("");
const [suggestions,setSuggestions] = useState([]);
const [showSuggestions, setShowSuggestions] = useState(false);

const searchcache = useSelector((store) => store.search);

useEffect(()=>{

  const timer=  setTimeout(()=>
    {
    if(searchcache[searchQuery]){
        setSuggestions(searchcache[searchQuery]);
    }else{
    getSearchSuggestions();
    }
    },[searchQuery.length>0?200:0]);
  return ()=>{clearTimeout(timer);
  }; 
},[searchQuery]);

const getSearchSuggestions = async ()=>{
    const data = await fetch(YOUTUBE_SUG_SEARCH_API_KEY+{searchQuery});
    const json = await data.json();
    setSuggestions(json[1]);
    dispatch(cacheResults({[searchQuery]:json[1]}));
};

const handletoggleMenu = ()=>{
    dispatch(toggleMenu());
};

    return(
        <div className="grid grid-flow-col m-2 border-b-2 p-5 shadow-lg">
            <div className="flex col-span-1">
                <img
                onClick={()=>handletoggleMenu()}
                 className="h-8 cursor-pointer"
                 alt="Humburger Menu" 
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAYFBMVEX///8AAADPz89LS0uWlpb39/eCgoKQkJCxsbH29vZiYmI4ODh0dHTX19empqbFxcXr6+sQEBDh4eEbGxu7u7s0NDR6enpXV1egoKDJyclvb28ODg6IiIhcXFwfHx8ZGRnwNjATAAACZUlEQVR4nO3dCW7CMBCFYRdIw75vbSm9/y2rqKgUVRo72NJoxv93gveUkGBj7BAAAAAAAAAAAAAAAAAAoAKrdjq0Y9qu+tVbH1/sOa7TC7baYZ/UJvZrZtpJnzZrkgputHNm2KRUPGinzHKIF3zVzpjpNVZwq50w2zbScKodMNtULjjRzlfARGw41o5XwFhsONeOV8BcbGj3ZX83Extqpyui8oY77XQFXMWGJ+14BZzEhlbHTX/JY6iBdrwCFmJDD48auWBYaufLtow0NP803cUKhoV2xEyRT6H9+zR6j3bO2ikznFMKhrDSzvm05GnhxuYgap40l3izHlmbcpuNekx53y7kdmDHts/lAwAAAAAAAAAAxjRvy5Edy7e+P1zsh9q/JfU23PfoN7hqx33KdZBa0O5i9ugy9h+f2jkzfKYUfNdOmeU9XtD6Sm95lXfwsFhfXqofwkU7YLZLpKF2vgLkgnYXC93Jy4bsvgrv5JeivS9r/w3Fhh/a8QrYiA210xVR+TX0/zn0/yz1/z708KiRC1bwvdT+2CI6JeV+fFjBGL+CeRrLT5vEubYK5kuD/znvjvffLQAAAAAAAAAAgCHO94myt9fXoddeXxOj+7XFFkD/srtsKHHPPff7Jrrf+9L//qVf2hEzRfegtX2PdmL3qXa+AuSC/vfz9r8nu/999a3v5t2Rn6ba6YqovKH/c2ZsDpseyWcFWV/l3ZFXettfqh/9I7D7c9cqODvP/H+7EhazW5tke5RwhmVoLI+Bk84h9X+WbLA7hko9DzhUcKZzx/m53AAAAAAAAAAAAAAAAABg0zfn21Nf0tdOJAAAAABJRU5ErkJggg=="
                />
                <a href="/">
                <img
                 className="h-9 mx-2"
                alt="youtube logo"
                 src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdWAHLE_HOsD6iFbpqtYy9hRMTwP9fYi3zEQ&s"/>
                 </a>
            </div>
            <div className="col-span-10 px-10">
                <div>
                <input
                 className="border border-gray-400 w-1/2 p-2 rounded-l-full"
                 type="text"
                 value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={()=> setShowSuggestions(true)}
                    onBlur={()=> setShowSuggestions(false)}
                />
                <button 
                className="border border-gray-400 p-2 rounded-r-full bg-gray-300"
                >Search</button>
                </div>
                {showSuggestions && suggestions.length>0 &&(
                <div className="fixed bg-white py-2 shadow-lg mt-2 w-[28rem] px-5 rounded-lg border border-gray-200">
                    <ul>
                        {suggestions.map((s)=>( 
                            <li key={s} className="py-2 shadow-sm hover:bg-gray-400">{s}</li>))}        
                 </ul>
                </div>
                )}
            </div>
            <div className="col-span-1">
                <img className="h-8"
                alt="User Profile"
                 src="https://media.istockphoto.com/id/1300845620/vector/user-icon-flat-isolated-on-white-background-user-symbol-vector-illustration.jpg?s=612x612&w=0&k=20&c=yBeyba0hUkh14_jgv1OKqIH0CCSWU_4ckRkAoy2p73o="/>
            </div>
        </div>
    )
};

export default Header;