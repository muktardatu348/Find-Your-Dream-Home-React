import bed from "./images/bed.png"
import size from "./images/size.png"
import location from "./images/location.png"
import { Link } from "react-router-dom"
function PopularResidence(props) {
  return (
    <div className="hover:scale-102 shadow-xl   p-[30px] h-auto min-h-64">
      <div className="">
            <img className="rounded-t-lg" src={props.hero} alt="appartment" />
      </div>

      <div className="bg-[#DDC6BA] rounded-b-lg pt-[20px] itemx-stretch">

        <Link to={`/${props.locationAddress}`}>
          <div className="flex p-2  gap-2">
            <img className="h-6" src={location} alt="location" />
            <h3 className="font-bold">{props.locationAddress}</h3>
        </div>
        </Link>

        <div className="flex justify-between mx-2 my-4 px-2">
            <div className="flex gap-2">
                <img className="h-6 bg-white rounded" src={bed} alt="bed numbers" />
                <p>{props.rooms} Rooms</p>
            </div>
            <div className="flex">
                <img className="h-6 bg-white rounded" src={size} alt="room size" />
                <p>{props.size} sq ft</p>
            </div>
        </div>

        <div className="px-2 flex justify-between py-4 ">
            <button className="shadow-lg shadow-black hover:scale-105 py-1 px-2 bg-black text-white rounded  font-bold mx-2">Sign up</button>
            <p className="font-bold">${props.price}</p>
        </div>
      </div>
    </div>
  )
}

export default PopularResidence
