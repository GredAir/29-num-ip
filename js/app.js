document.addEventListener('DOMContentLoaded', function() {
    var titleText = 'Привет, мой друг! Добро пожаловать на сайт группы отелей Selly Hotels!';
    var promoTitle = document.getElementById('promoTitle');
    var promoWrapper = document.getElementById('promoWrapper');
    var modal = document.getElementById('ageModal');
    var ageInput = document.getElementById('guestAge');
    var submitBtn = document.getElementById('submitAge');

    if (promoTitle) {
        promoTitle.innerText = titleText;
    }

    if (promoWrapper && modal && ageInput && submitBtn) {
        submitBtn.addEventListener('click', function() {
            var age = parseInt(ageInput.value, 10);

            if (!isNaN(age) && age > 0) {
                if (age < 16) {
                    promoWrapper.classList.add('aquapark');
                } else if (age >= 16 && age <= 35) {
                    promoWrapper.classList.add('club');
                }
                modal.style.display = 'none';
            } else {
                ageInput.style.borderColor = '#e74c3c';
            }
        });

        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });

        ageInput.addEventListener('input', function() {
            ageInput.style.borderColor = '#ccc';
        });
    }
});