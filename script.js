window.addEventListener("load", () => {
document.getElementById("loader").style.display = "none";
});

const texts = [
"Computer Science Engineering Student",
"App Developer",
"Tech Enthusiast",
"Web Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

if(count === texts.length){
count = 0;
}

currentText = texts[count];
letter = currentText.slice(0, ++index);

document.querySelector(".typing").textContent = letter;

if(letter.length === currentText.length){
count++;
index = 0;
setTimeout(type,1500);
}else{
setTimeout(type,100);
}

})();

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=
+counter.getAttribute("data-target");

const count=
+counter.innerText;

const increment=
target/100;

if(count<target){

counter.innerText=
Math.ceil(count+increment);

setTimeout(update,20);

}else{

counter.innerText=target;

}

};

update();

});

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("light");

});

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){
entry.target.classList.add("show");
}

});

});

document.querySelectorAll(".section").forEach(section=>{

observer.observe(section);

});