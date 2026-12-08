let planetes = [
    {
        "nom": "Mercure",
        "image": "mercure.jpg"
    },
    {
        "nom": "Vénus",
        "image": "venus.jpg"
    },
    {
        "nom": "Terre",
        "image": "terre.jpg"
    },
    {
        "nom": "Mars",
        "image": "mars.jpg"
    },
    {
        "nom": "Jupiter",
        "image": "jupiter.jpg"
    },
    {
        "nom": "Saturne",
        "image": "saturne.jpg"
    },
    {
        "nom": "Uranus",
        "image": "uranus.jpg"
    },
    {
        "nom": "Neptune",
        "image": "neptune.jpg"
    }
]


let section = document.getElementById("lesPlanetes")

// je parcours mon tableau de planetes
// pour chacune des planetes
planetes.forEach(planete => {

    // je construis le template en injectant la donnée
    let template = `<div class="card">
        <img src="assets/${planete.image}" alt="">
        <h2>${planete.nom}</h2>
    </div>`


// je l'envoie dans le DOM la où je souhaite l'afficher
section.innerHTML += template

})
