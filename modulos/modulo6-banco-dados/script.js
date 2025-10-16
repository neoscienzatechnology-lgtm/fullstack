// Funções para interatividade do Módulo 6 - Banco de Dados
document.addEventListener('DOMContentLoaded', () => {
    // Configurar botões de copiar código
    document.querySelectorAll('.code-demo, .database-schema').forEach(block => {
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

// SQL Query Simulator
function executeSQL() {
    const queryInput = document.getElementById('sqlQuery');
    const resultDiv = document.getElementById('sqlResult');

    if (!queryInput || !resultDiv) return;

    const query = queryInput.value.trim();
    if (!query) {
        resultDiv.innerHTML = '&gt; Digite uma query SQL primeiro\n';
        return;
    }

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        resultDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        resultDiv.scrollTop = resultDiv.scrollHeight;
    };

    try {
        resultDiv.innerHTML = `&gt; Executando query SQL...\n&gt; ${query}\n\n`;

        // Simular diferentes tipos de queries
        if (query.toUpperCase().includes('SELECT')) {
            simulateSelectQuery(query);
        } else if (query.toUpperCase().includes('INSERT')) {
            simulateInsertQuery(query);
        } else if (query.toUpperCase().includes('UPDATE')) {
            simulateUpdateQuery(query);
        } else if (query.toUpperCase().includes('DELETE')) {
            simulateDeleteQuery(query);
        } else if (query.toUpperCase().includes('CREATE')) {
            simulateCreateQuery(query);
        } else {
            console.log('Query executada com sucesso!');
            console.log('Linhas afetadas: 1');
        }

    } catch (error) {
        console.log(`Erro na query: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

function simulateSelectQuery(query) {
    console.log('Resultado da consulta:');
    console.log('====================');

    // Simular dados baseados na query
    if (query.toUpperCase().includes('FROM USUARIOS')) {
        console.log('| id | nome          | email              |');
        console.log('|----|---------------|--------------------|');
        console.log('| 1  | João Silva   | joao@email.com    |');
        console.log('| 2  | Maria Santos | maria@email.com   |');
        console.log('| 3  | Pedro Costa  | pedro@email.com   |');
        console.log('');
        console.log('3 linhas retornadas');
    } else if (query.toUpperCase().includes('FROM PRODUTOS')) {
        console.log('| id | nome          | preco  | estoque |');
        console.log('|----|---------------|--------|---------|');
        console.log('| 1  | Laptop       | 2999.99| 15      |');
        console.log('| 2  | Mouse        | 49.90  | 50      |');
        console.log('| 3  | Teclado      | 129.90 | 30      |');
        console.log('');
        console.log('3 linhas retornadas');
    } else if (query.toUpperCase().includes('COUNT')) {
        console.log('Resultado: 42');
    } else {
        console.log('| id | resultado    |');
        console.log('|----|--------------|');
        console.log('| 1  | Dados mock   |');
        console.log('');
        console.log('1 linha retornada');
    }
}

function simulateInsertQuery(query) {
    console.log('Dados inseridos com sucesso!');
    console.log('ID gerado: 4');
    console.log('Linhas afetadas: 1');
}

function simulateUpdateQuery(query) {
    console.log('Dados atualizados com sucesso!');
    console.log('Linhas afetadas: 1');
}

function simulateDeleteQuery(query) {
    console.log('Dados removidos com sucesso!');
    console.log('Linhas afetadas: 1');
}

function simulateCreateQuery(query) {
    if (query.toUpperCase().includes('TABLE')) {
        console.log('Tabela criada com sucesso!');
        console.log('Estrutura da tabela validada.');
    } else if (query.toUpperCase().includes('INDEX')) {
        console.log('Índice criado com sucesso!');
        console.log('Performance de consultas otimizada.');
    } else {
        console.log('Objeto criado com sucesso!');
    }
}

function clearSQLResults() {
    const resultDiv = document.getElementById('sqlResult');
    if (resultDiv) {
        resultDiv.innerHTML = '&gt; Resultados limpos. Digite uma nova query...\n';
    }
}

// MongoDB Query Simulator
function executeMongo() {
    const queryInput = document.getElementById('mongoQuery');
    const resultDiv = document.getElementById('mongoResult');

    if (!queryInput || !resultDiv) return;

    const query = queryInput.value.trim();
    if (!query) {
        resultDiv.innerHTML = '&gt; Digite uma query MongoDB primeiro\n';
        return;
    }

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        resultDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        resultDiv.scrollTop = resultDiv.scrollHeight;
    };

    try {
        resultDiv.innerHTML = `&gt; Executando query MongoDB...\n&gt; ${query}\n\n`;

        // Simular diferentes tipos de queries MongoDB
        if (query.includes('find(')) {
            simulateMongoFind(query);
        } else if (query.includes('insertOne(')) {
            simulateMongoInsert(query);
        } else if (query.includes('updateOne(')) {
            simulateMongoUpdate(query);
        } else if (query.includes('deleteOne(')) {
            simulateMongoDelete(query);
        } else if (query.includes('aggregate(')) {
            simulateMongoAggregate(query);
        } else {
            console.log('Operação executada com sucesso!');
            console.log('Resultado: { acknowledged: true }');
        }

    } catch (error) {
        console.log(`Erro na query: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

function simulateMongoFind(query) {
    console.log('Documentos encontrados:');

    if (query.includes('idade')) {
        console.log('[');
        console.log('  {');
        console.log('    "_id": ObjectId("507f1f77bcf86cd799439011"),');
        console.log('    "nome": "João Silva",');
        console.log('    "idade": 30,');
        console.log('    "email": "joao@email.com"');
        console.log('  },');
        console.log('  {');
        console.log('    "_id": ObjectId("507f1f77bcf86cd799439012"),');
        console.log('    "nome": "Maria Santos",');
        console.log('    "idade": 25,');
        console.log('    "email": "maria@email.com"');
        console.log('  }');
        console.log(']');
        console.log('');
        console.log('Total de documentos: 2');
    } else {
        console.log('[');
        console.log('  {');
        console.log('    "_id": ObjectId("507f1f77bcf86cd799439011"),');
        console.log('    "nome": "João Silva",');
        console.log('    "email": "joao@email.com",');
        console.log('    "cidade": "São Paulo"');
        console.log('  }');
        console.log(']');
        console.log('');
        console.log('Total de documentos: 1');
    }
}

function simulateMongoInsert(query) {
    console.log('Documento inserido:');
    console.log('{');
    console.log('  "acknowledged": true,');
    console.log('  "insertedId": ObjectId("507f1f77bcf86cd799439013")');
    console.log('}');
}

function simulateMongoUpdate(query) {
    console.log('Documento atualizado:');
    console.log('{');
    console.log('  "acknowledged": true,');
    console.log('  "matchedCount": 1,');
    console.log('  "modifiedCount": 1');
    console.log('}');
}

function simulateMongoDelete(query) {
    console.log('Documento removido:');
    console.log('{');
    console.log('  "acknowledged": true,');
    console.log('  "deletedCount": 1');
    console.log('}');
}

function simulateMongoAggregate(query) {
    console.log('Resultado da agregação:');
    console.log('[');
    console.log('  {');
    console.log('    "_id": "São Paulo",');
    console.log('    "count": 15');
    console.log('  },');
    console.log('  {');
    console.log('    "_id": "Rio de Janeiro",');
    console.log('    "count": 8');
    console.log('  },');
    console.log('  {');
    console.log('    "_id": "Belo Horizonte",');
    console.log('    "count": 5');
    console.log('  }');
    console.log(']');
}

// Sistema de exemplo de dados
const sampleData = {
    usuarios: [
        { id: 1, nome: 'João Silva', email: 'joao@email.com', idade: 30, cidade: 'São Paulo' },
        { id: 2, nome: 'Maria Santos', email: 'maria@email.com', idade: 25, cidade: 'Rio de Janeiro' },
        { id: 3, nome: 'Pedro Costa', email: 'pedro@email.com', idade: 35, cidade: 'Belo Horizonte' }
    ],
    produtos: [
        { id: 1, nome: 'Laptop', preco: 2999.99, estoque: 15 },
        { id: 2, nome: 'Mouse', preco: 49.90, estoque: 50 },
        { id: 3, nome: 'Teclado', preco: 129.90, estoque: 30 }
    ]
};

// Função auxiliar para simular queries mais realistas
function simulateRealQuery(query, collection) {
    try {
        // Simples parsing de queries básicas
        if (query.includes('find({})')) {
            return sampleData[collection] || [];
        }

        if (query.includes('find({idade:')) {
            const minAge = query.match(/\$gte:\s*(\d+)/);
            if (minAge) {
                return sampleData[collection]?.filter(u => u.idade >= parseInt(minAge[1])) || [];
            }
        }

        return sampleData[collection] || [];
    } catch (e) {
        return [];
    }
}

// Adicionar tooltips informativos
document.addEventListener('DOMContentLoaded', () => {
    // Adicionar tooltips aos termos técnicos
    const terms = {
        'SQL': 'Structured Query Language - Linguagem para gerenciar bancos relacionais',
        'NoSQL': 'Not Only SQL - Bancos não relacionais mais flexíveis',
        'CRUD': 'Create, Read, Update, Delete - operações básicas',
        'JOIN': 'Combinação de tabelas baseada em relacionamentos',
        'INDEX': 'Estrutura que acelera consultas em bancos de dados',
        'ACID': 'Atomicidade, Consistência, Isolamento, Durabilidade'
    };

    // Destacar termos técnicos
    Object.keys(terms).forEach(term => {
        const regex = new RegExp(`\\b${term}\\b`, 'gi');
        const elements = document.querySelectorAll('p, li, td');

        elements.forEach(element => {
            if (element.innerHTML.match(regex)) {
                element.innerHTML = element.innerHTML.replace(regex, `<span class="bg-yellow-200 px-1 rounded cursor-help" title="${terms[term]}">$&</span>`);
            }
        });
    });
});
