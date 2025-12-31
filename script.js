const inputEl = document.getElementById("input");
const infoTextEl = document.getElementById("info-text");
const meaningContainerEl = document.getElementById("meaning-container");
const titleEl = document.getElementById("title");
const meaningEl = document.getElementById("meaning");

async function translateWord(word) {
  try {
    infoTextEl.style.display = "block";
    meaningContainerEl.style.display = "none";
    infoTextEl.innerText = `Traduciendo "${word}"...`;

    const url = `https://api.mymemory.translated.net/get?q=${word}&langpair=es|en`;
    const result = await fetch(url).then((res) => res.json());

    infoTextEl.style.display = "none";
    meaningContainerEl.style.display = "block";

    titleEl.innerText = word;
    meaningEl.innerText = result.responseData.translatedText || "N/A";
  } catch (error) {
    console.error(error);
    infoTextEl.innerText = `Ocurrió un error, intenta más tarde`;
  }
}

inputEl.addEventListener("keyup", (e) => {
  if (e.target.value && e.key === "Enter") {
    translateWord(e.target.value);
  }
});
