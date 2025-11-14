function goNEXT(){
    window.location.href = "index1.html"
}
function selectOption(option) {
    let all = option.parentNode.querySelectorAll("li");
    all.forEach(li => li.style.background = "#f3f3f3");

    option.style.background = "#c9ffd1"; 
}
function toggleAns(num){
    let ans = document.getElementById("ans" + num);
    let btn = ans.previousElementSibling;

    if(ans.style.display === "block"){
        ans.style.display = "none";
        btn.textContent = "Show Answer";
    } else {
        ans.style.display = "block";
        btn.textContent = "Hide Answer";
    }
}
