import { Link } from "react-router";
import 'react-tabs/style/react-tabs.css';
import logo from "../../assets/logo.png";
const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li><Link to='/'>Home</Link></li>
              <li><Link to='/apps'>Apps</Link></li>
              <li><Link to='/readlist'>Installation</Link></li>
              
            </ul>
          </div>
          <div className="flex items-inline">
            <img src={logo} alt="" className="w-10 h-10 " />
            <a className="btn btn-ghost text-2xl font-bold bg-[linear-gradient(90deg,#7f00ff,#8e2de2)] bg-clip-text text-transparent">HERO.IO</a>
          </div>

        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/apps'>Apps</Link></li>
            <li><Link to='/readlist'>Installation</Link></li>
            
          </ul>
        </div>
        <div className="navbar-end ">
          <a className="btn bg-gradient-to-r from-purple-600 to-violet-500">Contribute</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;