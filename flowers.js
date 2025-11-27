let flowers = ['flow1.png', 'flow2.png'];
let current = 0;

document.body.addEventListener('click', function(event) {
    let X = event.clientX;
    let Y = event.clientY;

    let flowerImg = document.createElement('img');
    flowerImg.src = flowers[current];
    flowerImg.style.position = 'absolute';
    let width = 500;
    let height = 500;
    flowerImg.style.left = (X - width / 2) + 'px';
    flowerImg.style.top = (Y - height / 2) + 'px';
    flowerImg.style.width = '500px';
    flowerImg.style.height = '500px';

    document.body.appendChild(flowerImg);

    current++;
    if (current >= flowers.length) current = 0;
});
