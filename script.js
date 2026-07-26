const form = document.getElementById('contactForm');
const errorMsg = document.getElementById('errorMsg');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // Form ko turant submit hone se roko

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (name === "" || email === "" || message === "") {
    errorMsg.textContent = "Please fill all fields!";
    errorMsg.style.color = "red";
  } else {
    errorMsg.textContent = "Message sent successfully!";
    errorMsg.style.color = "green";
    form.reset(); // Form khali kar do
  }
});