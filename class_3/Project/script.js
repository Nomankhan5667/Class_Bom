let fb_actions = document.getElementById("fb_actions");

fb_actions.addEventListener("click", function (e)  {
let action = e.target.name;
console.log(action);

if (action === "like") {
    e.target.style.color = "blue"
    alert("")
}

});



