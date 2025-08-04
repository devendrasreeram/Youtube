import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const Sidebar = ()=>{
    const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
        if(!isMenuOpen) return null;
    return (

        <div className=" shadow-lg w-50 p-5 m-2">
            <h1><Link to="/">Home</Link></h1>
            <h1>Shorts</h1>
            <h1>Videos</h1>
            <h1>Lives</h1>
             <h1 className="font-bold pt-5">Subscription</h1>
            <ul>
                <li>Sports</li>
                <li>Music</li>
                <li>Games</li>
                <li>Movies</li>
            </ul>
            <h1 className="font-bold pt-5">Watcher Later</h1>
            <ul>
                <li>Sports</li>
                <li>Music</li>
                <li>Games</li>
                <li>Movies</li>
            </ul>
        </div>
    )
};

export default Sidebar;