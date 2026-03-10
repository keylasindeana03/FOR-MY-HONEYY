function showPage2(){
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');

    // Bunga matahari jatuh
    for(let i=0; i<7; i++){
        const flower = document.createElement('div');
        flower.classList.add('sunflower');
        flower.style.left = Math.random()*window.innerWidth + 'px';
        flower.style.animationDuration = 3 + Math.random()*2 + 's';
        document.body.appendChild(flower);
        setTimeout(()=> flower.remove(), 5000);
    }

    // Fade-out page1, fade-in page2
    page1.style.opacity = 0;
    setTimeout(()=>{
        page1.style.pointerEvents = 'none';
        page2.style.pointerEvents = 'auto';
        page2.style.opacity = 1;
    }, 800);
}