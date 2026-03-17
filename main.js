// prendo gli elementi
let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logoNavbar = document.querySelector('#logoNavbar');
let circle = document.querySelector('#circle');
let menu = document.querySelector('#navbarSupportedContent');




// ===== NAVBAR SCROLL (GIALLA in alto / NERA in scroll) =====

let togglerBtn  = document.querySelector('.navbar-toggler');
let togglerIcon = document.querySelector('.navbar-toggler-icon');

function navbarScroll(){
    if(window.scrollY > 0){
        
        navbar.classList.remove('bg-black');
        navbar.classList.add('bg-orange');
        
        links.forEach((link)=> {link.style.color = 'black'});
        
        // NAVE NERA quando scrolli
        logoNavbar.src = "./media/download black.png";
        
        // ROTELLA NERA quando scrolli
        circle.src = "./media/logoNero.png";
        
        // HAMBURGER linee nere
        togglerIcon.style.setProperty(
            'background-image',
            "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='black' stroke-linecap='round' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e\")",
            'important'
        );
        
        // ✅ bordo NERO (forzato)
        togglerBtn.style.setProperty('border', '1px solid black', 'important');
        
    } else {
        
        navbar.classList.remove('bg-orange');
        navbar.classList.add('bg-black');
        
        links.forEach((link)=> {link.style.color = 'var(--yellow)'});
        
        // NAVE GIALLA quando sei su
        logoNavbar.src = "./media/download yellow.png";
        
        // ROTELLA GIALLA quando sei su
        circle.src = "./media/logoGiallo.png";
        
        // HAMBURGER linee gialle
        togglerIcon.style.setProperty(
            'background-image',
            "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgb(241,198,69)' stroke-linecap='round' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e\")",
            'important'
        );
        
        // ✅ bordo GIALLO (forzato)
        togglerBtn.style.setProperty('border', '1px solid rgb(241,198,69)', 'important');
    }
}

// applico subito + allo scroll
navbarScroll();
window.addEventListener('scroll', navbarScroll);

// ===== CLICK ROTELLA =====
circle.addEventListener('click',()=>{
    
    // apro o chiudo il menu
    menu.classList.toggle('show');
    
    // ruoto la rotella
    circle.classList.toggle('rotated');
    
});


// ===== QUANDO APRO CON HAMBURGER =====
menu.addEventListener('shown.bs.collapse', ()=>{
    
    circle.classList.add('rotated');
    
});


// ===== QUANDO CHIUDO CON HAMBURGER =====
menu.addEventListener('hidden.bs.collapse', ()=>{
    
    circle.classList.remove('rotated');
    
});


//chiamate asincrone:
let firstNumber = document.querySelector('#firstNumber');
let secondNumber = document.querySelector('#secondNumber');
let thirdNumber = document.querySelector('#thirdNumber');
//creo variabile confirm
let confirm = true;


function createInterval(n, element, time){
    let counter = 0;
    let interval = setInterval(()=>{
        if(counter < n){
            counter++
            element.innerHTML = counter;
        }else{
            console.log('Mi fermo!');
            clearInterval(interval);
            
        }
    }, time);
    
    //setTime out: fa partire un blocco di istruzioni dopo tot secondi
    setTimeout(()=>{
        confirm = true;
    }, 5000);
};





let observer = new IntersectionObserver( (entries)=>{
    
    entries.forEach((entry)=>{
        
        if(entry.isIntersecting && confirm){
            createInterval(100, firstNumber, 100);
            createInterval(200, secondNumber, 50);
            createInterval(300, thirdNumber, 20);
            confirm = false;
            
        }
        
    });
    
} );

observer.observe(firstNumber);

let reviews = [
    {user : 'Mattia', description : 'il più bel sito di annunci', rank : 5 },
    {user : 'Maria', description : `Non mi sa di nulla`, rank : 1 },
    {user : 'Paolo', description : `Mi piace tranne per il logo`, rank : 3 },
    {user : 'Marzia', description : `sito fantastico`, rank : 5 },
    {user : 'Sofia', description : `bellissimo!`, rank : 5 },
]

let swiperWrapper = document.querySelector('.swiper-wrapper');

reviews.forEach((recensione)=>{
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
    
    <div class="card-review">
        <p class="lead text-center"> ${recensione.description}</p>
        <p class="h4 text-center">${recensione.user}</p>
        
        <div class="d-flex justify-content-center star">
          
         
        </div>
     
    </div>
                
                
        `;
    
    swiperWrapper.appendChild(div);
});

let stars = document.querySelectorAll('.star');

//<i class="fa-solid fa-star"></i>

stars.forEach((star, index)=>{
   for(let i = 1; i <= reviews[index].rank; i++){
      let icon = document.createElement('i');
      icon.classList.add('fa-solid', 'fa-star');
      star.appendChild(icon);
   }

   let difference = 5 - reviews[index].rank;
   
   for(let i = 1; i <= difference; i++){
      let icon = document.createElement('i');
      icon.classList.add('fa-regular', 'fa-star');
      star.appendChild(icon);
   }
})
// swiper
const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,
    effect: "flip",
    grabCursor: true,
    
    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

     autoplay: {
     delay: 3000,
 },
    
});
