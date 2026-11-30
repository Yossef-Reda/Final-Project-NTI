// دا الجزء الخاص بتفاصيل كل منتج
document.querySelector(".btn1").addEventListener("click", function () {
    alert("Al Ahly Home Jersey\nPrice: 650 EGP\nDetails: Breathable lightweight fabric, comfortable athletic fit, available in sizes S to XXL, ideal for matches and daily wear.");
});

document.querySelector(".btn2").addEventListener("click", function () {
    alert("Away White Jersey\nPrice: 650 EGP\nDetails: Soft sweat-wicking jersey material, clean sporty cut, great for warm weather, training, and casual outings.");
});

document.querySelector(".btn3").addEventListener("click", function () {
    alert("Nike Mercurial Boots\nPrice: 1800 EGP\nDetails: Lightweight design built for quick acceleration, responsive grip, and high-speed movement on the pitch.");
});

document.querySelector(".btn4").addEventListener("click", function () {
    alert("Black Turf Boots\nPrice: 1500 EGP\nDetails: Durable upper with multi-stud outsole designed for strong traction and stability on artificial turf.");
});

document.querySelector(".btn5").addEventListener("click", function () {
    alert("Adidas F50 Turf Boots\nPrice: 1900 EGP\nDetails: Agile fit with textured touch zone for ball control and reliable grip on turf surfaces.");
});

document.querySelector(".btn6").addEventListener("click", function () {
    alert("AC Milan Home Jersey\nPrice: 700 EGP\nDetails: Classic striped design made from breathable athletic mesh, regular fit, suitable for fans and casual training.");
});

document.querySelector(".btn7").addEventListener("click", function () {
    alert("White & Gold Football Boots\nPrice: 1750 EGP\nDetails: Clean white and gold finish with cushioned insole and firm traction for comfort during long sessions.");
});

document.querySelector(".btn8").addEventListener("click", function () {
    alert("Liverpool Home Jersey\nPrice: 700 EGP\nDetails: Smooth moisture-wicking fabric, comfortable collar and sleeves, great for everyday wear and light workouts.");
});

document.querySelector(".btn9").addEventListener("click", function () {
    alert("Barcelona Home Jersey\nPrice: 700 EGP\nDetails: Vibrant club colors with lightweight quick-dry fabric and a relaxed athletic fit for daily comfort.");
});

document.querySelector(".btn10").addEventListener("click", function () {
    alert("FIFA Official Match Ball\nPrice: 950 EGP\nDetails: Balanced panels for consistent flight and touch, durable outer layer suited for regular training and matches.");
});

document.querySelector(".btn11").addEventListener("click", function () {
    alert("Barcelona Retro Jersey\nPrice: 800 EGP\nDetails: Vintage-inspired look with soft cotton-blend feel and classic cut, ideal for collectors and casual style.");
});

document.querySelector(".btn12").addEventListener("click", function () {
    alert("Manchester City Home Jersey\nPrice: 700 EGP\nDetails: Fresh sky-blue athletic jersey with breathable weave, flexible movement, and comfortable everyday fit.");
});



// دا بتاع تغير الالوان اللي بتحصل كا ما اضغط علي add product
let colors = ["#440c0c77", "#052944c9", "#3270377d", "#9165209c", "#320716", "#25032b96"];
let index = 0;

let addBtns = document.querySelectorAll(".add-cart");

for (let i = 0; i < addBtns.length; i++) {
    addBtns[i].addEventListener("click", function () {
        document.body.style.backgroundColor = colors[index];
        index++;
        if(index==colors.length)
        {
            index=0;
        }
        
    });
}