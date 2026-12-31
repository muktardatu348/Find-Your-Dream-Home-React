
 import hero from "./images/Hero.png"
 import location from "./images/vector.png"
 import home from "./images/home.png"
 import price from "./images/price.png"
import { Link } from "react-router-dom"
 function Hero() {
   return (
    <div className="px-5 md:px-6 py-10 rounded bg-[#FFF7F1] md:p-8">
     <div className="flex justify-evenly ">
       <div className="w-200 my-5 py-10">
          <h1 className="text-4xl font-bold">Find Your <br/> Dream Home</h1>
          <p className="text-gray-800 font-bold">Explore our curated selection of exquisite 
           properties metaculously tallored to your 
           uniwue dream home vision
          </p>
          <button className="shadow-lg shadow-black hover:scale-106 px-6 py-2 my-4 font-bold bg-black text-white rounded">sign up </button>
       </div>
       <div>
         <img src={hero} alt="Dream Home" className="w-200 md:w-140 flex md:max-w-120 lg:max-w-200 max-h-80 object-cover" />
       </div>
     </div>

 <div className="p-10 mx-6  md:mx-18 flex  flex-col md:flex-row rounded shadow gap-4 bg-[#DDC6BA] outline-0">
      <Link to="/location" className="rounded flex w-full justify-between py-1 px-2 bg-white">
        <p className="text-gray-600 py-2">Location</p>
        <img className="p-4 md:h-14" src={location} alt="location image" />
      </Link>

      <div className=" rounded flex w-full justify-between py-1 px-2 bg-white">
        <p className="text-gray-600 py-2">type</p>
        <select name="type" className="w-[100px] px-4 py-2 text-white ">
          <option   value="type" >Villa</option>
          <option  >Appartment</option>
          <option  >Z-shape</option>
        </select>
        <img className="mx-4 h-8 p-2 md:h-12" src={home} alt="home image" />
      </div>

      <div className="flex px-2 rounded justify-between   py-2    bg-white border-none outline-none">
        <input type="number" className="w-30 px-2"  placeholder="price range"/>
        <img  className="  md:mx-6 p-2 md:h-12"  src={price} alt="price range" />
      </div>

    </div>

     </div>
   )
 }
 
 export default Hero
 