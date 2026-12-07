let bookBtn = document.getElementById("bookBtn")
let message = document.getElementById("message")

bookBtn.addEventListener("click", function () {
    let name = document.getElementById("name").value
    let mail = document.getElementById("mail").value

    if (name === "") {
        message.innerText = "Введіть ім'я"
        message.style.color = "darkred"
        return
    }

    if (mail === "") {
        message.innerText = "Введіть пошту"
        message.style.color = "darkred"
        return
    }

    message.innerText = "Дякую " + name
    message.style.color = "darkgreen"
})
