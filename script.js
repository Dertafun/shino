    <script>
        // Плавная прокрутка к форме записи
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Обработка формы записи
        document.querySelector('.booking-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Здесь должна быть отправка данных на сервер
            // Для примера просто покажем сообщение
            const formElements = this.elements;
            let formData = {
                name: formElements.name.value,
                phone: formElements.phone.value,
                car: formElements.car.value,
                service: formElements.service.value
            };
            
            alert(`Спасибо, ${formData.name}! Ваша заявка принята.\nМы свяжемся с вами в ближайшее время.`);
            this.reset();
        });
    </script>