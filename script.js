const filterbtns = document.querySelectorAll(".filter-btn");
const imgcards = document.querySelectorAll(".img-card");
const lightbox =document.getElementById('lightbox');
const lightboxImg= document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closebtn= document.querySelector('.close-btn')
filterbtns.forEach(btn => {
    btn.addEventListener('click',() =>{
        const filter = btn.getAttribute('data-filter');

        imgcards.forEach(card =>{
            const category= card.getAttribute("data-category");

            if(filter==='all' || category===filter){
                card.style.display='block';
            }else{
                card.style.display='none';
            }
        });
    });
});

imgcards.forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const caption = card.querySelector('.caption');

        document.getElementById('lightbox-img').src = img.src;
        document.getElementById('lightbox-caption').textContent = caption.textContent;
        document.getElementById('lightbox').classList.add('active');
    });
});

imgcards.forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const caption = card.querySelector('.caption');

        lightboxImg.src = img.src;
        lightboxCaption.textContent = caption.textContent;
        lightbox.classList.add('active');
    });
});
imgcards.forEach(card => {
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const caption = card.querySelector('.caption');

        lightboxImg.src = img.src;
        lightboxCaption.textContent = caption.textContent;
        lightbox.classList.add('active');
    });
});



lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        lightbox.classList.remove('active');
    }
});

