const root = document.getElementById("root")


const section = document.createElement("section")
const form = document.createElement("form")
const titleHeader = document.createElement("p")
const imgHeader = document.createElement("p")
const contentHeader = document.createElement("p")
const auterHeader = document.createElement("p")
const title = document.createElement("input")
const img = document.createElement("input")
const content = document.createElement("textarea")
const auther = document.createElement("input")
const sendBtn = document.createElement("button")
section.classList.add("section")
form.classList.add("form")
titleHeader.classList.add("headers")
titleHeader.textContent = "Title:"
imgHeader.classList.add("headers")
imgHeader.textContent = "Img:"
contentHeader.classList.add("headers")
contentHeader.textContent = "Content:"
auterHeader.classList.add("headers")
auterHeader.textContent = "Auter:"
title.classList.add("title")
img.classList.add("upload-label") 
img.type = "file"
img.accept = "image/*"
content.classList.add("descEl")
auther.classList.add("auther")
sendBtn.classList.add("formButton")
sendBtn.type = "button"

export function createPost() {
    sendBtn.textContent = "send"
    sendBtn.addEventListener("click", () => {
        root.innerHTML = ""
        const msg = document.createElement("h1")
        msg.textContent = "Your report has been successfully received."
        msg.classList.add("msg")
        root.appendChild(msg)
    })
    form.appendChild(titleHeader)
    form.appendChild(title)
    form.appendChild(imgHeader)
    form.appendChild(img)
    form.appendChild(contentHeader)
    form.appendChild(content)
    form.appendChild(auterHeader)
    form.appendChild(auther)
    form.appendChild(sendBtn)
    section.appendChild(form)
    root.appendChild(section)
}
