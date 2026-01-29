const bars = document.getElementsByClassName("bar");

let height;
let growAmount;

window.onload = function() {
    const scrollHeight = document.body.scrollHeight;
    window.scrollTo(0, scrollHeight);

    bars[0].style.height = "10px";
    bars[1].style.height = "25px";
    bars[2].style.height = "100px"

    growAmount = 0.001;
    height = bars[2].offsetHeight;

    requestAnimationFrame(update);
}

function update(){
    height = height + growAmount;
    growAmount = Math.min(growAmount * 1.00225, 30);
    bars[2].style.height = Math.round(height) + "px";
    console.log(height);
    requestAnimationFrame(update);
}
