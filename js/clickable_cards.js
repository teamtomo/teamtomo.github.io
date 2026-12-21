let cardsInitialized = false;

function initializeCards() {
  const cards = document.querySelectorAll('.card');
  
  if (cards.length === 0) {
    cardsInitialized = false;
    return;
  }
  
  if (cardsInitialized) return; // Already initialized
  
  cards.forEach((card, index) => {
    card.addEventListener('click', function() {
      let url;

      const cardContent = this.textContent;
      if (cardContent.includes('Input/Output')) {
        url = '/docs/io/';
      } else if (cardContent.includes('Primitives')) {
        url = '/docs/primitives/';
      } else if (cardContent.includes('Algorithms')) {
        url = '/docs/algorithms/';
      }

      window.location.href = url;
    });
  });
  
  cardsInitialized = true;
}

// Check every 500ms for cards
setInterval(initializeCards, 500);

// Also run on common events
document.addEventListener('DOMContentLoaded', initializeCards);
window.addEventListener('load', initializeCards);
window.addEventListener('popstate', initializeCards); // Browser back/forward
