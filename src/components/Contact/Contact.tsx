import quote from "../../assets/quote.png"
import avatar from "../../assets/avatar2.png"
import "./Contact.css"
function Contact(){
    return(
        <>
        <section id="contact">
    <div class="quote">
       <div class="quote-word">
        <img src="assets/quote.png" width="150" height="150" alt="quote">
        <p>Hawi is a Team-player that makes sure everyone is on the same page. She delivers products on time.</p>
    </div>
    <div class="testimony">
        <img src="assets/avatar2.png" width="170" height="170" alt="testimony">
        <h4>Doreen Edwina Owoo, Founder of Cipher</h4>
    </div>
    </div>
    <div class="contact-info">
        <div class="word">
            <h2>Lets create something amazing together</h2>
        </div>
        <div class="address">
        <a href="mailto:hawiketema1998@gmail.com">
            <i class="fa-solid fa-envelope"></i>
        </a>

        <a href="https://github.com/hawi-b" target="_blank">
            <i class="fa-brands fa-github"></i>
        </a>

        <a href="https://linkedin.com/in/yourusername" target="_blank">
            <i class="fa-brands fa-linkedin"></i>
        </a>
            
        </div>
    </div>
    
</section>
        </>
    )
}

export default Contact