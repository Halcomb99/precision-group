document.querySelectorAll('.yr').forEach(el => { el.textContent = new Date().getFullYear(); });

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const form = document.getElementById('applyForm');
if (form) {
  const ENDPOINT = 'https://claude99.app.n8n.cloud/webhook/precision-apply';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const ok = d.name && d.phone && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '') && d.market && d.experience;
    const err = document.getElementById('err');
    err.textContent = 'Please fill in your name, phone, a valid email, your market, and the door-to-door question.';
    err.style.display = ok ? 'none' : 'block';
    if (!ok) return;
    const btn = document.getElementById('submitBtn');
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(d) });
      form.style.display = 'none';
      document.getElementById('thanks').style.display = 'block';
    } catch (x) {
      btn.disabled = false; btn.textContent = 'Submit application →';
      err.textContent = 'Something went wrong sending that. Please try again in a minute.';
      err.style.display = 'block';
    }
  });
}
