/**
 * @Copyright 2025 codewithnavindu
 * @license Apache-2.0
 */

/**
 * components 
 */
import { ButtonPrimary, ButtonOutline } from "./Button";

const Hero = () => {
  return (
    <section id="home" className="pt-28 lg:pt-36">
      <div className="container items-center lg:grid lg:grid-cols-2
       lg:gap-10">

        <div>
          <div className="flex items-center gap-3">
            
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm
            tracking-wide">
              <span className="relative w-2 h-2 rounded-full bg-red-500">
                <span className="absolute inset-0 rounded-full
                bg-red-600 animate-ping"></span>
              </span>
              Available the work
            </div>
          </div>
          <h2 className="headline-1 text max-w-[15ch] sm:max-w-[20ch]
          lg:max-w-[15ch] mt-5 mb-8 lg:mb-10">
            Undergraduate full-Stack Software Engineer.
          </h2>

          <div className="flex items-center gap-3">
            <ButtonPrimary
            label="Download CV"
            icon="Download"
            />

            <ButtonOutline
               href="#about"
               label="Scroll down"
               icon="arrow_downward"          
            />
          </div>
        </div>

        <div className="hidden lg:block">
            <figure className="w-full max-w-[480px] ml-auto 
            bg-gradient-to-t from-[#d44406] via-60% via-sky-50/100
            to-65% rounded-full overflow-hidden">
                <img src="/images/me123.png"
                width={100}
                height={100}
                alt="Navindu Dhananjana"
                className="w-full"/>
            </figure>
        </div>
      </div>
    </section>
  );
};
export default Hero;
