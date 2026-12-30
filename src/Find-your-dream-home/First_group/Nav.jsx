import { Link } from "react-router-dom"
import logo from "./images/logo.png"
import search from "./images/search.png"
import user from "./images/user.png"
function Nav() {
  return (
    <div className="fixed z-10 top-0 left-0 right-0 pr-2  flex gap-3 md:gap-x-4 justify-between py-6 mx-4">
      <div className="">
        <Link to="/search">
          <img className="h-6 font-bold" src={logo} alt="logo" />
        </Link>
      </div>     
      <nav className="text-shadow-lg flex gap-2 font-bold md:gap-6 lg:gap-8 ">
        <Link className="hover:scale-106" to="/home">Home</Link>
        <Link className="hover:scale-106" to="/service">Service</Link>
        <Link className="hover:scale-106" to="/agents">Agents</Link>
        <Link className="hover:scale-106" to="/contact">Contact</Link>
      </nav>
      <nav className="flex justify-around gap-2 md:gap-3 lg:gap-4">
        <div><Link to="/search"><img  className="w-12 h-6 "  src={search} alt="search" /></Link></div>
        <div><Link to="/user"><img  className="w-12 h-6"  src={user} alt="user" /></Link></div>
        <button className="hover:scale-106 shadow  font-bold bg-black text-white rounded py-2 px-4 shadow-lg shadow-black">sign up </button>
      </nav>
    </div>
  );
}

export default Nav;
