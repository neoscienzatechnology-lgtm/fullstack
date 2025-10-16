document.addEventListener('DOMContentLoaded', () => {
    const routes = {
        '#modulo1': 'modulos/modulo1-fundamentos/index.html',
        '#modulo2': 'modulos/modulo2-logica-js/index.html',
        '#modulo3': 'modulos/modulo3-js-avancado/index.html',
        '#modulo4': 'modulos/modulo4-react/index.html',
        '#modulo6': 'modulos/modulo6-banco-dados/index.html',
        '#modulo7': 'modulos/modulo7-nodejs/index.html',
        '#modulo8': 'modulos/modulo8-apis/index.html',
        '#modulo9': 'modulos/modulo9-autenticacao/index.html',
        '#modulo10': 'modulos/modulo10-deploy/index.html'
    };

    // Sistema de progresso aprimorado
    const progressData = {
        modulo1: { completed: 5, total: 5, percentage: 100 },
        modulo2: { completed: 12, total: 12, percentage: 100 },
        modulo3: { completed: 6, total: 6, percentage: 100 },
        modulo4: { completed: 8, total: 8, percentage: 100 },
        modulo6: { completed: 8, total: 8, percentage: 100 },
        modulo7: { completed: 8, total: 8, percentage: 100 },
        modulo8: { completed: 8, total: 8, percentage: 100 },
        modulo9: { completed: 8, total: 8, percentage: 100 },
        modulo10: { completed: 10, total: 10, percentage: 100 }
    };

    // Calcular progresso total
    function calculateTotalProgress() {
        const totalCompleted = Object.values(progressData).reduce((sum, mod) => sum + mod.completed, 0);
        const totalSections = Object.values(progressData).reduce((sum, mod) => sum + mod.total, 0);
        return Math.round((totalCompleted / totalSections) * 100);
    }

    function loadModulo() {
        const hash = window.location.hash || '#modulo1';
        const container = document.getElementById('modulo-container');

        // Adicionar classe de loading
        container.classList.add('loading');

        // Simular loading
        setTimeout(() => {
            container.src = routes[hash];

            container.onload = () => {
                // Remover loading após carregar
                container.classList.remove('loading');

                // Ajustar altura dinamicamente
                try {
                    const body = container.contentDocument.body;
                    const html = container.contentDocument.documentElement;
                    const height = Math.max(
                        body.scrollHeight,
                        body.offsetHeight,
                        html.clientHeight,
                        html.scrollHeight,
                        html.offsetHeight
                    );
                    container.style.height = height + 'px';
                } catch (e) {
                    console.log('Erro ao ajustar altura:', e);
                }

                // Atualizar progresso baseado no módulo
                updateProgress(hash);
                updateBreadcrumb(hash);

                // Animação de entrada suave
                container.style.opacity = '0';
                setTimeout(() => {
                    container.style.transition = 'opacity 0.5s ease';
                    container.style.opacity = '1';
                }, 100);
            };
        }, 300); // Pequeno delay para mostrar loading
    }

    function updateProgress(hash) {
        const progressBar = document.querySelector('.progress-bar');
        const progressText = document.querySelector('.progress-text');

        if (progressBar && progressText) {
            const totalProgress = calculateTotalProgress();
            progressBar.style.width = totalProgress + '%';
            progressText.textContent = totalProgress + '%';

            // Adicionar animação de pulso quando completar 100%
            if (totalProgress === 100) {
                progressBar.classList.add('completed');
            }
        }

        // Atualizar sidebar com progresso
        updateSidebarProgress();
    }

    function updateSidebarProgress() {
        Object.keys(progressData).forEach(modulo => {
            const card = document.querySelector(`a[href="#${modulo}"]`);
            if (card) {
                const progress = progressData[modulo];
                const progressElement = card.querySelector('.module-progress') || createProgressElement(card);

                progressElement.style.width = progress.percentage + '%';

                // Atualizar indicador de status
                const statusIndicator = card.querySelector('.status-indicator');
                if (statusIndicator) {
                    if (progress.percentage === 100) {
                        statusIndicator.className = 'w-2 h-2 bg-green-400 rounded-full';
                    } else if (progress.percentage > 0) {
                        statusIndicator.className = 'w-2 h-2 bg-yellow-400 rounded-full';
                    } else {
                        statusIndicator.className = 'w-2 h-2 bg-gray-500 rounded-full';
                    }
                }
            }
        });
    }

    function createProgressElement(card) {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'w-full bg-gray-700 rounded-full h-1 mt-2 overflow-hidden';

        const progressBar = document.createElement('div');
        progressBar.className = 'module-progress bg-gradient-to-r from-blue-500 to-purple-500 h-full transition-all duration-500';
        progressContainer.appendChild(progressBar);

        card.appendChild(progressContainer);
        return progressBar;
    }

    function updateBreadcrumb(hash) {
        const breadcrumb = document.getElementById('current-module');
        const moduleNames = {
            '#modulo1': 'Fundamentos Web',
            '#modulo2': 'Lógica JavaScript',
            '#modulo3': 'JavaScript Avançado',
            '#modulo4': 'React - Front-End',
            '#modulo6': 'Banco de Dados',
            '#modulo7': 'Node.js & Express',
            '#modulo8': 'APIs RESTful',
            '#modulo9': 'Autenticação',
            '#modulo10': 'Deploy & DevOps'
        };

        if (breadcrumb) {
            breadcrumb.textContent = moduleNames[hash] || 'Fundamentos Web';
            breadcrumb.classList.add('fade-in');
            setTimeout(() => breadcrumb.classList.remove('fade-in'), 300);
        }
    }

    // Event listeners
    window.addEventListener('hashchange', loadModulo);

    // Atualizar progresso quando conteúdo do iframe interagir
    window.addEventListener('message', (event) => {
        if (event.data.type === 'progress-update') {
            const { modulo, section, completed } = event.data;
            if (progressData[modulo]) {
                progressData[modulo].completed = Math.min(completed, progressData[modulo].total);
                progressData[modulo].percentage = Math.round((progressData[modulo].completed / progressData[modulo].total) * 100);
                updateProgress(window.location.hash);
            }
        }
    });

    // Inicializar
    loadModulo();

    // Adicionar estilos dinâmicos para loading
    const style = document.createElement('style');
    style.textContent = `
        .loading {
            position: relative;
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: loading 1.5s infinite;
        }

        @keyframes loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }

        .progress-bar.completed {
            animation: pulse 2s infinite;
        }

        .fade-in {
            animation: fadeInText 0.3s ease;
        }

        @keyframes fadeInText {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .module-progress {
            transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
    `;
    document.head.appendChild(style);
});
