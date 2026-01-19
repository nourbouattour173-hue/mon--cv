
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 

  
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    
    const subject = encodeURIComponent("Message de " + name);
    const body = encodeURIComponent("Nom : " + name + "\nEmail : " + email + "\n\nMessage :\n" + message);
    const mailtoLink = `mailto:nourbouattour173@gmail.com?subject=${subject}&body=${body}`;

    
    window.location.href = mailtoLink;

    
    form.reset();
});

