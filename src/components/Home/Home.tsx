import { useState } from "react"
import profile from "../../assets/profile.jpg"
import Sidebar from "../Sidebar"
import "./Home.css"
function Home(){
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    return(
        <>
        <div className="home">
            <div className="header">
                <div className="navbar">
                    <span><a href="#background">About</a></span>
                    <span><a href="#background">Education</a></span>
                    <span><a href="#projects">Projects</a></span>
                    <span><a href="#contact">Contact</a></span>
                    <div className="toggle" onClick={() => setIsSidebarOpen(true)}>
                        <i className="icon-menu"></i>
                    
                    (isSidebarOpen && (
                        <Sidebar onClose={()=>setIsSidebarOpen(false)}/>
                    ))
                    </div>
                </div>                
            
                <div className="btn">
                    <button className="connects"><a href="https://linkedin.com/in/yourusername">Lets Connect</a></button>
                </div>
               </div> 
            
            <div className="home-details">
                <div className="profile">
                <h1>Hi, I'm </h1>
                <h1  className="name">Hawi K. Bacha</h1>
                <div className="profile-contents">
                    <p className="title">Junior Software Developer in <strong>Jimma, Ethiopia</strong></p>
                    <p className="desc">I design and develop modern SaaS web applications that help businesses scale faster using the latest technologies.</p>
                    </div>
                    <div className="extra">
                        <button className="view"><a href ="#projects">View my work</a></button>
                        <button className="about"><a href="#background">About me</a></button>
                    </div>
                
            </div>
                <div className="img">
                <img className="image" src={profile} alt="Profile Image" />
            </div>
            
            </div>
            
        </div>
        </>
    )
}
export default Home






{/* <div className="home">
            <div className="header flex justify-between gap-[40px] pt-5 pr-[200px] pl-[100px] tablet:items-center tablet:flex-wrap tablet:gap-4 tablet:px-8 phone:px-5 phone:pt-4">
                <div className="navbar group ml-[170px] mr-[250px] flex justify-center pt-[25px] tablet:order-1 tablet:flex-[1_1_100%] tablet:flex-wrap tablet:justify-center tablet:gap-x-6 tablet:gap-y-4 tablet:m-0 tablet:pt-[10px] phone:relative phone:justify-end phone:gap-x-5 phone:gap-y-3">
                    <span className="ml-10 font-medium tablet:ml-0 phone:hidden phone:group-hover:block phone:group-hover:absolute phone:group-hover:right-0 phone:group-hover:z-10 phone:group-hover:m-0 phone:group-hover:w-[150px] phone:group-hover:bg-[#f7f0eb] phone:group-hover:px-3 phone:group-hover:py-2 phone:group-hover:top-full">
                        <a className="text-black no-underline" href="#background">About</a>
                    </span>
                    <span className="ml-10 font-medium tablet:ml-0 phone:hidden phone:group-hover:block phone:group-hover:absolute phone:group-hover:right-0 phone:group-hover:z-10 phone:group-hover:m-0 phone:group-hover:w-[150px] phone:group-hover:bg-[#f7f0eb] phone:group-hover:px-3 phone:group-hover:py-2 phone:group-hover:top-[calc(100%+36px)]">
                        <a className="text-black no-underline" href="#background">Education</a>
                    </span>
                    <span className="ml-10 font-medium tablet:ml-0 phone:hidden phone:group-hover:block phone:group-hover:absolute phone:group-hover:right-0 phone:group-hover:z-10 phone:group-hover:m-0 phone:group-hover:w-[150px] phone:group-hover:bg-[#f7f0eb] phone:group-hover:px-3 phone:group-hover:py-2 phone:group-hover:top-[calc(100%+72px)]">
                        <a className="text-black no-underline" href="#projects">Projects</a>
                    </span>
                    <span className="ml-10 font-medium tablet:ml-0 phone:hidden phone:group-hover:block phone:group-hover:absolute phone:group-hover:right-0 phone:group-hover:z-10 phone:group-hover:m-0 phone:group-hover:w-[150px] phone:group-hover:bg-[#f7f0eb] phone:group-hover:px-3 phone:group-hover:py-2 phone:group-hover:top-[calc(100%+108px)]">
                        <a className="text-black no-underline" href="#contact">Contact</a>
                    </span>
                    <div className="toggle hidden phone:block phone:ml-auto phone:cursor-pointer" onClick={() => setIsSidebarOpen(true)}>
                        <i className="icon-menu"></i>
                    </div>
                    {isSidebarOpen && (
                        <Sidebar onClose={() => setIsSidebarOpen(false)} />
                    )}
                </div>

                <div className="btn flex pl-[150px] pt-[10px] tablet:ml-auto tablet:p-0">
                    <button className="connects h-10 w-[120px] rounded-full border-transparent bg-[rgba(255,255,255,0.6)] text-[15px] phone:hidden">
                        <a className="no-underline" href="https://linkedin.com/in/yourusername">Lets Connect</a>
                    </button>
                </div>
            </div>

            <div className="home-details flex flex-row tablet:items-center tablet:gap-6 tablet:px-8 tablet:pt-6 phone:flex-col phone:items-stretch phone:gap-7 phone:px-5 phone:pt-7">
                <div className="profile mr-[-40px] pt-[1%] pl-[9%] tablet:m-0 tablet:min-w-0 tablet:flex-[1_1_50%] tablet:p-0">
                    <h1 className="mt-[0.67em] mr-[-30px] mb-[-60px] text-[75px] font-[550] tablet:m-0 tablet:mb-2 tablet:text-[clamp(42px,7vw,60px)] tablet:leading-[1.05] phone:text-[clamp(38px,12vw,54px)]">Hi, I'm </h1>
                    <h1 className="name mt-[0.67em] mr-[-30px] mb-[-60px] pb-5 text-[75px] font-[550] text-[rgba(255,100,90,0.8)] tablet:m-0 tablet:mb-2 tablet:pb-3 tablet:text-[clamp(42px,7vw,60px)] tablet:leading-[1.05] phone:text-[clamp(38px,12vw,54px)]">Hawi K. Bacha</h1>
                    <div className="profile-contents max-w-[530px] [overflow-wrap:anywhere] pt-5 leading-[1.4] tablet:pt-2">
                        <p className="title my-[1em] text-[25px] text-[rgba(0,0,0,0.6)] tablet:text-[21px] phone:text-[19px]">Junior Software Developer in <strong>Jimma, Ethiopia</strong></p>
                        <p className="desc my-[1em] text-[23px] text-[rgba(0,0,0,0.7)] tablet:text-[19px] phone:text-[18px]">I design and develop modern SaaS web applications that help businesses scale faster using the latest technologies.</p>
                    </div>
                    <div className="extra">
                        <button className="view ml-5 h-10 w-[120px] rounded-full border-transparent bg-[rgba(255,100,90,0.8)] text-[15px] text-white phone:mt-2 phone:mr-2 phone:ml-0">
                            <a className="no-underline" href="#projects">View my work</a>
                        </button>
                        <button className="about ml-5 h-10 w-[120px] rounded-full border-transparent bg-[rgba(255,255,255,0.6)] text-[15px] phone:mt-2 phone:mr-2 phone:ml-0">
                            <a className="no-underline" href="#background">About me</a>
                        </button>
                    </div>
                </div>
                <div className="img flex tablet:flex-[1_1_40%] tablet:justify-center">
                    <img src={profile} className="image mt-[5%] ml-[20%] h-[450px] w-[450px] rounded-full bg-cover bg-no-repeat object-cover px-[10px] py-5 pl-5 tablet:m-0 tablet:aspect-square tablet:h-auto tablet:w-[min(100%,400px)] phone:w-[min(100%,320px)]" />
                </div>
            </div>
        </div> */}