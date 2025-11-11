const box = document.getElementById('box');

box.addEventListener ( "click", ()=> {
    box.style.background = 'lightgreen';
    box.textContent = 'Clicked';
})