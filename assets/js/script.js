document.getElementById('contactForm').addEventListener('submit', function(event){
    event.preventDefault();
    document.getElementById('thankYouMessage').style.display = 'block';
    document.getElementById('contactForm').requestFullscreen();
});