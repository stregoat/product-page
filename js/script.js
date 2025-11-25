document.getElementById('favorite').addEventListener('click', function () {
    this.classList.toggle('active');
});

document.querySelector('.addtocart').addEventListener('click', function () {
    this.classList.toggle('active');
});

document.querySelectorAll('.size').forEach(size => {
    size.addEventListener('click', function () {
        document.querySelectorAll('.size').forEach(item => {
            item.classList.remove('active');
        });
        this.classList.add('active');
    });
});


document.addEventListener('DOMContentLoaded', function () {
    const navItems = document.querySelectorAll('.nav-item');
    const images = document.querySelectorAll('#slider .image img');
    const shadow = document.querySelector('.shadow');
    let currentIndex = 0;
    let autoSlideInterval;

    function updateSlider(newIndex) {
        if (newIndex === currentIndex) return;

        const currentImage = images[currentIndex];
        const nextImage = images[newIndex];

        images.forEach(img => {
            img.classList.add('no-animation');
        });

        shadow.classList.add('animate');

        setTimeout(() => {
            currentIndex = newIndex;

            currentImage.classList.remove('active');
            nextImage.classList.remove('next');
            nextImage.classList.add('active');
            
            setTimeout(() => {
                shadow.classList.remove('animate');
            }, 550);
            
            navItems.forEach(item => item.classList.remove('active'));
            navItems[newIndex].classList.add('active');
            
            setTimeout(() => {
                images.forEach(img => {
                    img.classList.remove('no-animation');
                });
                shadow.classList.remove('animate');
            }, 1000);

        }, 100);
    }

    function autoSlide() {
        const nextIndex = (currentIndex + 1) % images.length;
        updateSlider(nextIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(autoSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    navItems.forEach((item, index) => {
        item.addEventListener('click', function () {
            stopAutoSlide(); 
            updateSlider(index);
            startAutoSlide(); 
        });
    });

    startAutoSlide();
});


document.addEventListener('DOMContentLoaded', function() {
    const switchItems = document.querySelectorAll('.switch-item');
    const aboutElement = document.querySelector('.about');
    
    const contents = {
        description: `Yohji Yamamoto included black and white Kaiwa sneakers in his spring-summer collection.
        In addition to the monochrome color scheme of the shoe, a sculpted rubber sole and
        shaped inserts on the heel and sides add a graphic touch. To create a model with an
        elongated tongue, soft matte leather and durable textiles were used.`,
        
        details: `ART: <span> IG4055 </span><br><br>
        Color:<span> Black/White</span> <br><br>
        Material:<span> Leather</span><br><br>
        Technology:<span> EVA</span> <br><br>
        Category: <span>Man</span>`
    };

    aboutElement.style.transition = 'opacity 0.3s ease';

    switchItems.forEach(item => {
        item.addEventListener('click', function() {
            if (this.classList.contains('active')) return;
            
            aboutElement.style.opacity = '0';
            
            setTimeout(() => {
                switchItems.forEach(switchItem => {
                    switchItem.classList.remove('active');
                });
                
                this.classList.add('active');
                
                if (this.textContent.trim() === 'DESCRIPTION') {
                    aboutElement.innerHTML = contents.description;
                } else {
                    aboutElement.innerHTML = contents.details;
                }
                
                aboutElement.style.opacity = '1';
            }, 300);
        });
    });
});