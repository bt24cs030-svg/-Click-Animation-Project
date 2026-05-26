const body = document.querySelector("body");

body.addEventListener("click", (event) => {
     const circleElement = document.createElement("div");
     circleElement.classList.add("circle");
     circleElement.textContent="hi";

     const arr = ["red", "blue", "green", "orange", "purple","brown"];
     circleElement.style.backgroundColor = arr[Math.floor(Math.random() * arr.length)];

     circleElement.style.left =`${event.clientX-25}px`;
     circleElement.style.top  = `${event.clientY-25}px`;

     body.appendChild(circleElement);

     setTimeout(() => {
        circleElement.remove();
     },5000)

})

