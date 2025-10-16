// Funções para interatividade do Módulo 3 - JavaScript Avançado
document.addEventListener('DOMContentLoaded', () => {
    // Configurar botões de copiar código
    document.querySelectorAll('.code-demo').forEach(block => {
        const copyBtn = block.querySelector('.copy-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                const code = block.querySelector('code').textContent;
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

            // Atualizar texto baseado no progresso (6 seções)
            let sectionNumber = 1;
            const sectionThresholds = [16.7, 33.3, 50, 66.7, 83.3];

            for (let i = 0; i < sectionThresholds.length; i++) {
                if (progressPercent >= sectionThresholds[i]) {
                    sectionNumber = i + 2;
                } else {
                    break;
                }
            }

            progressText.textContent = `Seção ${sectionNumber} de 6`;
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

// ES6+ Playground
function runES6Code() {
    const code = document.getElementById('es6Code').value;
    const outputDiv = document.getElementById('es6Console');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Executando ES6+...\n';
        eval(code);
        if (outputDiv.innerHTML === '&gt; Executando ES6+...\n&gt; Aguardando código ES6+...') {
            outputDiv.innerHTML += '&gt; Código executado com sucesso!\n';
        }
    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Async/Await Demo
function runAsyncCode() {
    const code = document.getElementById('asyncCode').value;
    const outputDiv = document.getElementById('asyncConsole');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Executando código assíncrono...\n';
        eval(code);
    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// LocalStorage Demo
function saveToStorage() {
    const key = document.getElementById('storageKey').value;
    const value = document.getElementById('storageValue').value;
    const outputDiv = document.getElementById('apiConsole');

    if (!key || !value) {
        outputDiv.innerHTML += '&gt; Erro: Preencha chave e valor\n';
        return;
    }

    try {
        localStorage.setItem(key, value);
        outputDiv.innerHTML += `&gt; Salvo: ${key} = "${value}"\n`;
    } catch (error) {
        outputDiv.innerHTML += `&gt; Erro ao salvar: ${error.message}\n`;
    }
}

function loadFromStorage() {
    const key = document.getElementById('storageKey').value;
    const outputDiv = document.getElementById('apiConsole');

    if (!key) {
        outputDiv.innerHTML += '&gt; Erro: Digite uma chave\n';
        return;
    }

    try {
        const value = localStorage.getItem(key);
        if (value !== null) {
            outputDiv.innerHTML += `&gt; Carregado: ${key} = "${value}"\n`;
            document.getElementById('storageValue').value = value;
        } else {
            outputDiv.innerHTML += `&gt; Chave "${key}" não encontrada\n`;
        }
    } catch (error) {
        outputDiv.innerHTML += `&gt; Erro ao carregar: ${error.message}\n`;
    }
}

// Fetch API Demo
async function testFetchAPI() {
    const url = document.getElementById('apiUrl').value;
    const outputDiv = document.getElementById('apiConsole');

    if (!url) {
        outputDiv.innerHTML += '&gt; Erro: Digite uma URL\n';
        return;
    }

    try {
        outputDiv.innerHTML += `&gt; Fazendo requisição para: ${url}\n`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        outputDiv.innerHTML += `&gt; Status: ${response.status}\n`;
        outputDiv.innerHTML += `&gt; Dados recebidos:\n${JSON.stringify(data, null, 2)}\n`;

    } catch (error) {
        outputDiv.innerHTML += `&gt; Erro na requisição: ${error.message}\n`;
    }
}

// Module Demo
function runModuleCode() {
    const code = document.getElementById('moduleCode').value;
    const outputDiv = document.getElementById('moduleConsole');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Executando módulos...\n';
        eval(code);
    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Test Runner
function runTestCode() {
    const code = document.getElementById('testCode').value;
    const outputDiv = document.getElementById('testConsole');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Executando testes...\n';

        // Executar código e capturar resultados
        eval(code);

        // Adicionar resumo
        outputDiv.innerHTML += '\n&gt; Testes executados! Verifique os resultados acima.\n';

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}
