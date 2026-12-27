// On touch screens, play the photo zoom when a photo scrolls into view and when it is tapped.
if (matchMedia('(hover: none)').matches) {
  const photos = document.querySelectorAll('.photo');
  const play = photo => photo.classList.add('play');

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) play(entry.target);
  }, { threshold: 0.7 });

  for (const photo of photos) {
    observer.observe(photo);
    photo.addEventListener('click', () => play(photo));
    photo.addEventListener('animationend', () => photo.classList.remove('play'));
  }
}
