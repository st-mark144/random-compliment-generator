const complimentTitle = document.querySelector("h2");
const nextBtn = document.querySelector("#nextBtn");

const complimentsIndex = [
    "You Got This!",
    "Stop Worrying, Everything Will Be Fine",
    "Just Stay Consistent",
    "Be The Person You Dream To Be",
    "Nothing Can Stop You, Not Even Yourself!",
    "You Are Loved & Supported",
    "Always Evolve Positively",
    "You Are A 200IQ Individual",
    "Being Smart Means Working Hard"
];

let lastIndex = null

const randomQuotes = () => {
    let index = Math.floor(Math.random()* complimentsIndex.length)

    while (lastIndex === index) {
      index = Math.floor(Math.random()* complimentsIndex.length)
    }

    complimentTitle.textContent = complimentsIndex[index]
    lastIndex = index
    console.log(index)
};

nextBtn.addEventListener("click", randomQuotes);