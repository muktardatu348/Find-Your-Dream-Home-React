
 import hero from "./images/Hero.png"
 import location from "./images/vector.png"
 import home from "./images/home.png"
 import price from "./images/price.png"
 function Hero() {
   return (
    <div className="p-4 rounded bg-[#FFF7F1] md:p-8">
     <div className="flex justify-evenly p-4 m-4">
       <div className="w-200">
          <h1 className="text-2xl font-bold">Find Your Dream Home</h1>
          <p className="text-gray-800">Explore our curated selection of exquisite 
           properties metaculously tallored to your 
           uniwue dream home vision
          </p>
          <button className="shadow-lg shadow-black hover:scale-106 px-6 py-2 my-4 font-bold bg-black text-white rounded">sign up </button>
       </div>
       <div>
         <img src={hero} alt="Dream Home" className="w-250 md:w-300 flex md:max-w-120 lg:max-w-200 max-h-80 object-cover" />
       </div>
     </div>

 <div className="p-8 mx-8 flex justify-around rounded shadow gap-4 bg-[#DDC6BA] outline-0">
      <div className="rounded flex w-full justify-between py-1 px-2 bg-white">
        <p>Location</p>
        <img className="h-8 p-2 md:h-12" src={location} alt="location image" />
      </div>

      <div className=" rounded flex w-full justify-between py-1 px-2 bg-white">
        <p>Type</p>
        <img className="h-8 p-2 md:h-12" src={home} alt="home image" />
      </div>

      <div className="flex rounded justify-between  py-1 px-2 w-full bg-white gap-8">
        <p>price range</p>
        <img className="h-8 p-2 md:h-12"  src={price} alt="price range" />
      </div>

    </div>

     </div>
   )
 }
 
 export default Hero
 