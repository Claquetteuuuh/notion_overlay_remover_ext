let elementsSupprimes = 0;
let intervalId;
let intervalDelay = 500;
let currentUrl = window.location.href;

function supprimerOverlays() {
  const allElements = document.querySelectorAll('*');
  let suppressionsCeTour = 0;
  
  allElements.forEach(el => {
    const z = parseInt(window.getComputedStyle(el).zIndex);
    if (z >= 998 && z <= 1000) {
      el.remove();
      suppressionsCeTour++;
      elementsSupprimes++;
    }
  });
  
  if (suppressionsCeTour > 0) {
    console.log(`Supprimé ${suppressionsCeTour} élément(s). Total: ${elementsSupprimes}`);
  }
  
  if (elementsSupprimes >= 7 && intervalDelay === 500) {
    clearInterval(intervalId);
    intervalDelay = 60000;
    intervalId = setInterval(supprimerOverlays, intervalDelay);
    console.log('Passage en mode vérification lente (1 minute)');
  }
}

function demarrer() {
  if (intervalId) clearInterval(intervalId);
  elementsSupprimes = 0;
  intervalDelay = 500;
  intervalId = setInterval(supprimerOverlays, intervalDelay);
  console.log('Extension démarrée - vérification toutes les 500ms');
  supprimerOverlays();
}

// Détecte les changements d'URL (pour les SPA)
setInterval(() => {
  if (window.location.href !== currentUrl) {
    currentUrl = window.location.href;
    console.log('Changement de page détecté, redémarrage...');
    demarrer();
  }
}, 500);

// Démarre au chargement initial
demarrer();