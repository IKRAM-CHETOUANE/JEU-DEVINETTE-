let nombre = Math.floor(Math.random() * 100) + 1;
        function verifier() {
            let choix=parseInt(document.getElementById("inp").value);
            let msg = "";
            let d=document.getElementById("msg");
            if (!choix|| choix < 1 || choix > 100) {
                msg = "Entrez un nombre valide entre 1 et 100.";
            } else if (choix < nombre) {
                msg = "nombre Trop petit !";
            } else if (choix > nombre) {
                msg = "nombre Trop grand !";
            } else {
                msg = `Bravo ! Le nombre était ${nombre} ! `;
            }
            d.innerHTML = msg;
        }
        console.log(nombre); 