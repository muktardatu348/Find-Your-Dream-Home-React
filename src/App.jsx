import Nav from './Find-your-dream-home/First_group/Nav'
import Hero from './Find-your-dream-home/First_group/Hero'
import Hero2 from './Find-your-dream-home/second_group/Hero2'
import PopularResidence from './Find-your-dream-home/Thirdgroup/PopularResidence'
import img1 from "./Find-your-dream-home/Thirdgroup/images/img1.png"
import img2 from "./Find-your-dream-home/Thirdgroup/images/img2.png"
import img3 from "./Find-your-dream-home/Thirdgroup/images/img3.png"
import { BrowserRouter } from 'react-router-dom'

function App() {
  
  return (
    <BrowserRouter>
      <Nav />
      <Hero />
      <Hero2 />
      <div className='grid grid-cols-2 md:grid-cols-3 gap-4 '>
        <PopularResidence hero={img1} locationAddress="San Francisco, Calfornia" rooms={4} size={3500} price="2500000"/>
        <PopularResidence hero={img2} locationAddress="Beverly Hills, California" rooms={3} size={1500} price="850000"/>
        <PopularResidence hero={img3} locationAddress="Palo Alto,,, Calfornia" rooms={6} size={4000} price="3700000"/>
      </div>
    </BrowserRouter>
  )
}


export default App
