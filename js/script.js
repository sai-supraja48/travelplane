// ===============================
// Mobile Menu Toggle
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// ===============================
// Sticky Navbar Shadow
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
    }
    else{
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.08)";
    }

});


// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


// ===============================
// Back To Top Button
// ===============================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.borderRadius = "50%";
topButton.style.border = "none";
topButton.style.background = "#0F4C81";
topButton.style.color = "#fff";
topButton.style.fontSize = "22px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";
topButton.style.boxShadow = "0 5px 12px rgba(0,0,0,.2)";

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topButton.style.display = "block";

    }

    else{

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ===============================
// Newsletter Validation
// ===============================

const newsletterForm = document.querySelector(".newsletter form");

if(newsletterForm){

newsletterForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const email = newsletterForm.querySelector("input").value;

    if(email === ""){

        alert("Please enter your email.");

        return;

    }

    alert("Thank you for subscribing!");

    newsletterForm.reset();

});

}


// ===============================
// Search Form
// ===============================

const searchForm = document.querySelector(".search form");

if(searchForm){

searchForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Search feature coming soon!");

});

}


// ===============================
// Testimonials Auto Change
// ===============================

const reviews = [

{
name:"Sai Krishna",
text:"Amazing trip! The hotels and sightseeing were excellent."
},

{
name:"Rahul",
text:"Best travel company. Everything was perfectly organized."
},

{
name:"Priya",
text:"Affordable prices and friendly guides. Highly recommended!"
},

{
name:"Anjali",
text:"Wonderful experience with Travel Plane. I'll definitely book again."
}

];

const reviewText = document.querySelector(".testimonial p");
const reviewName = document.querySelector(".testimonial h4");

let index = 0;

if(reviewText && reviewName){

setInterval(()=>{

index++;

if(index >= reviews.length){

index = 0;

}

reviewText.innerHTML = `"${reviews[index].text}"`;

reviewName.innerHTML = "- " + reviews[index].name;

},3000);

}