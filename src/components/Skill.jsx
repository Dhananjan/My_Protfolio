/**
 * @Copyright 2025 codewithnavindu
 * @license Apache-2.0
 */

import SkillCard from "./SkillCard";

const skillItem = [
  {
    imgSrc: '/images/figma.svg',
    label: 'Figma',
    desc: 'Design tool'
  },
  {
    imgSrc: '/images/css3.svg',
    label: 'CSS',
    desc: 'User Interface'
  },
  {
    imgSrc: '/images/javascript.svg',
    label: 'JavaScript',
    desc: 'Interaction'
  },
  {
    imgSrc: '/images/mongodb.svg',
    label: 'MongoDB',
    desc: 'Database'
  },
  {
    imgSrc: '/images/react.svg',
    label: 'React',
    desc: 'Framework'
  },
  {
    imgSrc: '/images/android.png',
    label: 'Android',
    desc: 'User Interface',
  }
];


const Skill = () => {
    return(
        <section className="section">
            <div className="container">
                <h2 className="headline-1">
                    Essaential Tool I use
                </h2>
                <p className="text-zinc-100 text-2xl mt-3 mb-8 max-w-[100ch]">
                    Discover the powerful tools and technologies I use to create exceptional, 
                    high-performing websites & applications.
                </p>
                <div className="grid gap-3 grid-cols-[repeat(auto-fill,_minmax(250px,_1fr))]">
                    {
                        skillItem.map(
                            ({imgSrc, label, desc}, key)=>(
                            <SkillCard
                            key={key}
                            imgSrc={imgSrc}
                            label={label}
                            desc={desc}/>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
export default Skill;