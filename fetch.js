

//fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
   // .then(response => {console.log(response); if (!response.ok){ throw new Error("errorNEW")}; return response.json(); })
   // .then(jsonn => console.log(jsonn))
   // .catch(error => {console.error(error)});


let image = document.getElementById("pokIMG")
async function techdata(){

    try{
        let pokiname = document.getElementById("pok").value.toLowerCase();
        let feedback = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokiname}`);
        if (!feedback.ok) {
            throw new Error("Pokémon not found");
        }

        const data = await feedback.json();

        console.log(data.sprites.front_default);
        image.src = data.sprites.front_default;
        image.style.display = "block";
        image.style.transform = "translateY(0)";
    }
    catch(error){
        image.src = "error.webp";
        image.style.display = "block";
        image.style.width = "100px";
        image.style.transform = "translateY(10px)";
        
        console.log(error);
        
    };
}
//techdata();