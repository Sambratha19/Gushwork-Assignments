const images = [
  "Images/image.jpg",
  "Images/image1.jpg",
  "Images/image2.jpg",
  "Images/image3.jpg",
];

let currentIndex = 0;

const img = document.getElementById("carousel-img");
const nextBtn = document.querySelector(".arrow.right");
const prevBtn = document.querySelector(".arrow.left");

// Next Image
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  img.src = images[currentIndex];
});

// Previous Image
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  img.src = images[currentIndex];
});


listBox();
function listBox(){
    const list=document.getElementById("list-box");
    images.forEach(src =>{
        const card=document.createElement("div");
        card.innerHTML=`
        <img src=${src}>`;

        list.appendChild(card);
    })
}

scrollingsection5();
function scrollingsection5(){
  const container = document.getElementById("buttom");

  images.forEach(src => {
        const card = document.createElement("div");
        card.className = "div1";

        card.innerHTML = `
            <img src="${src}" />

            <div class="overlay-text">
                <p class="head">Fishnet Manufacturing</p>
                <p class="normal">
                    High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads.
                </p>
            </div>
        `;

        container.appendChild(card);
    });
}