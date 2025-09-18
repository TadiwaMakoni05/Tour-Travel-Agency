const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const menuBtnIcon = document.querySelector('i')

menuBtn.addEventListener('click',(e)=>{
    navLinks.classList.toggle('open');

    const isOpen = navLinks.classList.contains('open');
    menuBtnIcon.setAttribute('class',isOpen ? 'ri-close-line' : 'ri-menu-line');

})
navLinks.addEventListener('click',(e) => {
    navLinks.classList.remove('open');
    menuBtnIcon.setAttribute('class','ri-menu-line');
})

const scrollRevealOption = {
    distance: "50px",
    origin: "top",
    duration: 1000,
};

ScrollReveal().reveal('.header__container h1',{
    ...scrollRevealOption,
})
ScrollReveal().reveal('.header__container p',{
    ...scrollRevealOption,
    delay: 500,
})
ScrollReveal().reveal('.header__container form',{
    ...scrollRevealOption,
    delay: 1000,
})
ScrollReveal().reveal('.feature__card' ,{
    duration:1000,
    interval:500
})
ScrollReveal().reveal('.destination__card' ,{
    ...scrollRevealOption,
    delay: 500,
})
ScrollReveal().reveal('.package__card' ,{
    duration:1000,
    interval:500
})

const swiper = new Swiper('.swiper', {
    loop:true,
    grabCursor:true,
    spaceBetween:20,
    slidesPerView:'auto',
    pagination: {
    el: '.swiper-pagination',
    }
});