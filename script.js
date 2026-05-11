const insert=document.querySelector(".insert")

window.addEventListener("keydown", (e)=>{
    insert.innerHTML=`
    <div class="key" >${e.key}
    <small>  Key</small>
    </div>
    
    <div class="key"> ${e.keyCode}
    <small>  KeyCode</small>
    </div>
    
    <div class="key">${e.code}
    <small>  code</small>
    </div>`
})