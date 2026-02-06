const imageContainer = document.getElementById('image-container');
const messageHeading = document.getElementById('h');
const resetBtn = document.getElementById('reset');
const verifyBtn = document.getElementById('verify');
const resultPara = document.getElementById('para');

let selectedImages = [];
let imgClasses = ["img1", "img2", "img3", "img4", "img5"];

// Add one random duplicate
const randomIndex = Math.floor(Math.random() * imgClasses.length);
imgClasses.push(imgClasses[randomIndex]);

// Shuffle the array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[array[i]]];
    }
}

function init() {
    shuffle(imgClasses);
    imageContainer.innerHTML = '';
    selectedImages = [];
    resetBtn.style.display = 'none';
    verifyBtn.style.display = 'none';
    resultPara.textContent = '';
    
    imgClasses.forEach((className, index) => {
        const img = document.createElement('img');
        img.className = className;
        img.setAttribute('data-index', index); // unique identifier
        img.addEventListener('click', handleImageClick);
        imageContainer.appendChild(img);
    });
}

function handleImageClick(e) {
    const img = e.target;
    const index = img.getAttribute('data-index');

    // Prevent clicking the same image twice
    if (selectedImages.find(item => item.index === index)) return;
    if (selectedImages.length >= 2) return;

    img.classList.add('selected');
    selectedImages.push({ class: img.className.split(' ')[0], index: index });

    // Show reset button on first click
    if (selectedImages.length > 0) {
        resetBtn.style.display = 'inline-block';
    }

    // Show verify button on second click
    if (selectedImages.length === 2) {
        verifyBtn.style.display = 'inline-block';
    } else {
        verifyBtn.style.display = 'none';
    }
}

resetBtn.addEventListener('click', init);

verifyBtn.addEventListener('click', () => {
    if (selectedImages[0].class === selectedImages[1].class) {
        resultPara.textContent = "You are a human. Congratulations!";
    } else {
        resultPara.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
    }
    verifyBtn.style.display = 'none';
});

// Run on page load
init();