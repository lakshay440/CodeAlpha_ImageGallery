const images = [
    "image/img1.avif",
    "image/img2.jpg",
    "image/img3.jpg",
    "image/img4.jpg",
    "image/img5.jpg",
    "image/img6.jpg",
    "image/img7.webp",
    "image/img8.jpg"
];

let currentIndex = 0;

const fullImgBox = document.getElementById("fullImgBox");
const fullImg = document.getElementById("fullImg");

// Open Lightbox
function openFullImg(index){
    currentIndex = index;
    fullImg.src = images[currentIndex];
    fullImgBox.style.display = "flex";
}

// Close Lightbox
function closeFullImg(){
    fullImgBox.style.display = "none";
}

// Next / Previous
function changeImage(step){

    currentIndex += step;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    fullImg.src = images[currentIndex];
}

// Keyboard Navigation
document.addEventListener("keydown", function(e){

    if(fullImgBox.style.display === "flex"){

        if(e.key === "ArrowRight"){
            changeImage(1);
        }

        if(e.key === "ArrowLeft"){
            changeImage(-1);
        }

        if(e.key === "Escape"){
            closeFullImg();
        }

    }

});

// Image Filter

function filterSelection(category){

let items=document.getElementsByClassName("image");

for(let i=0;i<items.length;i++){

if(category=="all"){

items[i].style.display="block";

}

else{

if(items[i].classList.contains(category))

items[i].style.display="block";

else

items[i].style.display="none";

}

}

}
