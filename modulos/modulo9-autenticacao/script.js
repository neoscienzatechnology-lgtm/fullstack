// Scripts para Módulo 9 - Autenticação
document.addEventListener('DOMContentLoaded', () => {
    // JWT Generator
    window.generateJWT = function() {
        const userId = document.getElementById('jwtUserId').value;
        const email = document.getElementById('jwtEmail').value;
        const secret = document.getElementById('jwtSecret').value;
        const expiry = document.getElementById('jwtExpiry').value;

        if (!userId || !email || !secret) {
            document.getElementById('jwtResult').innerHTML = '&gt; Preencha todos os campos\n';
            return;
        }

        // Simulação de JWT (não é JWT real, apenas para demonstração)
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({
            userId: parseInt(userId),
            email: email,
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (expiry === '1h' ? 3600 : expiry === '24h' ? 86400 : 604800)
        }));

        const signature = btoa('simulated-signature-' + secret);
        const token = `${header}.${payload}.${signature}`;

        document.getElementById('jwtResult').innerHTML =
            `&gt; Token JWT gerado com sucesso!\n\n&gt; Header: ${JSON.stringify(JSON.parse(atob(header)), null, 2)}\n\n&gt; Payload: ${JSON.stringify(JSON.parse(atob(payload)), null, 2)}\n\n&gt; Token completo:\n${token}\n\n&gt; Use este token no header Authorization:\n&gt; Bearer ${token}`;
    };

    // Password Hasher
    window.hashPassword = function() {
        const password = document.getElementById('passwordInput').value;

        if (!password) {
            document.getElementById('hashResult').innerHTML = '&gt; Digite uma senha primeiro\n';
            return;
        }

        // Simulação de bcrypt hash (não é hash real)
        const mockHash = `$2b$12$${btoa(password + 'salt').substring(0, 53)}`;

        document.getElementById('hashResult').innerHTML =
            `&gt; Senha original: ${document.getElementById('showPassword').checked ? password : '••••••••'}\n\n&gt; Hash bcrypt simulado:\n${mockHash}\n\n&gt; ⚠️ Este é apenas um exemplo!\n&gt; Use bcrypt ou argon2 em produção.`;
    };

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
});
