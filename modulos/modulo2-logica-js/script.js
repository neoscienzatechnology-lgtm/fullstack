// Funções para interatividade do Módulo 2 - JavaScript Avançado e Expandido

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

    // Adicionar data-correct aos elementos do quiz
    const quizOptions = document.querySelectorAll('.quiz-question .quiz-option');
    if (quizOptions.length >= 4) {
        quizOptions[0].setAttribute('data-correct', 'false'); // for
        quizOptions[1].setAttribute('data-correct', 'true');  // while
        quizOptions[2].setAttribute('data-correct', 'false'); // if
        quizOptions[3].setAttribute('data-correct', 'false'); // switch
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

            // Atualizar texto baseado no progresso (12 seções)
            let sectionNumber = 1;
            const sectionThresholds = [8.3, 16.7, 25, 33.3, 41.7, 50, 58.3, 66.7, 75, 83.3, 91.7];

            for (let i = 0; i < sectionThresholds.length; i++) {
                if (progressPercent >= sectionThresholds[i]) {
                    sectionNumber = i + 2;
                } else {
                    break;
                }
            }

            progressText.textContent = `Seção ${sectionNumber} de 12`;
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

// Prototype Playground
function runPrototypeCode() {
    const code = document.getElementById('prototypeCode').value;
    const outputDiv = document.getElementById('prototypeConsole');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Executando herança prototipal...\n';
        eval(code);
    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Design Patterns Simulator
document.addEventListener('DOMContentLoaded', () => {
    const patternSelect = document.getElementById('patternSelect');
    const patternCode = document.getElementById('patternCode');

    if (patternSelect && patternCode) {
        patternSelect.addEventListener('change', function() {
            const patterns = {
                singleton: `class Singleton {
    constructor() {
        if (Singleton.instance) {
            return Singleton.instance;
        }
        this.data = {};
        Singleton.instance = this;
    }

    setData(key, value) {
        this.data[key] = value;
    }

    getData(key) {
        return this.data[key];
    }
}

// Teste
const s1 = new Singleton();
const s2 = new Singleton();

s1.setData('test', 'value');
console.log(s2.getData('test')); // 'value'
console.log(s1 === s2); // true`,

                factory: `class ButtonFactory {
    createButton(type, text) {
        switch(type) {
            case 'primary':
                return new PrimaryButton(text);
            case 'secondary':
                return new SecondaryButton(text);
            case 'danger':
                return new DangerButton(text);
            default:
                return new DefaultButton(text);
        }
    }
}

class PrimaryButton {
    constructor(text) {
        this.text = text;
        this.className = 'btn-primary';
    }
}

// Uso
const factory = new ButtonFactory();
const primaryBtn = factory.createButton('primary', 'Salvar');
console.log(primaryBtn);`,

                observer: `class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    }

    emit(event, data) {
        if (this.events[event]) {
            this.events[event].forEach(callback => callback(data));
        }
    }
}

// Exemplo prático
const emitter = new EventEmitter();

emitter.on('user-login', (user) => {
    console.log(\`Usuário \${user.name} fez login\`);
});

emitter.on('user-login', (user) => {
    console.log('Enviando notificação...');
});

emitter.emit('user-login', {name: 'João', id: 123});`,

                module: `(function() {
    // Módulo privado
    let privateCounter = 0;

    function increment() {
        privateCounter++;
        return privateCounter;
    }

    function decrement() {
        privateCounter--;
        return privateCounter;
    }

    function getCount() {
        return privateCounter;
    }

    // API pública
    window.CounterModule = {
        increment,
        decrement,
        getCount
    };
})();

// Uso
console.log(CounterModule.increment()); // 1
console.log(CounterModule.increment()); // 2
console.log(CounterModule.getCount());  // 2
console.log(CounterModule.decrement()); // 1`
            };

            patternCode.textContent = patterns[this.value] || 'Selecione um padrão para ver o código...';
        });
    }
});

function runPatternCode() {
    const patternSelect = document.getElementById('patternSelect');
    const outputDiv = document.getElementById('patternConsole');

    if (!patternSelect || !outputDiv) return;

    const selectedPattern = patternSelect.value;
    if (!selectedPattern) {
        outputDiv.innerHTML = '&gt; Selecione um padrão primeiro\n';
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
        outputDiv.innerHTML = `&gt; Executando padrão ${selectedPattern}...\n`;

        // Executar código baseado no padrão selecionado
        switch(selectedPattern) {
            case 'singleton':
                eval(`
                    class Singleton {
                        constructor() {
                            if (Singleton.instance) {
                                return Singleton.instance;
                            }
                            this.data = {};
                            Singleton.instance = this;
                        }
                        setData(key, value) { this.data[key] = value; }
                        getData(key) { return this.data[key]; }
                    }
                    const s1 = new Singleton();
                    const s2 = new Singleton();
                    s1.setData('test', 'Olá Singleton!');
                    console.log('s1 === s2:', s1 === s2);
                    console.log('Dados do s2:', s2.getData('test'));
                `);
                break;

            case 'factory':
                eval(`
                    class Button {
                        constructor(type, text) {
                            this.type = type;
                            this.text = text;
                        }
                    }
                    class ButtonFactory {
                        createButton(type, text) {
                            return new Button(type, text);
                        }
                    }
                    const factory = new ButtonFactory();
                    const btn1 = factory.createButton('primary', 'Salvar');
                    const btn2 = factory.createButton('secondary', 'Cancelar');
                    console.log('Botão 1:', btn1);
                    console.log('Botão 2:', btn2);
                `);
                break;

            case 'observer':
                eval(`
                    class EventEmitter {
                        constructor() { this.events = {}; }
                        on(event, callback) {
                            if (!this.events[event]) this.events[event] = [];
                            this.events[event].push(callback);
                        }
                        emit(event, data) {
                            if (this.events[event]) {
                                this.events[event].forEach(cb => cb(data));
                            }
                        }
                    }
                    const emitter = new EventEmitter();
                    emitter.on('click', data => console.log('Evento click:', data));
                    emitter.on('click', data => console.log('Outro handler:', data));
                    emitter.emit('click', {x: 100, y: 200});
                `);
                break;

            case 'module':
                eval(`
                    (function() {
                        let counter = 0;
                        window.TestModule = {
                            increment: () => ++counter,
                            getCount: () => counter
                        };
                    })();
                    console.log('Incremento:', TestModule.increment());
                    console.log('Contador:', TestModule.getCount());
                    console.log('Incremento:', TestModule.increment());
                    console.log('Contador:', TestModule.getCount());
                `);
                break;

            default:
                console.log('Padrão não implementado');
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Array Algorithms Playground
function runAlgorithm() {
    const algorithmSelect = document.getElementById('algorithmSelect');
    const arrayInput = document.getElementById('arrayInput').value;
    const outputDiv = document.getElementById('algorithmConsole');

    if (!algorithmSelect || !outputDiv) return;

    const algorithm = algorithmSelect.value;
    const inputArray = arrayInput.split(',').map(x => parseInt(x.trim())).filter(x => !isNaN(x));

    if (inputArray.length === 0) {
        outputDiv.innerHTML = '&gt; Digite números separados por vírgula\n';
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
        outputDiv.innerHTML = `&gt; Executando ${algorithm} no array [${inputArray.join(', ')}]...\n`;

        switch(algorithm) {
            case 'bubble':
                console.log('Array original:', [...inputArray]);
                bubbleSort(inputArray);
                console.log('Array ordenado:', inputArray);
                break;

            case 'quick':
                console.log('Array original:', [...inputArray]);
                const quickSorted = quickSort([...inputArray]);
                console.log('Array ordenado:', quickSorted);
                break;

            case 'binary':
                const sortedArray = [...inputArray].sort((a,b) => a-b);
                console.log('Array ordenado:', sortedArray);
                const target = sortedArray[Math.floor(Math.random() * sortedArray.length)];
                console.log(`Procurando por ${target}...`);
                const result = binarySearch(sortedArray, target);
                console.log(`Encontrado na posição: ${result}`);
                break;

            case 'fibonacci':
                const n = inputArray[0] || 10;
                console.log(`Calculando Fibonacci de ${n}...`);
                const fibResult = fibonacci(n);
                console.log(`Fibonacci(${n}) = ${fibResult}`);
                break;

            case 'palindrome':
                const testString = arrayInput; // Usar string original
                console.log(`Testando se "${testString}" é palíndromo...`);
                const isPal = isPalindrome(testString.replace(/\s/g, '').toLowerCase());
                console.log(`"${testString}" ${isPal ? 'É' : 'NÃO é'} um palíndromo`);
                break;

            default:
                console.log('Algoritmo não implementado');
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Algoritmos auxiliares
function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
}

function quickSort(arr) {
    if (arr.length <= 1) return arr;
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    return [...quickSort(left), ...middle, ...quickSort(right)];
}

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

function isPalindrome(str) {
    return str === str.split('').reverse().join('');
}

// State Management Demo
document.addEventListener('DOMContentLoaded', () => {
    // Simular um sistema de gerenciamento de estado
    let state = {
        todos: [
            { id: 1, text: 'Aprender JavaScript', completed: true },
            { id: 2, text: 'Praticar React', completed: false },
            { id: 3, text: 'Estudar Node.js', completed: false }
        ]
    };

    function updateStateDisplay() {
        const stateDisplay = document.getElementById('stateDisplay');
        const stateDemo = document.getElementById('stateDemo');

        if (stateDisplay) {
            stateDisplay.textContent = JSON.stringify(state, null, 2);
        }

        if (stateDemo) {
            const todosHtml = state.todos.map(todo =>
                `<div class="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                    <input type="checkbox" ${todo.completed ? 'checked' : ''}
                           onchange="toggleTodoState(${todo.id})" class="rounded">
                    <span class="${todo.completed ? 'line-through text-gray-500' : ''}">${todo.text}</span>
                </div>`
            ).join('');

            stateDemo.innerHTML = `
                <h4 class="font-bold mb-4">Lista de Tarefas</h4>
                <div class="space-y-2">${todosHtml}</div>
            `;
        }
    }

    // Funções globais para o demo
    window.addTodo = function() {
        const newId = Math.max(...state.todos.map(t => t.id)) + 1;
        state.todos.push({
            id: newId,
            text: `Nova tarefa ${newId}`,
            completed: false
        });
        updateStateDisplay();
    };

    window.toggleFirstTodo = function() {
        if (state.todos.length > 0) {
            state.todos[0].completed = !state.todos[0].completed;
            updateStateDisplay();
        }
    };

    window.clearTodos = function() {
        state.todos = [];
        updateStateDisplay();
    };

    // Inicializar demo
    updateStateDisplay();
});

// Error Handling Simulator
function runErrorScenario() {
    const scenario = document.getElementById('errorScenario').value;
    const outputDiv = document.getElementById('errorConsole');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Executando cenário: ${scenario}\n`;

        switch(scenario) {
            case 'network':
                // Simular erro de rede
                fetch('https://httpstat.us/404')
                    .then(response => {
                        if (!response.ok) {
                            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                        }
                        return response.text();
                    })
                    .then(data => console.log('Dados:', data))
                    .catch(error => console.log('Erro de rede:', error.message));
                break;

            case 'validation':
                // Simular erro de validação
                function validateEmail(email) {
                    if (!email || !email.includes('@')) {
                        throw new Error('Email inválido');
                    }
                    return true;
                }

                try {
                    validateEmail('invalid-email');
                    console.log('Email válido');
                } catch (error) {
                    console.log('Erro de validação:', error.message);
                }
                break;

            case 'type':
                // Simular erro de tipo
                try {
                    const result = null.toUpperCase();
                    console.log('Resultado:', result);
                } catch (error) {
                    console.log('Erro de tipo:', error.message);
                }
                break;

            case 'async':
                // Simular erro assíncrono
                async function riskyAsyncOperation() {
                    await new Promise(resolve => setTimeout(resolve, 500));
                    throw new Error('Operação assíncrona falhou');
                }

                riskyAsyncOperation()
                    .then(result => console.log('Sucesso:', result))
                    .catch(error => console.log('Erro assíncrono:', error.message));
                break;

            default:
                console.log('Cenário não implementado');
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Performance Tests
function runPerformanceTest() {
    const testType = document.getElementById('performanceTest').value;
    const param = parseInt(document.getElementById('perfParam').value) || 10;
    const outputDiv = document.getElementById('performanceConsole');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Executando teste de performance: ${testType}\n`;

        switch(testType) {
            case 'fibonacci':
                console.log(`Calculando Fibonacci de ${param}...`);

                // Sem memoização
                console.time('Fibonacci sem memoização');
                const result1 = fibonacci(param);
                console.timeEnd('Fibonacci sem memoização');
                console.log(`Resultado: ${result1}`);

                // Com memoização (simulada)
                console.time('Fibonacci com memoização');
                const memo = {};
                function fibMemo(n) {
                    if (memo[n]) return memo[n];
                    if (n <= 1) return n;
                    return memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
                }
                const result2 = fibMemo(param);
                console.timeEnd('Fibonacci com memoização');
                console.log(`Resultado: ${result2}`);
                break;

            case 'sorting':
                const testArray = Array.from({length: param}, () => Math.floor(Math.random() * 1000));

                console.log(`Ordenando array de ${param} elementos...`);
                console.log('Array original (primeiros 10):', testArray.slice(0, 10));

                console.time('Bubble Sort');
                const bubbleResult = [...testArray];
                bubbleSort(bubbleResult);
                console.timeEnd('Bubble Sort');

                console.time('Quick Sort');
                const quickResult = quickSort([...testArray]);
                console.timeEnd('Quick Sort');

                console.log('Array ordenado (primeiros 10):', quickResult.slice(0, 10));
                break;

            case 'search':
                const searchArray = Array.from({length: param}, (_, i) => i);
                const target = Math.floor(Math.random() * param);

                console.log(`Buscando ${target} em array de ${param} elementos...`);

                // Busca linear
                console.time('Busca Linear');
                const linearResult = searchArray.indexOf(target);
                console.timeEnd('Busca Linear');

                // Busca binária (array já ordenado)
                console.time('Busca Binária');
                const binaryResult = binarySearch(searchArray, target);
                console.timeEnd('Busca Binária');

                console.log(`Resultado linear: ${linearResult}`);
                console.log(`Resultado binário: ${binaryResult}`);
                break;

            case 'debounce':
                console.log('Testando função debounced...');

                let callCount = 0;
                function expensiveOperation() {
                    callCount++;
                    console.log(`Operação executada ${callCount} vezes`);
                }

                const debouncedFn = debounce(expensiveOperation, 100);

                console.log('Chamando função 5 vezes rapidamente...');
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => debouncedFn(), i * 50);
                }

                setTimeout(() => {
                    console.log('Aguardando debounce...');
                    setTimeout(() => {
                        console.log(`Total de execuções: ${callCount} (esperado: 1)`);
                    }, 200);
                }, 250);
                break;

            default:
                console.log('Teste não implementado');
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Utility functions
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Console Interativo
function runJsCode() {
    const code = document.getElementById('jsCode').value;
    const outputDiv = document.getElementById('jsConsoleOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML += '&gt; Executando...\n';
        eval(code);
        if (outputDiv.innerHTML === '&gt; Executando...\n&gt; Aguardando código...') {
            outputDiv.innerHTML += '&gt; Código executado com sucesso!\n';
        }
    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Teste de Escopo
function runScopeTest() {
    const outputDiv = document.getElementById('scopeOutput');
    outputDiv.innerHTML = '&gt; Executando teste de escopo...\n';

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
    };

    try {
        let global = "Acesso global";

        function testeEscopo() {
            let local = "Acesso local";
            console.log(global); // Pode acessar
            console.log(local);  // Pode acessar
        }

        testeEscopo();
        console.log(local); // Isso vai gerar erro
    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Array Explorer
function runArrayExample() {
    const method = document.getElementById('arrayMethod').value;
    const callbackText = document.getElementById('arrayCallback').value;
    const outputDiv = document.getElementById('arrayOutput');
    const baseArray = [1, 2, 3, 4, 5];

    try {
        // Converter texto em função
        const callback = new Function('x', 'i', 'arr', `return ${callbackText}`);

        let result;
        switch(method) {
            case 'map':
                result = baseArray.map(callback);
                break;
            case 'filter':
                result = baseArray.filter(callback);
                break;
            case 'reduce':
                result = baseArray.reduce(callback);
                break;
            case 'find':
                result = baseArray.find(callback);
                break;
            case 'some':
                result = baseArray.some(callback);
                break;
            default:
                result = 'Método não suportado';
        }

        outputDiv.innerHTML = `&gt; Array base: ${JSON.stringify(baseArray)}\n`;
        outputDiv.innerHTML += `&gt; Método: ${method}\n`;
        outputDiv.innerHTML += `&gt; Callback: ${callbackText}\n`;
        outputDiv.innerHTML += `&gt; Resultado: ${JSON.stringify(result)}\n`;

        if (method === 'reduce' && typeof result === 'number') {
            outputDiv.innerHTML += `&gt; Tipo: number (soma total)\n`;
        } else if (Array.isArray(result)) {
            outputDiv.innerHTML += `&gt; Tipo: array (comprimento: ${result.length})\n`;
        } else {
            outputDiv.innerHTML += `&gt; Tipo: ${typeof result}\n`;
        }
    } catch (error) {
        outputDiv.innerHTML += `\n&gt; Erro: ${error.message}\n`;
        outputDiv.innerHTML += `&gt; Verifique se a função está correta\n`;
    }
}

// DOM Playground
function runDomAction() {
    const action = document.getElementById('domAction').value;
    const value = document.getElementById('domValue').value;
    const demo = document.getElementById('domDemo');
    const output = document.getElementById('domOutput');

    try {
        let message = `&gt; Ação: ${action}\n`;

        switch(action) {
            case 'text':
                const paragraph = demo.querySelector('p');
                paragraph.textContent = value;
                message += `&gt; Texto alterado para: "${value}"`;
                break;

            case 'color':
                const heading = demo.querySelector('h3');
                heading.style.color = value;
                message += `&gt; Cor alterada para: "${value}"`;
                break;

            case 'toggle':
                const button = demo.querySelector('button');
                button.classList.toggle(value);
                message += `&gt; Classe "${value}" alternada no botão`;
                break;

            case 'create':
                const newEl = document.createElement('div');
                newEl.textContent = value;
                newEl.className = 'bg-gradient-to-r from-blue-100 to-purple-100 p-2 mt-2 rounded border';
                demo.appendChild(newEl);
                message += `&gt; Novo elemento criado com conteúdo: "${value}"`;
                break;
        }

        output.innerHTML = message;
    } catch (error) {
        output.innerHTML += `\n&gt; Erro: ${error.message}`;
    }
}

// Async/Await Playground
function runAsyncDemo() {
    const requestType = document.getElementById('apiRequest').value;
    const outputDiv = document.getElementById('asyncOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Executando requisição ${requestType}...\n`;

        async function fazerRequisicao() {
            try {
                const response = await fetch('/api/users', {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' }
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const dados = await response.json();
                return dados;
            } catch (erro) {
                throw new Error(`Falha na requisição: ${erro.message}`);
            }
        }

        switch(requestType) {
            case 'get':
                fazerRequisicao()
                    .then(dados => console.log('Sucesso - Dados recebidos:', dados))
                    .catch(erro => console.log('Erro na requisição:', erro.message));
                break;

            case 'post':
                async function criarUsuario() {
                    try {
                        const response = await fetch('/api/users', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ nome: 'Novo Usuário', email: 'novo@email.com' })
                        });

                        if (!response.ok) {
                            throw new Error(`HTTP ${response.status}`);
                        }

                        const resultado = await response.json();
                        console.log('Usuário criado:', resultado);
                    } catch (erro) {
                        console.log('Erro ao criar usuário:', erro.message);
                    }
                }
                criarUsuario();
                break;

            case 'error':
                console.log('Simulando erro de rede...');
                setTimeout(() => {
                    throw new Error('Simulação: Falha na conexão');
                }, 500);
                break;
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// ES6+ Playground
function runES6Code() {
    const code = document.getElementById('es6Code').value;
    const outputDiv = document.getElementById('es6Output');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Executando código ES6+...\n';
        eval(code);
    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Error Handling Simulator
function simulateError() {
    const scenario = document.getElementById('errorScenario').value;
    const outputDiv = document.getElementById('errorOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Executando cenário: ${scenario}\n`;

        switch(scenario) {
            case 'validation':
                try {
                    function validarEmail(email) {
                        if (!email || !email.includes('@')) {
                            throw new Error('Email deve conter @');
                        }
                        return true;
                    }
                    validarEmail('email-invalido');
                    console.log('Email válido!');
                } catch (error) {
                    console.log('Erro de validação:', error.message);
                }
                break;

            case 'network':
                fetch('https://httpstat.us/404')
                    .then(response => {
                        if (!response.ok) {
                            throw new Error(`Erro HTTP: ${response.status}`);
                        }
                        return response.text();
                    })
                    .then(data => console.log('Dados recebidos:', data))
                    .catch(error => console.log('Erro de rede:', error.message));
                break;

            case 'database':
                try {
                    // Simular erro de banco
                    throw new Error('Falha na conexão com o banco de dados');
                } catch (error) {
                    console.log('Erro de banco:', error.message);
                }
                break;

            case 'custom':
                class ValidationError extends Error {
                    constructor(message, field) {
                        super(message);
                        this.name = 'ValidationError';
                        this.field = field;
                    }
                }

                try {
                    throw new ValidationError('Campo obrigatório não preenchido', 'nome');
                } catch (error) {
                    if (error instanceof ValidationError) {
                        console.log(`Erro customizado no campo ${error.field}: ${error.message}`);
                    } else {
                        console.log('Erro genérico:', error.message);
                    }
                }
                break;
        }

    } catch (error) {
        console.log(`Erro geral: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Module Playground
function simulateModule() {
    const moduleType = document.getElementById('moduleType').value;
    const outputDiv = document.getElementById('moduleOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Simulando módulo: ${moduleType}\n`;

        switch(moduleType) {
            case 'math':
                // Simular módulo de matemática
                const MathModule = {
                    soma: (a, b) => a + b,
                    multiplicar: (a, b) => a * b,
                    dividir: (a, b) => b !== 0 ? a / b : 'Erro: divisão por zero',
                    potencia: (base, exp) => Math.pow(base, exp)
                };

                console.log('Módulo Math carregado');
                console.log('2 + 3 =', MathModule.soma(2, 3));
                console.log('4 * 5 =', MathModule.multiplicar(4, 5));
                console.log('8 / 2 =', MathModule.dividir(8, 2));
                console.log('2^3 =', MathModule.potencia(2, 3));
                break;

            case 'utils':
                // Simular módulo de utilitários
                const UtilsModule = {
                    generateSlug: (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''),
                    formatDate: (date) => new Date(date).toLocaleDateString('pt-BR'),
                    truncate: (text, length) => text.length > length ? text.substring(0, length) + '...' : text,
                    isEmail: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                };

                console.log('Módulo Utils carregado');
                console.log('Slug de "Olá Mundo":', UtilsModule.generateSlug('Olá Mundo'));
                console.log('Data formatada:', UtilsModule.formatDate(new Date()));
                console.log('Texto truncado:', UtilsModule.truncate('Este é um texto longo para teste', 20));
                console.log('Email válido:', UtilsModule.isEmail('teste@email.com'));
                break;

            case 'api':
                // Simular módulo de API
                const ApiModule = {
                    baseURL: 'https://api.exemplo.com',
                    async get(endpoint) {
                        console.log(`Fazendo GET para ${this.baseURL}${endpoint}`);
                        // Simulação
                        return new Promise((resolve) => {
                            setTimeout(() => resolve({ data: 'Dados simulados', status: 200 }), 500);
                        });
                    },
                    async post(endpoint, data) {
                        console.log(`Fazendo POST para ${this.baseURL}${endpoint}`);
                        console.log('Dados enviados:', data);
                        return new Promise((resolve) => {
                            setTimeout(() => resolve({ data: { id: Date.now(), ...data }, status: 201 }), 500);
                        });
                    }
                };

                console.log('Módulo API carregado');
                ApiModule.get('/users').then(result => console.log('GET result:', result));
                ApiModule.post('/users', { nome: 'João' }).then(result => console.log('POST result:', result));
                break;

            case 'dynamic':
                console.log('Demonstrando import dinâmico...');
                console.log('Em um projeto real, você usaria:');
                console.log('const modulo = await import("./meu-modulo.js");');
                console.log('console.log(modulo.default);');
                console.log('Isso permite carregar módulos sob demanda!');
                break;
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Web APIs Playground
function runAPITest() {
    const apiType = document.getElementById('apiType').value;
    const outputDiv = document.getElementById('apiOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Testando API: ${apiType}\n`;

        switch(apiType) {
            case 'storage':
                // Testar LocalStorage
                console.log('Testando LocalStorage...');

                // Salvar dados
                localStorage.setItem('testeAPI', JSON.stringify({
                    nome: 'João Silva',
                    idade: 30,
                    timestamp: new Date().toISOString()
                }));

                // Recuperar dados
                const dadosSalvos = JSON.parse(localStorage.getItem('testeAPI'));
                console.log('Dados salvos:', dadosSalvos);

                // Remover
                localStorage.removeItem('testeAPI');
                console.log('Dados removidos do LocalStorage');

                // Testar SessionStorage
                sessionStorage.setItem('sessionTest', 'Dados da sessão');
                console.log('SessionStorage testado');
                break;

            case 'geolocation':
                // Testar Geolocation API
                console.log('Testando Geolocation API...');

                if (!navigator.geolocation) {
                    console.log('Geolocalização não suportada neste navegador');
                    return;
                }

                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        console.log('Localização obtida:');
                        console.log('Latitude:', position.coords.latitude);
                        console.log('Longitude:', position.coords.longitude);
                        console.log('Precisão:', position.coords.accuracy, 'metros');
                    },
                    (error) => {
                        switch(error.code) {
                            case error.PERMISSION_DENIED:
                                console.log('Permissão de localização negada');
                                break;
                            case error.POSITION_UNAVAILABLE:
                                console.log('Localização indisponível');
                                break;
                            case error.TIMEOUT:
                                console.log('Timeout na obtenção da localização');
                                break;
                            default:
                                console.log('Erro desconhecido:', error.message);
                        }
                    },
                    { enableHighAccuracy: true, timeout: 10000 }
                );
                break;

            case 'canvas':
                // Testar Canvas API
                console.log('Testando Canvas API...');

                const canvas = document.getElementById('demoCanvas');
                if (!canvas) {
                    console.log('Canvas não encontrado na página');
                    return;
                }

                const ctx = canvas.getContext('2d');

                // Limpar canvas
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Desenhar formas
                ctx.fillStyle = '#3498db';
                ctx.fillRect(10, 10, 50, 50);

                ctx.beginPath();
                ctx.arc(100, 35, 25, 0, 2 * Math.PI);
                ctx.fillStyle = '#e74c3c';
                ctx.fill();

                ctx.font = '16px Arial';
                ctx.fillStyle = '#2c3e50';
                ctx.fillText('Canvas Test!', 10, 100);

                console.log('Desenhos criados no canvas');
                console.log('Para salvar, use: canvas.toDataURL()');
                break;

            case 'notifications':
                // Testar Notifications API
                console.log('Testando Notifications API...');

                if (!('Notification' in window)) {
                    console.log('Este navegador não suporta notificações');
                    return;
                }

                if (Notification.permission === 'default') {
                    Notification.requestPermission().then(permission => {
                        console.log('Permissão de notificação:', permission);
                        if (permission === 'granted') {
                            new Notification('Olá!', {
                                body: 'Notificação de teste da API Web',
                                icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiMzNDk4ZGIiLz4KPHN2ZyB4PSI4IiB5PSI4IiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTYuNjI1IDYuNjI1aDEwLjc1djEwLjc1SDYuNjI1VjYuNjI1eiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPHN2Zz4KPHN2Zz4K'
                            });
                        }
                    });
                } else if (Notification.permission === 'granted') {
                    new Notification('Teste de Notificação', {
                        body: 'Esta é uma notificação de teste!',
                        icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiMzNDk4ZGIiLz4KPHN2Zz4K'
                    });
                    console.log('Notificação enviada!');
                } else {
                    console.log('Permissões de notificação negadas');
                }
                break;
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Performance Analyzer
function runPerfTest() {
    const technique = document.getElementById('perfTechnique').value;
    const outputDiv = document.getElementById('perfOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Testando técnica: ${technique}\n`;

        switch(technique) {
            case 'debounce':
                console.log('Testando função debounced...');

                let callCount = 0;
                function expensiveOperation() {
                    callCount++;
                    console.log(`Operação executada ${callCount} vezes`);
                }

                const debouncedFn = debounce(expensiveOperation, 300);

                console.log('Chamando função 5 vezes rapidamente...');
                for (let i = 0; i < 5; i++) {
                    setTimeout(() => debouncedFn(), i * 50);
                }

                setTimeout(() => {
                    console.log(`Total de execuções: ${callCount} (esperado: 1)`);
                }, 1000);
                break;

            case 'memoize':
                console.log('Testando memoização...');

                function memoize(fn) {
                    const cache = new Map();
                    return function(...args) {
                        const key = JSON.stringify(args);
                        if (cache.has(key)) {
                            console.log('Retornando do cache');
                            return cache.get(key);
                        }
                        const result = fn.apply(this, args);
                        cache.set(key, result);
                        return result;
                    };
                }

                function fibonacci(n) {
                    if (n <= 1) return n;
                    return fibonacci(n - 1) + fibonacci(n - 2);
                }

                const memoizedFib = memoize(fibonacci);

                console.time('Primeira chamada (calcula)');
                const result1 = memoizedFib(35);
                console.timeEnd('Primeira chamada (calcula)');
                console.log('Resultado:', result1);

                console.time('Segunda chamada (cache)');
                const result2 = memoizedFib(35);
                console.timeEnd('Segunda chamada (cache)');
                console.log('Resultado:', result2);
                break;

            case 'lazy':
                console.log('Demonstrando lazy loading...');

                // Simular lazy loading de imagens
                const images = document.querySelectorAll('img[data-src]');
                console.log(`Encontradas ${images.length} imagens para lazy load`);

                if (images.length === 0) {
                    console.log('Nenhuma imagem com data-src encontrada');
                    console.log('Em um site real, as imagens teriam:');
                    console.log('&lt;img data-src="imagem.jpg" alt="Lazy loaded"&gt;');
                } else {
                    console.log('Imagens seriam carregadas quando entrassem na viewport');
                }

                // Simular lazy loading de módulos
                console.log('Lazy loading de módulos:');
                console.log('const modulo = await import("./modulo-pesado.js");');
                console.log('Carrega apenas quando necessário!');
                break;

            case 'virtual-scroll':
                console.log('Demonstrando virtual scrolling...');

                const items = Array.from({length: 10000}, (_, i) => `Item ${i + 1}`);
                console.log(`Criando lista virtual com ${items.length} items`);

                // Simulação de virtual scroll
                function renderVisibleItems(scrollTop, containerHeight, itemHeight) {
                    const startIndex = Math.floor(scrollTop / itemHeight);
                    const endIndex = Math.min(startIndex + Math.ceil(containerHeight / itemHeight), items.length);
                    const visibleItems = items.slice(startIndex, endIndex);

                    console.log(`Renderizando items ${startIndex} até ${endIndex}`);
                    console.log('Items visíveis:', visibleItems.slice(0, 5), '...');
                    return visibleItems;
                }

                console.log('Exemplo de renderização:');
                const visible = renderVisibleItems(500, 400, 50);
                console.log(`Renderizados apenas ${visible.length} items em vez de ${items.length}`);
                break;
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Test Runner Simulator
function runTestSuite() {
    const testType = document.getElementById('testType').value;
    const outputDiv = document.getElementById('testOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        let message = '&gt; ' + args.join(' ') + '\n';
        if (args[0] && args[0].includes('PASS')) {
            message = '<span style="color: #10b981;">' + message.trim() + '</span>\n';
        } else if (args[0] && args[0].includes('FAIL')) {
            message = '<span style="color: #ef4444;">' + message.trim() + '</span>\n';
        }
        outputDiv.innerHTML += message;
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Executando testes: ${testType}\n\n`;

        switch(testType) {
            case 'unit':
                console.log('=== TESTES UNITÁRIOS ===\n');

                // Teste 1: Função soma
                function soma(a, b) {
                    if (typeof a !== 'number' || typeof b !== 'number') {
                        throw new Error('Parâmetros devem ser números');
                    }
                    return a + b;
                }

                try {
                    const result1 = soma(2, 3);
                    console.log(result1 === 5 ? '✅ PASS: soma(2, 3) = 5' : '❌ FAIL: soma(2, 3) deveria ser 5');
                } catch (e) {
                    console.log('❌ FAIL: soma(2, 3) lançou erro:', e.message);
                }

                try {
                    soma('2', 3);
                    console.log('❌ FAIL: soma("2", 3) deveria lançar erro');
                } catch (e) {
                    console.log('✅ PASS: soma("2", 3) lançou erro esperado');
                }

                try {
                    const result2 = soma(-1, 1);
                    console.log(result2 === 0 ? '✅ PASS: soma(-1, 1) = 0' : '❌ FAIL: soma(-1, 1) deveria ser 0');
                } catch (e) {
                    console.log('❌ FAIL: soma(-1, 1) lançou erro:', e.message);
                }
                break;

            case 'integration':
                console.log('=== TESTES DE INTEGRAÇÃO ===\n');

                // Classe para testar
                class Carrinho {
                    constructor() {
                        this.itens = [];
                    }

                    adicionarItem(item) {
                        if (!item.nome || !item.preco) {
                            throw new Error('Item deve ter nome e preço');
                        }
                        this.itens.push(item);
                    }

                    calcularTotal() {
                        return this.itens.reduce((total, item) => total + item.preco, 0);
                    }
                }

                const carrinho = new Carrinho();

                try {
                    carrinho.adicionarItem({ nome: 'Produto A', preco: 10 });
                    carrinho.adicionarItem({ nome: 'Produto B', preco: 20 });
                    const total = carrinho.calcularTotal();
                    console.log(total === 30 ? '✅ PASS: Total do carrinho = 30' : `❌ FAIL: Total deveria ser 30, foi ${total}`);
                } catch (e) {
                    console.log('❌ FAIL: Erro no teste de carrinho:', e.message);
                }

                try {
                    carrinho.adicionarItem({ nome: 'Produto C' }); // Sem preço
                    console.log('❌ FAIL: Deveria ter lançado erro por item sem preço');
                } catch (e) {
                    console.log('✅ PASS: Lançou erro para item sem preço');
                }
                break;

            case 'mocking':
                console.log('=== TESTES COM MOCKING ===\n');

                // Função original
                const api = {
                    buscarUsuario: async (id) => {
                        // Simulação de API
                        return new Promise((resolve) => {
                            setTimeout(() => resolve({ id, nome: 'João', email: 'joao@email.com' }), 100);
                        });
                    }
                };

                // Mock da função
                const mockBuscarUsuario = jest.fn().mockResolvedValue({
                    id: 1,
                    nome: 'Usuário Mock',
                    email: 'mock@email.com'
                });

                // Substituir função original
                api.buscarUsuario = mockBuscarUsuario;

                // Teste
                api.buscarUsuario(1).then(user => {
                    console.log(user.nome === 'Usuário Mock' ? '✅ PASS: Mock funcionou' : '❌ FAIL: Mock não funcionou');
                    console.log('Mock chamado', mockBuscarUsuario.mock.calls.length, 'vez(es)');
                });
                break;

            case 'async':
                console.log('=== TESTES ASSÍNCRONOS ===\n');

                async function buscarDados() {
                    return new Promise((resolve, reject) => {
                        setTimeout(() => {
                            Math.random() > 0.5 ? resolve('Dados obtidos') : reject(new Error('Erro na API'));
                        }, 200);
                    });
                }

                // Teste com .then/.catch
                buscarDados()
                    .then(resultado => console.log('✅ PASS: Dados obtidos -', resultado))
                    .catch(erro => console.log('❌ FAIL: Erro esperado -', erro.message));

                // Teste com async/await
                async function testarAsync() {
                    try {
                        const resultado = await buscarDados();
                        console.log('✅ PASS: Async/await funcionou -', resultado);
                    } catch (erro) {
                        console.log('❌ FAIL: Async/await falhou -', erro.message);
                    }
                }

                testarAsync();
                break;
        }

        // Resumo final
        setTimeout(() => {
            console.log('\n=== RESUMO DOS TESTES ===');
            console.log('Testes executados com sucesso!');
            console.log('Verifique os resultados acima.');
        }, 1000);

    } catch (error) {
        console.log(`Erro geral nos testes: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// DevTools Simulator
function runDevTool() {
    const tool = document.getElementById('devTool').value;
    const outputDiv = document.getElementById('devToolsOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `&gt; Executando ferramenta: ${tool}\n`;

        switch(tool) {
            case 'console':
                console.log('=== CONSOLE METHODS ===');
                console.log('Log normal:', 'Olá mundo!');
                console.info('Info:', 'Esta é uma informação');
                console.warn('Aviso:', 'Cuidado com isso!');
                console.error('Erro:', 'Algo deu errado!');

                console.log('Tabela:');
                console.table([
                    { nome: 'João', idade: 25 },
                    { nome: 'Maria', idade: 30 }
                ]);

                console.log('Grupos:');
                console.group('Grupo 1');
                console.log('Item 1 do grupo');
                console.log('Item 2 do grupo');
                console.groupEnd();

                console.time('Timer Test');
                setTimeout(() => {
                    console.timeEnd('Timer Test');
                    console.log('Timer completado!');
                }, 500);
                break;

            case 'debugger':
                console.log('=== DEBUGGER ===');
                console.log('Para usar o debugger:');
                console.log('1. Abra o DevTools (F12)');
                console.log('2. Vá para a aba Sources');
                console.log('3. Clique na linha com "debugger;"');
                console.log('4. A execução vai parar ali');

                // Ponto de parada
                debugger;
                console.log('Executou após o debugger!');
                break;

            case 'performance':
                console.log('=== PERFORMANCE ANALYSIS ===');
                console.log('Analisando performance...');

                console.time('Loop Performance');
                let result = 0;
                for (let i = 0; i < 1000000; i++) {
                    result += i;
                }
                console.timeEnd('Loop Performance');

                console.log('Resultado do loop:', result);

                // Memory info (se disponível)
                if (performance.memory) {
                    console.log('Uso de memória:');
                    console.log('- Usado:', Math.round(performance.memory.usedJSHeapSize / 1024 / 1024), 'MB');
                    console.log('- Total:', Math.round(performance.memory.totalJSHeapSize / 1024 / 1024), 'MB');
                    console.log('- Limite:', Math.round(performance.memory.jsHeapSizeLimit / 1024 / 1024), 'MB');
                } else {
                    console.log('Informações de memória não disponíveis');
                }
                break;

            case 'network':
                console.log('=== NETWORK MONITORING ===');
                console.log('Para monitorar rede:');
                console.log('1. Abra DevTools (F12)');
                console.log('2. Vá para a aba Network');
                console.log('3. Recarregue a página');
                console.log('4. Veja todas as requisições');

                // Fazer algumas requisições de teste
                console.log('Fazendo requisições de teste...');

                fetch('https://httpbin.org/get?test=1')
                    .then(response => response.json())
                    .then(data => console.log('GET request:', data.url))
                    .catch(error => console.log('Erro na requisição:', error));

                // Simular erro de rede
                setTimeout(() => {
                    fetch('https://invalid-url-that-does-not-exist.com')
                        .catch(error => console.log('Erro de rede simulado:', error.message));
                }, 1000);
                break;
        }

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Funções auxiliares para LocalStorage API demo
function saveToStorage() {
    const key = document.getElementById('storageKey').value;
    const value = document.getElementById('storageValue').value;

    if (key && value) {
        localStorage.setItem(key, value);
        console.log(`Salvo: ${key} = ${value}`);
        runAPITest(); // Atualizar output
    }
}

function loadFromStorage() {
    const key = document.getElementById('storageKey').value;
    const value = localStorage.getItem(key);

    if (value) {
        document.getElementById('storageValue').value = value;
        console.log(`Carregado: ${key} = ${value}`);
    } else {
        console.log(`Chave "${key}" não encontrada`);
    }
    runAPITest(); // Atualizar output
}

function getLocation() {
    const resultDiv = document.getElementById('locationResult');

    if (!navigator.geolocation) {
        resultDiv.innerHTML = '<span style="color: red;">Geolocalização não suportada</span>';
        return;
    }

    resultDiv.innerHTML = 'Obtendo localização...';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude, accuracy } = position.coords;
            resultDiv.innerHTML = `
                <div style="color: green;">
                    <strong>Localização obtida!</strong><br>
                    Latitude: ${latitude.toFixed(6)}<br>
                    Longitude: ${longitude.toFixed(6)}<br>
                    Precisão: ${Math.round(accuracy)} metros
                </div>
            `;
            console.log('Localização obtida:', position.coords);
        },
        (error) => {
            let message = 'Erro ao obter localização';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    message = 'Permissão negada pelo usuário';
                    break;
                case error.POSITION_UNAVAILABLE:
                    message = 'Localização indisponível';
                    break;
                case error.TIMEOUT:
                    message = 'Timeout na obtenção da localização';
                    break;
            }
            resultDiv.innerHTML = `<span style="color: red;">${message}</span>`;
            console.log('Erro de geolocalização:', error);
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

// Função demo para console
function demoConsole() {
    const resultDiv = document.getElementById('consoleResult');
    resultDiv.innerHTML = '';

    // Demonstrar diferentes métodos do console
    console.log('Log normal');
    console.info('Info message');
    console.warn('Warning message');
    console.error('Error message');

    resultDiv.innerHTML = `
        <div style="font-family: monospace; font-size: 12px;">
            <div>✅ Console.log: Mensagem normal</div>
            <div>ℹ️ Console.info: Informação</div>
            <div>⚠️ Console.warn: Aviso</div>
            <div>❌ Console.error: Erro</div>
            <div style="margin-top: 10px; color: #666;">
                Abra o Console (F12) para ver as mensagens coloridas!
            </div>
        </div>
    `;
}

// Função demo para debugger
function demoDebugger() {
    console.log('Função demoDebugger chamada');
    console.log('Para usar breakpoints:');
    console.log('1. Abra DevTools (F12)');
    console.log('2. Vá para Sources');
    console.log('3. Execute esta função');
    console.log('4. A execução para no debugger');
    debugger;
    console.log('Continuando após o breakpoint!');
}

// Função demo para performance
function demoPerformance() {
    const resultDiv = document.getElementById('perfResult');

    console.time('Performance Demo');
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
        sum += i;
    }
    console.timeEnd('Performance Demo');

    resultDiv.innerHTML = `
        <div style="color: green;">
            ✅ Performance test completed!<br>
            Sum: ${sum.toLocaleString()}<br>
            Check console for timing details.
        </div>
    `;
}
