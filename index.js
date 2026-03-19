function getCharacters(done){
    /*
    ~~ Función especifica ~~
    Aqui recogemos los datos de la API que queremos recolectar, en este caso, la información de la API libre acceso de información de "Rick & Morty", con los datos que posee su imagen de perfil, nombre y situación 'actual'
    */
    const results = fetch ("https://rickandmortyapi.com/api/character");

    results.then(response => response.json()).then(data => {
        done(data)
    });
}

getCharacters(data => {
    console.log(data);

    data.results.forEach(personaje => {
        /* 
        ~~ Funciones de este Article ~~
        Al realizar un constante forEach, que su función es repetir constantemente por "cada personaje" que se muestra en el resultado de la data mostrado en la API del fetch
        */
        const article = document.createRange().createContextualFragment(/*html*/`
            <article>
                <div class="image-container">
                    <img src="${personaje.image}" alt="Personaje">
                </div>
                <h2>${personaje.name}</h2>
                <span>${personaje.status}</span>
            </article>
            `
        );
        const main = document.querySelector("main");
        main.append(article);
    })
})