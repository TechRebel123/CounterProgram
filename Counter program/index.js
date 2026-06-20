let number = 0;
document.getElementById("H2").textContent = number;

document.getElementById("Decrease").onclick = function(){
    number--;
    document.getElementById("H2").textContent = number;
}

document.getElementById("Increase").onclick = function(){
    number++;
    document.getElementById("H2").textContent = number;
}

document.getElementById("Reset").onclick = function(){
    number = 0;
    document.getElementById("H2").textContent = number;
}