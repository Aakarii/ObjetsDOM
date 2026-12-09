// va lire dans le fichier JSON pour récuperer les infos des planetes
fetch("data_planete.json")
// ensuite
.then(rep => {
    // transforme ce que tu as vu en un objet exploitable
    return rep.json()
})
.then(data => {
    // ma donnée est accessible ici
    console.log(data)
    affiche(data)

    // bouton Taille (on utilise bien "boutonTaille")
    let boutonTaille = document.getElementById("btnTaille")
    boutonTaille.addEventListener("click", () => {
        let tabTaille = data.sort((a, b) => a.diametre - b.diametre)
        affiche(tabTaille)
    })

    // bouton Distance (en dehors du premier et on utilise "boutonDistance")
    let boutonDistance = document.getElementById("btnDistance")
    boutonDistance.addEventListener("click", () => {
        let tabDistance = data.sort((a, b) => a.distanceSoleil - b.distanceSoleil)
        affiche(tabDistance)
    })
})

// Role : affiche dans le document les planetes
// Parametre : planetes, le tableau des planete
// retour rien
function affiche(planetes) {
    let section = document.getElementById("lesPlanetes")
    // vider la section
    section.innerHTML = ""

    // je parcours mon tableau de planetes
    // pour chacune des planetes
    planetes.forEach(planete => {
        // je construis le template en injectant la donnée
        let template = `<div class="card">
            <img src="assets/${planete.image}" alt="">
            <h2>${planete.nom}</h2>
            <h3>Diamètre : ${planete.diametre} km</h3>
            <h3>Distance soleil : ${planete.distanceSoleil} km</h3>
            <p>${planete.description}</p>
        </div>`

        // je l'envoie dans le DOM la où je souhaite l'afficher
        section.innerHTML += template
    })
}
