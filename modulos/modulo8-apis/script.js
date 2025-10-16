// Funções para interatividade do Módulo 8 - APIs RESTful
document.addEventListener('DOMContentLoaded', () => {
    // Configurar botões de copiar código
    document.querySelectorAll('.code-demo, .deploy-step').forEach(block => {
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
                    copyBtn.classList.remove('bg-gray-700', 'hover:bg-black/70');
                    lucide.createIcons();

                    setTimeout(() => {
                        copyBtn.innerHTML = originalHTML;
                        copyBtn.classList.remove('bg-green-600', 'hover:bg-green-700');
                        copyBtn.classList.add('bg-gray-700', 'hover:bg-black/70');
                        lucide.createIcons();
                    }, 2000);
                } catch (err) {
                    console.error('Erro ao copiar:', err);
                }
            });
        }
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

// Testador de Status Codes
function testStatusCode() {
    const statusCode = document.getElementById('statusCode').value;
    const outputDiv = document.getElementById('statusResponse');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Testando código de status ${statusCode}...\n\n`;

        const statusResponses = {
            '200': {
                status: '200 OK',
                description: 'Requisição bem-sucedida',
                example: '{"message": "Dados retornados com sucesso", "data": [...]}'
            },
            '201': {
                status: '201 Created',
                description: 'Recurso criado com sucesso',
                example: '{"id": 123, "message": "Usuário criado", "created": true}'
            },
            '204': {
                status: '204 No Content',
                description: 'Operação bem-sucedida, sem conteúdo na resposta',
                example: ''
            },
            '400': {
                status: '400 Bad Request',
                description: 'Requisição inválida',
                example: '{"error": "Dados de entrada inválidos", "details": ["email obrigatório", "senha deve ter 8+ caracteres"]}'
            },
            '401': {
                status: '401 Unauthorized',
                description: 'Não autorizado - token inválido ou ausente',
                example: '{"error": "Token de autenticação necessário"}'
            },
            '404': {
                status: '404 Not Found',
                description: 'Recurso não encontrado',
                example: '{"error": "Usuário com ID 999 não encontrado"}'
            },
            '500': {
                status: '500 Internal Server Error',
                description: 'Erro interno do servidor',
                example: '{"error": "Erro interno do servidor", "traceId": "abc-123-def"}'
            }
        };

        const response = statusResponses[statusCode];
        if (response) {
            console.log(`Status: ${response.status}`);
            console.log(`Descrição: ${response.description}`);
            if (response.example) {
                console.log('Corpo da resposta:');
                console.log(response.example);
            } else {
                console.log('Corpo da resposta: (vazio)');
            }
        } else {
            console.log('Código de status não reconhecido');
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Gerador de Documentação OpenAPI
function generateDocs() {
    const endpointPath = document.getElementById('endpointPath').value;
    const endpointMethod = document.getElementById('endpointMethod').value;
    const endpointDesc = document.getElementById('endpointDesc').value;
    const outputDiv = document.getElementById('apiDocs');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '';

        console.log('openapi: 3.0.0');
        console.log('info:');
        console.log('  title: Minha API REST');
        console.log('  version: 1.0.0');
        console.log('  description: API gerada dinamicamente');
        console.log('');
        console.log('paths:');
        console.log(`  ${endpointPath}:`);
        console.log(`    ${endpointMethod.toLowerCase()}:`);
        console.log('      summary: ' + endpointDesc);
        console.log('      responses:');
        console.log('        \'200\':');
        console.log('          description: Sucesso');
        console.log('          content:');
        console.log('            application/json:');
        console.log('              schema:');
        console.log('                type: object');
        console.log('                properties:');
        console.log('                  message:');
        console.log('                    type: string');
        console.log('                  data:');
        console.log('                    type: object');

        console.log('');
        console.log('components:');
        console.log('  schemas:');
        console.log('    Error:');
        console.log('      type: object');
        console.log('      properties:');
        console.log('        error:');
        console.log('          type: string');
        console.log('        message:');
        console.log('          type: string');

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}
