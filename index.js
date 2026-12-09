var motto = document.getElementById("motto")
motto.innerHTML = "Learning <strong>Javascript</strong> is fun"
motto.style.color= "blue"

motto.onclick = function(){
    console.warn("Motto clicked")
    motto.style.color="red"
}