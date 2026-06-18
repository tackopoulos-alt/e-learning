
AOS.init({duration:1000, once:true});
function toggleMenu(){
    document.getElementById('menu').classList.toggle('active');
}
function animateCounter( id, target, speed){
    let count = 0;
    const interval = setInterval(() =>{
        if(count < target){
            count++;
            document.getElementById(id).innerText = count;
        }else{
            clearInterval(interval);
        }
    }, speed)
}
animateCounter('courseCount' , 100, 100);
animateCounter('studientCount' , 310, 310);

const wrapper = document.getElementById('testimonialWrapper');
const dots = document.querySelectorAll('.dot');
const testimonials = document.querySelectorAll('.testimonial');

let currentSlide = 0;
const visibleCards = 2;
const totalSlides = testimonials.length / visibleCards;

function moveToSlide(index) {
    if (index >= totalSlides) return;

    currentSlide = index;
    wrapper.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

// Auto slide
setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlide;
    moveToSlide(currentSlide);
}, 5000);

//scroll events

window.onscroll = () =>{
    const scrollY = window.scrollY,
          header = document.getElementById("mainHeader"),
          topBtn = document.getElementById("backToTop");
    header.classList.toggle("fixed", scrollY > 100);
    topBtn.style.display = scrollY > 300 ? "block" : "none";
};

document.getElementById("backToTop")?.addEventListener("click", () =>{
    window.scrollTo({top:0, behavior:"smooth"});
})