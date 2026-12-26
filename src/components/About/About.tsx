import './About.css'
function About(){
    return (
        <>
        <section id="background">
            <div className="detail-1">
                <h2>About me</h2>
                <h1>Passionate Developer</h1>
            <p>I am a third year software engineering student at Jimma University, with a strong passion for web development and problem-solving. I have experience in building responsive and user-friendly web applications using modern technologies.</p>
            <div className="additional-detail">
                 <div className="years">
                    <h1 className="num">1</h1>
                    <h1>Year experience</h1>
            </div>
            <div className="projects">
                <h1 className="num">5+</h1>
                <h1>Projects completed</h1>
        </div>
            </div>
            </div>
           
            <div className="detail-2">
                <h2>✨ Core Competencies</h2>
                <ul>
                    <li>System design</li>
                    <li>Web Programming </li>
                    <li>Requirement Engineering</li>
                    <li>User Interface Design</li>
                </ul>
                <br />
                <br />
                <hr style={{ borderColor: "rgba(255, 100, 70, 0.02)", borderWidth: "0.5px" }} />
                <p>Want a detailed look? <a className="btn" href="assets/Resume.pdf">Download Resume</a></p>
            </div>
        </section>
        </>
    )
}

export default About