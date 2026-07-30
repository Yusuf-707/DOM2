let userName = document.getElementById('userName')
let userStatus = document.getElementById('status')
let btn = document.getElementById('actionBtn')


btn.addEventListener("click", ()=>{
    userStatus.textContent = "<<В сети>>"
    userStatus.style.color = "green"
    btn.remove()
})