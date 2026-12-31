import { Link } from "react-router-dom"
import star from "../images/Star.png"
function About(props) {
  return (
    <div className=" px-6 hover:scale-102 " id="about">
        
      <div className="">
        <img className="rounded-t-[5%] w-full" src={props.class} alt="Sara's bed" />
      </div>

      <div w-60 className="bg-[#DDC6BA] p-2 rounded-b-[5%]">
        <div className="flex justify-evenly">
            <img className="hover:scale-102 rounded-full h-15 transition-transform duration-2000 hover:rotate-360" src={props.photo} alt="sara's image" />
            <div className="m-2">
                <h1 className="font-bold">{props.name}</h1>
                <Link to={`/${props.location}`}><p>{props.location}</p></Link>
            </div>
            <div className="flex bg-white  rounded p-1 justify-around h-6  w-20  items-center mt-4 transition-transform duration-5000 translate-x-1 animate-[moveSide_2s_ease-in-out_infinite]">
                <img className="h-4 transition-transform duration-50 hover:rotate-360" src={star} alt="star picture" />
                <p>{props.rate}</p>
            </div>
        </div>
        <div className="">
            <p>{props.suggestion}</p>
        </div>
      </div>
    </div>
  )
}

export default About
