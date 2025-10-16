const formElement = document.getElementById('farmerForm');
const successElement = document.getElementById('successMessage');

function setFieldError(fieldName, message) {
  const errorNode = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorNode) errorNode.textContent = message || '';
}

function clearAllErrors() {
  document.querySelectorAll('.error').forEach(n => { n.textContent = ''; });
}

function validateForm() {
  clearAllErrors();
  let isValid = true;

  const name = formElement.name.value.trim();
  if (!name) {
    setFieldError('name', 'Name is required.');
    isValid = false;
  }

  const phone = formElement.phone.value.trim();
  const phonePattern = /^[0-9]{10}$/;
  if (!phone) {
    setFieldError('phone', 'Phone number is required.');
    isValid = false;
  } else if (!phonePattern.test(phone)) {
    setFieldError('phone', 'Enter a valid 10-digit number.');
    isValid = false;
  }

  const gender = formElement.querySelector('input[name="gender"]:checked');
  if (!gender) {
    setFieldError('gender', 'Please select a gender.');
    isValid = false;
  }

  const practice = formElement.querySelector('input[name="farmingPractice"]:checked');
  if (!practice) {
    setFieldError('farmingPractice', 'Please select a farming practice.');
    isValid = false;
  }

  const farmerType = formElement.farmerType.value;
  if (!farmerType) {
    setFieldError('farmerType', 'Please select a farmer type.');
    isValid = false;
  }

  return isValid;
}

function formDataToJson(form) {
  const data = new FormData(form);
  return Object.fromEntries(data.entries());
}

formElement.addEventListener('submit', async (event) => {
  event.preventDefault();

  successElement.classList.add('hidden');

  if (!validateForm()) {
    return;
  }

  const submitButton = formElement.querySelector('button[type="submit"]');
  submitButton.disabled = true;

  try {
    const payload = formDataToJson(formElement);
    console.log('Submitting registration', payload);
    await new Promise(resolve => setTimeout(resolve, 600));
    formElement.reset();
    successElement.classList.remove('hidden');
  } catch (error) {
    alert('Something went wrong. Please try again.');
  } finally {
    submitButton.disabled = false;
  }
});


