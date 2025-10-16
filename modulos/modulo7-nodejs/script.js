// Funções para interatividade do Módulo 7 - Node.js & Express
document.addEventListener('DOMContentLoaded', () => {
    // Configurar botões de copiar código
    document.querySelectorAll('.code-demo').forEach(block => {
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

// Node.js Server Simulator
function runNodeServer() {
    const outputDiv = document.getElementById('nodeServerLog');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Iniciando servidor Node.js...\n';
        console.log('Servidor HTTP criado com sucesso');
        console.log('Configurando handler de requisições...');

        setTimeout(() => {
            console.log('Servidor escutando na porta 3000');
            console.log('Status: ✅ Servidor rodando');
            console.log('URL: http://localhost:3000');
            console.log('');
            console.log('Teste o servidor:');
            console.log('curl http://localhost:3000');
        }, 1000);

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// API REST Simulator
function testEndpoint(method, endpoint) {
    const outputDiv = document.getElementById('apiResponse');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML += `\n&gt; ${method} ${endpoint}\n`;

        switch(endpoint) {
            case '/api/users':
                if (method === 'GET') {
                    console.log('Status: 200 OK');
                    console.log('Response:');
                    console.log(JSON.stringify([
                        { id: 1, name: 'João Silva', email: 'joao@email.com' },
                        { id: 2, name: 'Maria Santos', email: 'maria@email.com' }
                    ], null, 2));
                } else if (method === 'POST') {
                    console.log('Status: 201 Created');
                    console.log('Response:');
                    console.log(JSON.stringify({
                        id: 3,
                        name: 'Novo Usuário',
                        email: 'novo@email.com',
                        createdAt: new Date().toISOString()
                    }, null, 2));
                }
                break;

            default:
                console.log('Status: 404 Not Found');
                console.log('Response: {"error": "Endpoint não encontrado"}');
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

function testUserById() {
    const userId = document.getElementById('userIdInput').value;
    const outputDiv = document.getElementById('apiResponse');

    if (!userId) {
        outputDiv.innerHTML += '\n&gt; Digite um ID de usuário\n';
        return;
    }

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML += `\n&gt; GET /api/users/${userId}\n`;
        console.log('Status: 200 OK');
        console.log('Response:');
        console.log(JSON.stringify({
            id: parseInt(userId),
            name: `Usuário ${userId}`,
            email: `usuario${userId}@email.com`,
            createdAt: new Date().toISOString()
        }, null, 2));

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Middlewares Simulator
function testMiddlewares() {
    const corsEnabled = document.getElementById('corsEnabled').checked;
    const loggerEnabled = document.getElementById('loggerEnabled').checked;
    const authEnabled = document.getElementById('authEnabled').checked;
    const outputDiv = document.getElementById('middlewareLog');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Simulando requisição HTTP...\n\n';
        console.log('📨 Requisição recebida: GET /api/test');
        console.log('🔍 Processando middlewares...');

        if (loggerEnabled) {
            console.log('📝 Logger: [2024-01-15 10:30:00] GET /api/test');
        }

        if (corsEnabled) {
            console.log('🌐 CORS: Headers adicionados');
            console.log('   - Access-Control-Allow-Origin: *');
            console.log('   - Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
        }

        if (authEnabled) {
            console.log('🔐 Auth: Verificando token JWT...');
            console.log('✅ Token válido - usuário autorizado');
        }

        console.log('🎯 Handler principal executado');
        console.log('📤 Resposta enviada: 200 OK');
        console.log(JSON.stringify({ message: 'Sucesso!', timestamp: new Date().toISOString() }, null, 2));

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Database Operations Simulator
function executeDBOperation() {
    const dbType = document.getElementById('dbType').value;
    const operation = document.getElementById('dbOperation').value;
    const name = document.getElementById('nameInput').value;
    const email = document.getElementById('emailInput').value;
    const outputDiv = document.getElementById('dbResult');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML += `\n&gt; ${dbType.toUpperCase()} - ${operation.toUpperCase()}\n`;

        switch(operation) {
            case 'create':
                if (!name || !email) {
                    console.log('❌ Erro: Nome e email são obrigatórios');
                    return;
                }
                console.log(`✅ ${dbType === 'postgres' ? 'Registro inserido' : 'Documento criado'}`);
                console.log(`📝 Dados: ${name} (${email})`);
                console.log(`🆔 ID: ${Date.now()}`);
                break;

            case 'read':
                console.log('📖 Consulta executada com sucesso');
                if (dbType === 'postgres') {
                    console.log('| id | nome | email |');
                    console.log('|----|------|--------|');
                    console.log('| 1  | João | joao@email.com |');
                    console.log('| 2  | Maria| maria@email.com|');
                } else {
                    console.log('Documentos encontrados:');
                    console.log('[{ "_id": "...", "nome": "João", "email": "joao@email.com" }]');
                }
                break;

            case 'update':
                console.log(`✅ ${dbType === 'postgres' ? 'Registro atualizado' : 'Documento atualizado'}`);
                console.log('📊 Linhas afetadas: 1');
                break;

            case 'delete':
                console.log(`✅ ${dbType === 'postgres' ? 'Registro removido' : 'Documento removido'}`);
                console.log('📊 Linhas afetadas: 1');
                break;
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}
