console.log("work")

async function getImg() {
    const response = await fetch("https://api.unsplash.com/search/photos?page=1&query=green_nature&per_page=1&client_id=YOUR_UNSPLASH_ACCESS_KEY");
    const img = await response.json();
    console.log(img);
  }

function changeBackground() {
    const container = document.getElementById("container");
    container.style.backgroundColor = "blue";
}

