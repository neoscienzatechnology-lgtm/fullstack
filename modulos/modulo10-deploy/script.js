// Funções para interatividade do Módulo 10 - Deploy e DevOps
document.addEventListener('DOMContentLoaded', () => {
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

            // Atualizar texto baseado no progresso (10 seções)
            let sectionNumber = 1;
            const sectionThresholds = [10, 20, 30, 40, 50, 60, 70, 80, 90];

            for (let i = 0; i < sectionThresholds.length; i++) {
                if (progressPercent >= sectionThresholds[i]) {
                    sectionNumber = i + 2;
                } else {
                    break;
                }
            }

            progressText.textContent = `Seção ${sectionNumber} de 10`;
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

// Simulador de CI/CD Pipeline
function runPipeline() {
    const checkboxes = ['checkout', 'install', 'test', 'build', 'deploy'];
    const outputDiv = document.getElementById('pipelineLogs');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += '&gt; ' + args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = '&gt; Iniciando pipeline CI/CD...\n\n';

        let stepCount = 0;
        const totalSteps = checkboxes.length;

        checkboxes.forEach((step, index) => {
            const checkbox = document.getElementById(step);
            if (checkbox && checkbox.checked) {
                stepCount++;
                setTimeout(() => {
                    switch(step) {
                        case 'checkout':
                            console.log(`[${new Date().toLocaleTimeString()}] 🔄 Checking out código...`);
                            setTimeout(() => console.log('✅ Código baixado com sucesso'), 500);
                            break;
                        case 'install':
                            console.log(`[${new Date().toLocaleTimeString()}] 📦 Instalando dependências...`);
                            setTimeout(() => console.log('✅ Dependências instaladas (127 packages)'), 1000);
                            break;
                        case 'test':
                            console.log(`[${new Date().toLocaleTimeString()}] 🧪 Executando testes...`);
                            setTimeout(() => console.log('✅ Todos os testes passaram (42/42)'), 800);
                            break;
                        case 'build':
                            console.log(`[${new Date().toLocaleTimeString()}] 🔨 Fazendo build da aplicação...`);
                            setTimeout(() => console.log('✅ Build concluído (dist/bundle.js criado)'), 1200);
                            break;
                        case 'deploy':
                            console.log(`[${new Date().toLocaleTimeString()}] 🚀 Fazendo deploy...`);
                            setTimeout(() => console.log('✅ Deploy realizado com sucesso!'), 1000);
                            break;
                    }
                }, index * 1500);
            }
        });

        if (stepCount === 0) {
            console.log('❌ Selecione pelo menos um passo do pipeline!');
            return;
        }

        // Resumo final
        setTimeout(() => {
            console.log(`\n🎉 Pipeline concluído! ${stepCount}/${totalSteps} passos executados.`);
        }, checkboxes.length * 1500 + 500);

    } catch (error) {
        console.log(`❌ Erro no pipeline: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}

// Simulador de Docker Commands
function runDockerCommand() {
    const command = document.getElementById('dockerCommand').value;
    const outputDiv = document.getElementById('dockerOutput');

    // Salvar console.log original
    const originalConsoleLog = console.log;

    // Redirecionar console.log para a div
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        outputDiv.innerHTML += args.join(' ') + '\n';
        outputDiv.scrollTop = outputDiv.scrollHeight;
    };

    try {
        outputDiv.innerHTML = `> ${command}\n`;

        setTimeout(() => {
            switch(command) {
                case 'docker build -t myapp .':
                    console.log('Sending build context to Docker daemon  2.048kB');
                    console.log('Step 1/4 : FROM node:18-alpine');
                    console.log(' ---> a1b2c3d4e5f6');
                    console.log('Step 2/4 : WORKDIR /app');
                    console.log(' ---> Running in abc123def456');
                    console.log('Step 3/4 : COPY package*.json ./');
                    console.log(' ---> 987654321fed');
                    console.log('Step 4/4 : RUN npm ci');
                    console.log(' ---> cbazyx987wvu');
                    console.log('Successfully built a1b2c3d4e5f6');
                    console.log('Successfully tagged myapp:latest');
                    break;

                case 'docker run -p 3000:3000 myapp':
                    console.log('a1b2c3d4e5f6: Pull complete');
                    console.log('Digest: sha256:1234567890abcdef...');
                    console.log('Status: Downloaded newer image for myapp:latest');
                    console.log('myapp:latest');
                    console.log('');
                    console.log('> Servidor iniciado na porta 3000');
                    console.log('> Container ID: abc123def456');
                    break;

                case 'docker ps':
                    console.log('CONTAINER ID   IMAGE     COMMAND       CREATED        STATUS        PORTS                    NAMES');
                    console.log('abc123def456   myapp     "npm start"   2 minutes ago  Up 2 minutes  0.0.0.0:3000->3000/tcp   myapp-container');
                    break;

                case 'docker logs container_id':
                    console.log('> Server listening on port 3000');
                    console.log('> Connected to database');
                    console.log('> API endpoints loaded');
                    console.log('> Application started successfully');
                    break;

                case 'docker exec -it container bash':
                    console.log('root@abc123def456:/app# ls -la');
                    console.log('total 24');
                    console.log('drwxr-xr-x 1 root root 4096 Jan 15 10:30 .');
                    console.log('drwxr-xr-x 1 root root 4096 Jan 15 10:30 ..');
                    console.log('-rw-r--r-- 1 root root  234 Jan 15 10:30 package.json');
                    console.log('-rw-r--r-- 1 root root 2341 Jan 15 10:30 server.js');
                    console.log('drwxr-xr-x 1 root root 4096 Jan 15 10:30 node_modules');
                    console.log('root@abc123def456:/app# ');
                    break;

                case 'docker-compose up -d':
                    console.log('Creating network "myapp_default" with the default driver');
                    console.log('Creating myapp_db_1 ... done');
                    console.log('Creating myapp_app_1 ... done');
                    console.log('Attaching to myapp_db_1, myapp_app_1');
                    console.log('db_1  | PostgreSQL init process complete');
                    console.log('db_1  | waiting for server to start...');
                    console.log('app_1 | Server listening on port 3000');
                    console.log('app_1 | Database connected successfully');
                    break;
            }
        }, 500);

    } catch (error) {
        console.log(`Erro: ${error.message}`);
    } finally {
        // Restaurar console.log original
        console.log = originalConsoleLog;
    }
}
