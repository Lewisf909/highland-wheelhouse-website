// Build the shared enquiry popup once on each page.
const modalContainer = document.createElement("div");
modalContainer.innerHTML = `
    <div class="modal" id="myModal" role="dialog" aria-modal="true" aria-labelledby="enquiryTitle">
        <div class="modal-content">
            <button class="close" type="button">Close</button>
            <h2 id="enquiryTitle">Customer enquiry</h2>
            <form id="enquiryForm" action="https://httpbin.org/post" method="post" >
                <label for="name">Name</label>
                <input id="name" name="name" type="text" placeholder="Your name">

                <label for="email">Email address</label>
                <input id="email" name="email" type="email" placeholder="Your email address">

                <label for="message">Message</label>
                <input id="message" name="message" type="text" placeholder="Your enquiry">

                <input id="enquiryBtn" type="submit" value="Send Enquiry">
                <p id="enquiryMessage" aria-live="polite"></p>
            </form>
        </div>
    </div>
`;
document.body.append(modalContainer.firstElementChild);

const modal = document.getElementById("myModal");
const btn = document.getElementById("myBtn");
const span = document.querySelector(".close");

if (btn) {
    btn.addEventListener("click", function(){
        modal.style.display = "block";
    });

    span.addEventListener("click", function(){
        modal.style.display = "none";
    });

    window.addEventListener("click", function(event){
        if (event.target === modal){
            modal.style.display = "none";
        }
    });
}

document.getElementById("enquiryForm").addEventListener("submit", checkEnquiry);

function checkEnquiry(event){
    

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const enquiryMessage = document.getElementById("enquiryMessage");

    if (name.trim() === "" || email.trim() === "" || message.trim() === ""){
        event.preventDefault();
        enquiryMessage.textContent = "Please fill in all three fields.";
        return;
    }

    enquiryMessage.textContent = "Thanks for your enquiry. This demo does not send messages yet.";
}

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event){

        const email = document.getElementById("newsletterEmail");
        const newsletterMessage = document.getElementById("newsletterMessage");

        if (email.value.trim() === "" || !email.checkValidity()) {
            newsletterMessage.textContent = "Please enter a valid email address.";
            return;
        }

        newsletterMessage.textContent = "Thanks for your interest! Newsletter sign-up is has been confirmed.";
    });
}

const footerElement = document.createElement("footer");
footerElement.className = "twoColumns";
footerElement.innerHTML = `
        <div>
            <img src="images/logo.png" alt="Highland Wheelhouse">

            <p class="social-links">
                <a href="https://www.facebook.com/"><img src="images/facebook.png" alt="Facebook"></a>
                <a href="https://www.instagram.com/"><img src="images/instagram.png" alt="Instagram"></a>
                <a href="https://www.youtube.com/"><img src="images/youtube.png" alt="YouTube"></a>
            </p>
        </div>
        <div>
            <h2>Contact details</h2>
            <p>Highland Wheelhouse<br>
                Unit 2, Wilderness Forest<br>
                Fort Coe, Highlands, Scotland<br>
                HH99 HW5</p>
            <p>
                01999721 724 522<br>
                hello@highlandwheelhouse.co.uk
            </p>
        </div>
    `;

document.body.append(footerElement);
