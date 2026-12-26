import './Projects.css'
import scheduler from '../../assets/scheduler.jpg'
import data_science from '../../assets/data_science.jpg'
import edtech from '../../assets/edtech.jpg'

function Projects(){
    return (
        <>
        <section id="projects">
            <div className="view-all">
                <div className="selected">
            <h1>SELECTED WORK</h1>
            <p>Designing and developing modern web applications that create an impact</p>
        </div>
        <div className="all-projects">
            <button className="view-all-btn">View all projects</button>
        </div>
            </div>
            
    <div className="projects-content">
        
        <div className="project-1">
            <div className="card" style={{ width: '18rem' }}>
                <img src={data_science} className="card-img-top" alt="Data analyser web application"/>
                <div className="card-body">
                    <p className="card-text">
                        Data Analyser
                    </p>
                </div>
            </div>
        </div>

        <div className="project-2">
            <div className="card" style={{ width: '18rem' }}>
                <img src={scheduler} className="card-img-top" alt="Task Scheduler"/>
                <div className="card-body">
                    <p className="card-text">
                        Task Scheduler
                    </p>
                </div>
            </div>
        </div>

        <div className="project-3">
            <div className="card" style={{ width: '18rem' }}>
                <img src={edtech} className="card-img-top" alt="EdTech Platform"/>
                <div className="card-body">
                    <p className="card-text">
                        EdTech Platform
                    </p>
                </div>
            </div>
        </div>

    </div>
</section>
        </>
    )
}

export default Projects