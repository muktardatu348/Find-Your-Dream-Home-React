import map_pin from "./images/map_pin.png"
import document  from "./images/document.png"
import handshake from "./images/handshake.png"
import mask_group from "./images/Mask_group.png"
import services from "./images/service.png"
function Hero2() {
  return (
    <div className='p-[20px]'>
      <div className='flex justify-between gap-4 py-4 my-4 h-100'>
        <div className='my-4 flex justify-center items-center p-[10px]'>
             <img className='hover:scale-107 shadow-xl shadow-black trnsition duration-1000  h-60 w-60 md:h-70 md:w-70 lg:h-80 lg:h-80'  src={mask_group} alt="Home image" />
        </div>
       
        <div className=' flex flex-col items-center  w-[50%] p-[20px]'>
            <h1 className='text-2xl font-bold py-4 md:text-4xl'>We Help You To Find Your Dream Home</h1>
            <p>From cozzy cottages luxuriousestaties, 
                our dedicated team guides you through 
                every step of the journey, 
                ensuring your dream home becomes a reality.
            </p>

            <div className='py-2 flex justify-between gap-8'>
                <div>
                    <h1 className='text-3xl font-bold'>8K+</h1>
                    <p>Houses Available</p>
                </div>
                 <div >
                    <h1 className='text-3xl font-bold'>6K+</h1>
                    <p>Houses Sold</p>
                </div>
                 <div >
                    <h1 className='text-3xl font-bold'>2K+</h1>
                    <p>Trusted Agents</p>
                </div>
            </div>
        </div>
      </div>

      <div className='sticky'>
        <h1 className='text-3xl text-center my-4 font-bold'>Why Choose Us</h1>
        <p className="text-center">Elevating The Home Buying Experience With Expertise,
          Integrity, and Unmatched personalised Service
        </p>
        <div className='flex gap-8 my-4 grid grid-cols-2 md:grids-cols-4'>
            <div className='hover:scale-102 trnsition duration-1000 shadow-xl shadow-gray-400  bg-[#DDC6BA] rounded p-4'>
                <img className='bg-white rounded p-2' src={map_pin} alt="map-pin" />
                <h1 className='font-bold'>Expert Guidence</h1>
                <p className='text-gray-800'>
                  Benefits From Our Team Seasoned
                  Expertise For a Smooth Buying Experience
                </p>
            </div>
            <div className='hover:scale-102 shadow-xl shadow-gray-400 trnsition duration-1000  bg-[#DDC6BA] rounded p-4'>
                <img className='bg-white rounded p-2' src={services} alt="services" />
                <h1 className='font-bold'>Personalised Service</h1>
                <p className='text-gray-800'>
                    Our Service Adopt To your unique needs,
                    making your journey stress free.
                </p>
            </div>
            <div className='hover:scale-102 shadow-xl shadow-gray-400 trnsition duration-1000  bg-[#DDC6BA] rounded p-4'>
                <img className='bg-white rounded p-2' src={document} alt="document" />
                <h1 className='font-bold'>Transparent process</h1>
                <p className='text-gray-800'>
                    Stay informed with our clear and honest 
                    approach to buying your home.
                </p>
            </div>
            <div className='hover:scale-102 shadow-sm shadow-gray-400 trnsition duration-1000 bg-[#DDC6BA] rounded p-4'>
                <img className='bg-white rounded p-2' src={handshake} alt="handshake" />
                <h1 className='font-bold'>Exceptional Support</h1>
                <p className='text-gray-800'>
                    providing peace of mind with our responsive
                    and attentive customer service
                </p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Hero2
