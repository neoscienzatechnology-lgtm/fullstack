// Funções para interatividade do Módulo 1 - Design Moderno e Expandido
document.addEventListener('DOMContentLoaded', () => {
    // Configurar botões de copiar código
    document.querySelectorAll('.code-block, .code-demo').forEach(block => {
        const copyBtn = block.querySelector('.copy-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                const code = block.querySelector('code')?.textContent ||
                           block.querySelector('pre')?.textContent ||
                           block.textContent.replace('Copiar', '').trim();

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
        }
    });

    // Configurar quizzes com design melhorado
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function() {
            const questionContainer = this.parentNode;
            const isCorrect = this.getAttribute('data-correct') === 'true';

            // Reset all options
            questionContainer.querySelectorAll('.quiz-option').forEach(opt => {
                opt.classList.remove('bg-green-100', 'border-green-500', 'bg-red-100', 'border-red-500');
                opt.classList.add('bg-white', 'border-gray-200', 'hover:bg-gray-50');
            });

            // Highlight selected option
            if (isCorrect) {
                this.classList.remove('bg-white', 'border-gray-200', 'hover:bg-gray-50');
                this.classList.add('bg-green-100', 'border-green-500');
            } else {
                this.classList.remove('bg-white', 'border-gray-200', 'hover:bg-gray-50');
                this.classList.add('bg-red-100', 'border-red-500');
            }

            // Show feedback
            let feedback = questionContainer.querySelector('.quiz-feedback');
            if (!feedback) {
                feedback = document.createElement('div');
                feedback.classList.add('quiz-feedback');
                questionContainer.appendChild(feedback);
            }

            feedback.className = `quiz-feedback mt-4 p-4 rounded-lg border-l-4 ${
                isCorrect
                    ? 'bg-green-50 border-green-500 text-green-800'
                    : 'bg-red-50 border-red-500 text-red-800'
            }`;

            feedback.innerHTML = isCorrect
                ? '<i data-lucide="check-circle" class="w-5 h-5 inline mr-2"></i><strong>Correto!</strong> Você acertou! 🎉'
                : '<i data-lucide="x-circle" class="w-5 h-5 inline mr-2"></i><strong>Incorreto.</strong> Tente novamente! 💪';

            lucide.createIcons();
        });
    });

    // Formulário interativo
    const formExemplo = document.getElementById('formExemplo');
    const formFeedback = document.getElementById('formFeedback');

    if (formExemplo) {
        formExemplo.addEventListener('submit', function(e) {
            e.preventDefault();

            const nome = document.getElementById('exNome').value.trim();
            const email = document.getElementById('exEmail').value.trim();

            // Validação básica
            if (!nome || !email) {
                showFormFeedback('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }

            if (!email.includes('@')) {
                showFormFeedback('Por favor, insira um e-mail válido.', 'error');
                return;
            }

            // Sucesso
            showFormFeedback(`Olá ${nome}! Seu formulário foi enviado com sucesso para ${email}.`, 'success');

            // Limpar formulário
            this.reset();
        });
    }

    function showFormFeedback(message, type) {
        formFeedback.className = `mt-4 p-4 rounded-lg border-l-4 ${
            type === 'success'
                ? 'bg-green-50 border-green-500 text-green-800'
                : 'bg-red-50 border-red-500 text-red-800'
        }`;

        formFeedback.innerHTML = `<i data-lucide="${
            type === 'success' ? 'check-circle' : 'alert-circle'
        }" class="w-5 h-5 inline mr-2"></i>${message}`;

        formFeedback.classList.remove('hidden');
        lucide.createIcons();

        // Auto-hide after 5 seconds
        setTimeout(() => {
            formFeedback.classList.add('hidden');
        }, 5000);
    }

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

    // Observar seções para animações
    document.querySelectorAll('.interactive-card').forEach(card => {
        observer.observe(card);
    });

    // Adicionar data-correct aos elementos do quiz
    const quizOptions = document.querySelectorAll('.quiz-question .quiz-option');
    if (quizOptions.length >= 4) {
        quizOptions[0].setAttribute('data-correct', 'false'); // header
        quizOptions[1].setAttribute('data-correct', 'false'); // section
        quizOptions[2].setAttribute('data-correct', 'true');  // div
        quizOptions[3].setAttribute('data-correct', 'false'); // footer
    }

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

            // Atualizar texto baseado no progresso
            let sectionNumber = 1;
            if (progressPercent < 20) sectionNumber = 1;
            else if (progressPercent < 40) sectionNumber = 2;
            else if (progressPercent < 60) sectionNumber = 3;
            else if (progressPercent < 80) sectionNumber = 4;
            else sectionNumber = 5;

            progressText.textContent = `Seção ${sectionNumber} de 5`;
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

// CSS Variables Playground
function applyCSSVariables() {
    const cssCode = document.getElementById('cssVariablesCode').value;
    const demoElement = document.querySelector('#cssDemo .demo-element');

    if (!demoElement) return;

    // Criar um estilo dinâmico
    let styleElement = document.getElementById('dynamic-css');
    if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = 'dynamic-css';
        document.head.appendChild(styleElement);
    }

    // Aplicar o CSS
    styleElement.textContent = cssCode;

    // Mostrar feedback
    const feedback = document.createElement('div');
    feedback.className = 'mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-800 text-sm';
    feedback.innerHTML = '<i data-lucide="check" class="w-4 h-4 inline mr-2"></i>CSS aplicado com sucesso!';

    const existingFeedback = document.querySelector('#cssDemo .feedback');
    if (existingFeedback) existingFeedback.remove();

    feedback.classList.add('feedback');
    document.getElementById('cssDemo').appendChild(feedback);
    lucide.createIcons();

    setTimeout(() => feedback.remove(), 3000);
}

// Animation Creator
function previewAnimation() {
    const animationType = document.getElementById('animationType').value;
    const duration = document.getElementById('animationDuration').value;
    const color = document.getElementById('animationColor').value;
    const element = document.getElementById('animationElement');

    if (!element) return;

    // Atualizar cor
    element.style.backgroundColor = color;

    // Remover animações anteriores
    element.className = 'w-20 h-20 rounded-lg shadow-lg flex items-center justify-center text-white font-bold';

    // Adicionar nova animação
    const animations = {
        bounce: `
            @keyframes bounce {
                0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0); }
                40%, 43% { transform: translate3d(0, -30px, 0); }
                70% { transform: translate3d(0, -15px, 0); }
                90% { transform: translate3d(0, -4px, 0); }
            }
        `,
        pulse: `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
        `,
        shake: `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
                20%, 40%, 60%, 80% { transform: translateX(10px); }
            }
        `,
        rotate: `
            @keyframes rotate {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
        `,
        scale: `
            @keyframes scale {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.3); }
            }
        `
    };

    // Adicionar keyframes dinâmicos
    let styleElement = document.getElementById('animation-keyframes');
    if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = 'animation-keyframes';
        document.head.appendChild(styleElement);
    }
    styleElement.textContent = animations[animationType];

    // Aplicar animação
    element.style.animation = `${animationType} ${duration}s infinite`;

    // Atualizar display de duração
    document.getElementById('durationValue').textContent = duration + 's';
}

// Atualizar slider de duração
document.addEventListener('DOMContentLoaded', () => {
    const durationSlider = document.getElementById('animationDuration');
    const durationValue = document.getElementById('durationValue');

    if (durationSlider && durationValue) {
        durationSlider.addEventListener('input', function() {
            durationValue.textContent = this.value + 's';
        });
    }
});

// Grid Builder
function updateGrid() {
    const cols = document.getElementById('gridCols').value;
    const gap = document.getElementById('gridGap').value;
    const justify = document.getElementById('gridJustify').value;
    const preview = document.getElementById('gridPreview');

    if (!preview) return;

    // Atualizar grid
    const gridDiv = preview.querySelector('.grid') || preview.querySelector('div');
    if (gridDiv) {
        gridDiv.className = `grid grid-cols-${cols} gap-${Math.round(gap * 4)} place-items-${justify} h-full`;
    }

    // Atualizar valor do gap
    document.getElementById('gapValue').textContent = gap + 'rem';

    // Adicionar feedback
    const feedback = document.createElement('div');
    feedback.className = 'mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-800 text-sm';
    feedback.innerHTML = '<i data-lucide="grid" class="w-4 h-4 inline mr-2"></i>Grid atualizado!';

    const existingFeedback = preview.parentNode.querySelector('.feedback');
    if (existingFeedback) existingFeedback.remove();

    feedback.classList.add('feedback');
    preview.parentNode.appendChild(feedback);
    lucide.createIcons();

    setTimeout(() => feedback.remove(), 2000);
}

// Responsive Tester
function setViewport(size) {
    const preview = document.getElementById('responsivePreview');
    const widthDisplay = document.getElementById('currentWidth');

    if (!preview || !widthDisplay) return;

    const sizes = {
        mobile: '375px',
        tablet: '768px',
        desktop: '1024px',
        full: '100%'
    };

    const width = sizes[size] || '100%';
    preview.style.maxWidth = width;
    widthDisplay.textContent = width;

    // Adicionar feedback visual
    preview.style.transition = 'max-width 0.3s ease';
    preview.classList.add('ring-2', 'ring-blue-300');

    setTimeout(() => {
        preview.classList.remove('ring-2', 'ring-blue-300');
    }, 300);
}

// Inicializar Grid Builder quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    // Configurar valores iniciais do grid
    const gapSlider = document.getElementById('gridGap');
    const gapValue = document.getElementById('gapValue');

    if (gapSlider && gapValue) {
        gapSlider.addEventListener('input', function() {
            gapValue.textContent = this.value + 'rem';
        });
    }
});
