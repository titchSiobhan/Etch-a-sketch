const container = document.querySelector('.container');
const button = document.querySelector('.clear');
const log = document.querySelector('.log');
const text = document.querySelector('.text')



    
   function newGrid() {
        let input = prompt('Select new grid size.');
        let num = Number(input);
        text.innerHTML = '';
        if (input === null || isNaN(num) || num < 1 || num > 100 ) {
            
            const div =document.createElement('p');
            div.textContent = 'Please pick a number between 1 and 100'
            text.appendChild(div);
            return null;
        } else {
            console.log(num)
            return num;
        }
    }; 
    

function rgb() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`
}




function sketchBox() {
    let x = newGrid();
    if (!x) return;
    container.innerHTML= '';
    for (let i = 0; i < x * x; i++) {
        const div = document.createElement("div");
        div.classList.add('box');
        
        div.style.width = `${100 / x}%`;
        div.style.height = `${100 / x}%`;
        div.addEventListener('mouseover', changeColour);
        container.appendChild(div);


        }
}
const boxes = document.querySelectorAll('.box');



function changeColour(event) {
   
const box = event.target;

box.style.backgroundColor = rgb();

}

boxes.forEach(box => {
box.addEventListener('mouseover', changeColour);
})


button.addEventListener('click', sketchBox);


sketchBox();