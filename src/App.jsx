import Nav from "./Find-your-dream-home/First_group/Nav";
import Hero from "./Find-your-dream-home/First_group/Hero";
import Hero2 from "./Find-your-dream-home/second_group/Hero2";
import PopularResidence from "./Find-your-dream-home/Thirdgroup/PopularResidence";
import img1 from "./Find-your-dream-home/Thirdgroup/images/img1.png";
import img2 from "./Find-your-dream-home/Thirdgroup/images/img2.png";
import img3 from "./Find-your-dream-home/Thirdgroup/images/img3.png";

import emily from "./Find-your-dream-home/fourthGroup/images/emily.png";
import sarah from "./Find-your-dream-home/fourthGroup/images/sarah.png";
import michael from "./Find-your-dream-home/fourthGroup/images/michael.png";
import sarahbed from "./Find-your-dream-home/fourthGroup/images/sarahBed.png";
import emilyBed from "./Find-your-dream-home/fourthGroup/images/emilyBed.png";
import michaelbed from "./Find-your-dream-home/fourthGroup/images/michaelDining.png";

import { BrowserRouter } from "react-router-dom";
import About from "./Find-your-dream-home/fourthGroup/images/About";
import Footer from "./Find-your-dream-home/footer/Footer";

function App() {
  let sarahSuggestion =
    "Dwello truly cares about their clients. They listened to my needs and preferences and helped me find the perfect home in the Bay Area. Their professionalism and attention to detail are unmatched.";
  let michaelSuggestion =
    "I had a fantastic experience working with Dwello. Their expertise and personalized service exceeded my expectations. I found my dream home quickly and smoothly. Highly recommended!";
  let emilySuggestion =
    "Dwello made my dream of owning a home a reality! Their team provided exceptional support and guided me through every step of the process. I couldn't be happier with my new home!";
  return (
    <div>
      <BrowserRouter>
        <Nav />
        <Hero />
      </BrowserRouter>
      
      <Hero2 />
      <BrowserRouter>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 ">
          <PopularResidence
            hero={img1}
            locationAddress="San Francisco, Calfornia"
            rooms={4}
            size={3500}
            price="2500000"
          />
          <PopularResidence
            hero={img2}
            locationAddress="Beverly Hills, California"
            rooms={3}
            size={1500}
            price="850000"
          />
          <PopularResidence
            hero={img3}
            locationAddress="Palo Alto,,, Calfornia"
            rooms={6}
            size={4000}
            price="3700000"
          />
        </div>
        <div className="mt-[50px] bg-[#FFF7F1] py-4">
          <h1 className="text-center font-bold text-3xl">
            What People Say
            <br />
            About Dwello
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-10">
            <About
              class={sarahbed}
              photo={sarah}
              name="Sarah Nguyen"
              location="San Francisco"
              rate="5.0"
              suggestion={sarahSuggestion}
            />
            <About
              class={michaelbed}
              photo={michael}
              name="Michael Rodriguez"
              location="San Diego"
              rate="4.5"
              suggestion={michaelSuggestion}
            />
            <About
              class={emilyBed}
              photo={emily}
              name="Emily jhonson"
              location="Los Angeles"
              rate="5.0"
              suggestion={emilySuggestion}
            />
          </div>
        </div>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
