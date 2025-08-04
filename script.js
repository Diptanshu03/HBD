const input = document.getElementById('codeInput');
const surprise = document.getElementById('surprise');

input.addEventListener('input', () => {
  const value = input.value.trim().toUpperCase();

  if (value === "HBD") {
    surprise.classList.remove('d-none');
    triggerConfetti();
  }
});

function triggerConfetti() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
}
