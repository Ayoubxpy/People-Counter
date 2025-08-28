let countEl = document.getElementById("countEl")
let saveEl = document.getElementById("save-el")
let count = 0

function increment() {
    count = count + 1
    updateCounter()
    console.log(count)
}

function decrement() {
    if (count > 0) {  
        count = count - 1
        updateCounter()
    }
}

function updateCounter() {
    countEl.innerText = count
    countEl.style.transform = "scale(1.1)"
    setTimeout(() => {
        countEl.style.transform = "scale(1)"
    }, 100)
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.style.opacity = "0.5"
    setTimeout(() => {
        count = 0
        updateCounter()
        countEl.style.opacity = "1"
    }, 300)
}