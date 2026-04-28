let icon = document.querySelector('.icon');

window.addEventListener('scroll',()=>{
    if(window.scrollY >= 150){
        icon.classList.add('show-arrow');
    }
    else{
        icon.classList.remove('show-arrow');
    }
})