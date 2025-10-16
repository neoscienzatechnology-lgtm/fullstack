// Funções para interatividade do Módulo 4 - React
document.addEventListener('DOMContentLoaded', () => {
    // Configurar botões de copiar código
    document.querySelectorAll('.code-playground').forEach(block => {
        const copyBtn = document.createElement('button');
        copyBtn.innerHTML = '<i data-lucide="copy" class="w-4 h-4"></i>';
        copyBtn.className = 'absolute top-4 right-4 bg-gray-700 hover:bg-gray-600 text-white p-2 rounded transition-colors';
        copyBtn.addEventListener('click', async () => {
            const code = block.textContent;
            try {
                await navigator.clipboard.writeText(code);
                const originalHTML = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i>';
                copyBtn.classList.add('bg-green-600', 'hover:bg-green-700');
                copyBtn.classList.remove('bg-gray-700', 'hover:bg-gray-600');
                lucide.createIcons();

                setTimeout(() => {
                    copyBtn.innerHTML = originalHTML;
                    copyBtn.classList.remove('bg-green-600', 'hover:bg-green-700');
                    copyBtn.classList.add('bg-gray-700', 'hover:bg-gray-600');
                    lucide.createIcons();
                }, 2000);
            } catch (err) {
                console.error('Erro ao copiar:', err);
            }
        });
        block.style.position = 'relative';
        block.appendChild(copyBtn);
    });

    // Animações de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.interactive-card').forEach(card => {
        observer.observe(card);
    });

    // Progress bar animation - Agora dinâmica baseada no scroll
    const progressBar = document.querySelector('.progress-bar');
    const progressText = document.querySelector('.progress-text');

    if (progressBar && progressText) {
        function updateProgress() {
            const sections = document.querySelectorAll('.interactive-card');
            const scrollTop = window.pageYOffset;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;

            // Calcular progresso baseado no scroll
            const scrollProgress = Math.min(scrollTop / documentHeight, 1);
            const progressPercent = Math.round(scrollProgress * 100);

            // Atualizar barra visual
            progressBar.style.width = progressPercent + '%';

            // Atualizar texto baseado no progresso (8 seções)
            let sectionNumber = 1;
            const sectionThresholds = [12.5, 25, 37.5, 50, 62.5, 75, 87.5];

            for (let i = 0; i < sectionThresholds.length; i++) {
                if (progressPercent >= sectionThresholds[i]) {
                    sectionNumber = i + 2;
                } else {
                    break;
                }
            }

            progressText.textContent = `Seção ${sectionNumber} de 8`;
        }

        // Atualizar progresso no scroll
        window.addEventListener('scroll', updateProgress);

        // Atualizar progresso nas interações
        document.addEventListener('click', () => {
            setTimeout(updateProgress, 100);
        });

        // Inicializar
        updateProgress();
    }

    // Smooth scrolling para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
