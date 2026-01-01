/**
 * @Copyright 2025 codewithnavindu
 * @license Apache-2.0
 */

import ProjectCard from "./ProjectCard"

const works = [
  {
    imgSrc: '/images/project-1.png',
    title: 'Mobile Shop Online application',
    tags: ['HTML', 'CSS', 'PHP'],
    projectLink: 'https://github.com/Dhananjan/E-commerce-web-Clothing'
  },
  {
    imgSrc: '/images/project-2.png',
    title: 'Bouncehub Online Mobile Application',
    tags: ['Android', 'java'],
    projectLink: 'https://github.com/Dhananjan/BounceHub'
  },
  {
    imgSrc: '/images/project-3.png',
    title: 'Curcubita (my First Web Project)',
    tags: ['HTML', 'CSS','javaScript'],
    projectLink: 'https://github.com/Dhananjan/EMP-Curcubita.git'
  },
  {
    imgSrc: '/images/project-4.png',
    title: 'Chat application',
    tags: ['React-native', 'expo'],
    projectLink: 'https://github.com/Dhananjan/My_ChatApp.git'
  },
];
// 

const Work =() => {
    return(
        <section id="work" className="section">
            <div className="container">
                <h2 className="headline-2 mb-8">My Projects</h2>
                <div className="grid gap-x-4 gap-y-5  grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
                    {works.map(({imgSrc, title, tags, projectLink}, key) => (
                    
                    <ProjectCard
                        key={key}
                        imgSrc={imgSrc}
                        title={title} 
                        tags={tags}
                        projectLink={projectLink}/>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default Work;