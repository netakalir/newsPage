import { getData } from "./api.js"
import { createPost } from "./createPost.js"

export const root = document.getElementById("root")

let homeLink = document.createElement("a")
let newsLink = document.createElement("a")
let createPostLink = document.createElement("a")

let navBar = document.createElement("nav")
let navLeft = document.createElement("nav")
let navRight = document.createElement("nav")
let card;

export function createNevSide() {
    navBar.classList.add("navBar")
    homeLink.classList.add("links")
    newsLink.classList.add("links")
    createPostLink.classList.add("links")

    homeLink.textContent = "Home"
    newsLink.textContent = "News"
    createPostLink.textContent = "CreatePost"

    navLeft.appendChild(homeLink)
    navRight.appendChild(newsLink)
    navRight.appendChild(createPostLink)

    navBar.appendChild(navLeft)
    navBar.appendChild(navRight)

    root.appendChild(navBar)
}


function insertTitle(Title) {
    const title = document.createElement("p")
    title.classList.add("title")
    title.textContent = Title
    return title
}
function insertImg(src) {
    const img = document.createElement("img")
    img.classList.add("img")
    if (src)
        img.src = src
    return img
}
function insertAuther(Auther) {
    const auther = document.createElement("p")
    auther.classList.add("author")
    auther.textContent = Auther
    return auther
}

async function insertData() {
    const data = await getData();
    localStorage.setItem("articles", JSON.stringify(data.articles))
    const saved = JSON.parse(localStorage.getItem("articles")) || []
    const container = document.createElement("div");
    container.classList.add("container")
    saved.forEach(article => {
        const title = insertTitle(article.title);
        const img = insertImg(article.urlToImage);
        const author = insertAuther(article.author);

        card = document.createElement("div");
        card.classList.add("card");

        card.appendChild(title);
        card.appendChild(img);
        card.appendChild(author);

        card.addEventListener("click", () => {
            root.innerHTML = "";
            createNevSide()
            const details = document.createElement("div");
            details.classList.add("article-details");

            const titleEl = document.createElement("h1");
            titleEl.textContent = article.title;
            titleEl.classList.add("titleEl")

            const imgEl = document.createElement("img");
            imgEl.src = article.urlToImage;
            imgEl.classList.add("imgEl");

            const authorEl = document.createElement("p");
            authorEl.textContent = article.author;
            authorEl.classList.add("authorEl")

            const descEl = document.createElement("p");
            descEl.textContent = article.content || "";
            descEl.classList.add("descEl")

            details.appendChild(titleEl);
            details.appendChild(imgEl);
            details.appendChild(authorEl);
            details.appendChild(descEl);

            root.appendChild(details);
        });
        container.appendChild(card);

    });
    root.appendChild(container)
}

function moveToHome() {
    homeLink.addEventListener("click", () => {
        root.innerHTML = "";
        loadPage()
    })
}

function moveToNewPost() {
    createPostLink.addEventListener("click", () => {
        root.innerHTML = "";
        createNevSide()
        createPost()
    })
}





function loadPage() {
    createNevSide()
    insertData()
    moveToNewPost()
}
loadPage()
moveToHome()