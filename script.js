
(function(){
  var form = document.getElementById('contact-form');
  var success = document.getElementById('form-success');

  function setError(fieldId, show){
    var el = document.getElementById(fieldId);
    if(show){ el.classList.add('invalid'); } else { el.classList.remove('invalid'); }
  }

  function isValidEmail(value){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var budget = document.getElementById('budget').value;
    var message = document.getElementById('message').value.trim();

    var valid = true;

    if(name.length < 2){ setError('field-name', true); valid = false; } else { setError('field-name', false); }
    if(!isValidEmail(email)){ setError('field-email', true); valid = false; } else { setError('field-email', false); }
    if(!budget){ setError('field-budget', true); valid = false; } else { setError('field-budget', false); }
    if(message.length < 5){ setError('field-message', true); valid = false; } else { setError('field-message', false); }

    if(!valid){
      success.classList.remove('show');
      var firstInvalid = form.querySelector('.invalid input, .invalid select, .invalid textarea');
      if(firstInvalid){ firstInvalid.focus(); }
      return;
    }

    // No backend in this build — this is where a real submit (fetch/Formspree/etc.) would go.
    success.classList.add('show');
    form.reset();
  });
})();
