//////////////  Завдання 1  ///////////////

const myText = document.getElementById("myText");

  const interval = setInterval(() => {
    myText.textContent += " Hello!  "; // додає нове "Hello"
  }, 1000);

  const timer5 = setTimeout(() => {
    clearInterval(interval);
  }, 5000);


//////////////  Завдання 2  ///////////////

const box1 = document.querySelector(".box-1")
const box2 = document.querySelector(".box-2")
const box3 = document.querySelector(".box-3")

 const intervalBox = setInterval(() => {
     box1.style.width = "100px";
     box2.style.margin = "50px"
     box3.style.backgroundColor = "#190d82ff"
 }, 4000);

//////////////  Завдання 3  ///////////////

  let score = 0;
  const btn = document.getElementById("btn");
  const scoreEl = document.getElementById("score");

  btn.addEventListener("click", () => {
    score++;
    scoreEl.textContent = score;
  });


  const timer = setTimeout(() => {
    btn.disabled = true; 
    alert("Гра закінчена! Твої очки: " + score);
  }, 5000);

//////////////  Завдання 4  ///////////////

const input = document.getElementById("input")
input.addEventListener("change", ()=> {
  const timer = setTimeout(() => {
    alert("час вийшов!")
  }, input.value);
  
})









