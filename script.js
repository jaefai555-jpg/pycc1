const randomButton = document.getElementById("random");
const imageChange = document.getElementById("image-change");
const textChange = document.getElementById("text-change");

const choices = ['hammer.png', 'scissors.png', 'paper.png'];

function getRandomChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

randomButton.addEventListener('click', function() {

    const selectedImage = getRandomChoice(); 
    
    imageChange.src = 'images/' + selectedImage;
    
    const resultText = selectedImage.replace('.png', '');
    textChange.innerText = "คุณได้: " + resultText;
});