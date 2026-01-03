const inputs = document.querySelectorAll('.input')
const button = document.querySelector('.login__button')

const handleFocus = ({ target }) => {
  const span = target.previousElementSibling
  span.classList.add('span-active')
}

const handleFocusOut = ({ target }) => {
  if (target.value === '') {
    const span = target.previousElementSibling
    span.classList.remove('span-active')
  }
}

inputs.forEach(input => {
  input.addEventListener('focus', handleFocus)
})
inputs.forEach(input => {
  input.addEventListener('focusout', handleFocusOut)
})

const handleChange = () => {
  const [username, password] = inputs

  if (username.value && password.value.length >= 8) {
    button.removeAttribute('disabled')
  } else {
    button.setAttribute('disabled','')
  }
}

inputs.forEach(input => input.addEventListener('input', handleChange))

// Wait for the DOM to load before adding the event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Select the login button using its class
  const loginButton = document.querySelector('.login__button');
  
  // Select the social media buttons by their classes
  const facebookButton = document.querySelector('.login__icons .icons__button:nth-child(1)');
  const googleButton = document.querySelector('.login__icons .icons__button:nth-child(2)');
  const appleButton = document.querySelector('.login__icons .icons__button:nth-child(3)');
  
  // Add a click event listener to the login button
  loginButton.addEventListener('click', () => {
    // Redirect to the login success page
    window.location.href = '../index.html';
  });

  // Enable the login button
  loginButton.disabled = true;

  // Add event listeners for the social media buttons
  facebookButton.addEventListener('click', () => {
    // Redirect to the Facebook login page (replace the URL as needed)
    window.location.href = '../index.html';
  });

  googleButton.addEventListener('click', () => {
    // Redirect to the Google login page (replace the URL as needed)
    window.location.href = '../index.html';
  });

  appleButton.addEventListener('click', () => {
    // Redirect to the Apple login page (replace the URL as needed)
    window.location.href = '../index.html';
  });
});
