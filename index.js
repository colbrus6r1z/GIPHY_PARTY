// look back at the <readme.md> file for some hints //
// working API key //
const giphyApiKey = "f6VYMuhwu42P1L4Xi85vPR1r0lss5aDg";
const generateGifsButton = document.getElementById("generate-gif-btn");
const removeGifsButton = document.getElementById("remove-gif-btn");
const display = document.getElementById("display-div");

generateGifsButton.addEventListener("click", generateGifs);
removeGifsButton.addEventListener("click", removeGifs);

async function grabGifFromApi(query){
    const response = await axios.get(`http://api.giphy.com/v1/gifs/search?q=${query}&api_key=${giphyApiKey}&limit=10`)

    return response.data.data.map((val)=> {
        return {
            gifURL: val.images.fixed_width.url
        }
    })
}

function getInputData(){
    const dataInput = document.getElementById("search-input");
    return dataInput.value;
}

async function generateGifs(e) {
    e.preventDefault();
    display.innerHTML = "WOW! So many gifs! Let's see what we found for your search term!";
    const inputData = getInputData();

    const gifs = await grabGifFromApi(inputData);

    const firstRow = document.createElement("div");
    const secondRow = document.createElement("div");

    firstRow.classList.add('row', 'first')
    secondRow.classList.add('row', 'second')

    for (let i=0; i <gifs.length / 2; i++){
        const img =document.createElement("img");

        img.src = gifs[i].gifURL;
        firstRow.appendChild(img);
    }

    for (let i=5; i<gifs.length; i++){
        const img = document.createElement("img");
        img.src = gifs[i].gifURL;
        secondRow.appendChild(img);
    }

    display.appendChild(firstRow);
    display.appendChild(secondRow);
}

function removeGifs(){
    display.innerHTML = "";
    display.innerHTML = "That was a lot of fun! Let's see what else we can find!<br>Enter another search term and click the 'Let's Find Some GIFs!' button to generate some more!";
}