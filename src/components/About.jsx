/**
 * @Copyright 2025 codewithnavindu
 * @license Apache-2.0
 */


const aboutItems = [
  {
    label: 'Project done',
    number: 5
  },
  {
    label: 'Academic Years of experience',
    number: 1
  }
];

const About = () => {
    return(
        <section id="about" className="section">
          <div className="container">
            <div className="bg-zinc-800/50 p-10 rounded-3xl md:p-12">
              <p className="text-[#d44406] mb-4 md:mb-8 md:text-xl md:max-w-[100ch] text-center">
                Welcome! I'm Navindu Dhananjana, a professional fullstack devoloper. 
                Combinong Creativity and technical expertise. Transform your vision into digital masterpiece
                that excels in both appearance and performance.

              </p>
              <div className="flex flex-wrap items-end gap-4 md:gap-7">
                {
                  aboutItems.map(({label, number}, key ) => (
                    <div key={key}>
                      <div className="flex items-center md:mb-2">
                        <span className="text-2xl font-semibold md:text-4xl">{number}</span>
                        <span className="text-sky-400 font-semibold md:text-3xl">+</span>
                      </div>

                      <p className="text-sm text-zinc-400 ">{label}</p>
                    </div>
                  ))
                }
                
              </div>
            </div>
          </div>
        </section>
    )
}

export default About;