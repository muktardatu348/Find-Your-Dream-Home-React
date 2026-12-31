import email from "./images/email.png"
import facebook from "./images/facebook.png"
import instagram from "./images/instagram.png"
import twitterx from "./images/twitterx.png"
import verified from "./images/verified.png"
import logo from "./images/lgo.png"
import { Link } from "react-router-dom"


function Footer() {
  return (
    <div className="mt-[20px]">
      <div className="h-1/2 my-10">
        <h1 className="text-center font-bold text-2xl">Do You Have Any Questions? <br/> Get Help From Us</h1>
        
        <div className="flex justify-center gap-8 mt-8">
            <div className="flex gap-4 text-nowrap">
                <img src={verified} alt="verified img" />
                <p>chat live with our support team</p>
            </div>
            <div className="flex gap-4 text-nowrap">
                <img src={verified} alt="verified img" />
                <p>browser our FAQ</p>
            </div>
        </div>

        <div className="flex justify-center items-center gap-9">
            <div className="flex gap-4 text-nowrap  p-1 my-4 rounded bg-[#DDC6BA] pr-40 py-3">
                <img src={email} alt="email image" />
                <input type="text" placeholder="Enter your email address" className="border-none outline-none" />
            </div>
            <div className="px-6 py-3 bg-black text-white font-bold rounded border-none outline-none">
                <button>Submit</button>
            </div>
        </div>
      </div>

      <div className="h-1/2 bg-[#DDC6BA] flex justify-evenly py-10 pr-5">
        
        <div className="row-span-1 p-[50px]">
            <img className="py-4" src={logo} alt="logo" />
            <Link><p>Bringing you closer to your dream home, one click at a time</p></Link>
        </div>

        <div className="row-span-2 flex justify-between gap-4 p-4">
            <div className="grid">
                <p className="font-bold">About</p>
                <Link to="/story">our story</Link>
                <Link to="/careers">Careers</Link>
                <Link to="/team">Our Team</Link>
                <Link to="/resources">Resources</Link>
            </div >
            <div className="grid">
                <p className="font-bold">Support</p>
                <Link to="/FAQ">FAQ</Link>
                <Link to="/contact">Contact Us</Link>
                <Link to="/help_center">Help Center</Link>
                <Link to="/services">Team of Service</Link>
            </div>
            <div className="grid">
                <p className="font-bold">Find Us</p>
                <Link to="/events">Events</Link>
                <Link to="/locations">Locations</Link>
                <Link to="/newslatter">Newsletter</Link>
            </div>
            <div className="grid text-nowrap">
                <p className="font-bold">Our Social</p>
                <Link className="flex" to="/instagram">
                    <img className="h-8" src={instagram} alt="instagram" />
                    <p>Instagram</p>
                </Link>
                <Link className="flex" to="/facebook">
                    <img className="h-8" src={facebook} alt="facebook" />
                    <p>facebook</p>
                </Link>
                <Link className="flex" to="twitter">
                    <img className="h-8" src={twitterx} alt="Twitter X" />
                    <p>Twitter [X]</p>
                </Link>
            </div> 
        </div>
      </div>
    </div>
  )
}

export default Footer
