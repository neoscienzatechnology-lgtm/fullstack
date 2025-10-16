// Sistema de Exercícios Práticos
document.addEventListener('DOMContentLoaded', () => {
    // Sistema de gamificação
    class ExerciseManager {
        constructor() {
            this.exercises = this.loadExercises();
            this.stats = this.loadStats();
            this.init();
        }

        loadExercises() {
            return {
                1: { id: 1, title: 'Olá Mundo!', difficulty: 'easy', points: 50, completed: true },
                2: { id: 2, title: 'Calculadora Básica', difficulty: 'easy', points: 100, completed: false, progress: 2, total: 4 },
                3: { id: 3, title: 'Verificador de Palíndromo', difficulty: 'medium', points: 100, completed: false },
                4: { id: 4, title: 'Gerador de Senhas', difficulty: 'medium', points: 150, completed: false },
                5: { id: 5, title: 'Lista de Tarefas', difficulty: 'hard', points: 300, completed: false },
                6: { id: 6, title: 'Jogo da Velha', difficulty: 'hard', points: 250, completed: false }
            };
        }

        loadStats() {
            const defaultStats = {
                totalPoints: 2450,
                completedExercises: 12,
                currentStreak: 5,
                accuracy: 60,
                achievements: ['primeiro-codigo', 'mestre-loop', 'funcao-expert', 'precisao-total']
            };

            const saved = localStorage.getItem('exercise-stats');
            return saved ? { ...defaultStats, ...JSON.parse(saved) } : defaultStats;
        }

        saveStats() {
            localStorage.setItem('exercise-stats', JSON.stringify(this.stats));
        }

        init() {
            this.updateUI();
            this.bindEvents();
            this.checkAchievements();
        }

        updateUI() {
            // Atualizar estatísticas
            this.updateStatsDisplay();

            // Atualizar cards de exercícios
            this.updateExerciseCards();

            // Atualizar conquistas
            this.updateAchievements();
        }

        updateStatsDisplay() {
            // Pontos totais
            const totalPointsEl = document.querySelector('.text-3xl.font-bold.text-green-600');
            if (totalPointsEl) totalPointsEl.textContent = this.stats.totalPoints.toLocaleString();

            // Exercícios completados
            const completedEl = document.querySelector('.text-3xl.font-bold.text-blue-600');
            if (completedEl) completedEl.textContent = this.stats.completedExercises;

            // Sequência
            const streakEl = document.querySelector('.streak-counter');
            if (streakEl) {
                streakEl.innerHTML = `<i data-lucide="flame" class="w-4 h-4 mr-1"></i>${this.stats.currentStreak} dias`;
                lucide.createIcons();
            }

            // Progresso geral (simulado)
            const progressPercent = Math.round((this.stats.completedExercises / 20) * 100);
            const progressCircle = document.querySelector('.progress-circle');
            if (progressCircle) {
                progressCircle.style.background = `conic-gradient(#3b82f6 0% ${progressPercent}%, #e2e8f0 ${progressPercent}% 100%)`;
                progressCircle.querySelector('span').textContent = progressPercent + '%';
            }
        }

        updateExerciseCards() {
            Object.values(this.exercises).forEach(exercise => {
                const card = document.querySelector(`[data-exercise-id="${exercise.id}"]`) ||
                           document.querySelector(`.exercise-card:nth-child(${exercise.id})`);

                if (card) {
                    card.classList.remove('completed', 'in-progress');

                    if (exercise.completed) {
                        card.classList.add('completed');
                    } else if (exercise.progress > 0) {
                        card.classList.add('in-progress');
                    }

                    // Atualizar progresso se existir
                    if (exercise.progress !== undefined) {
                        const progressBar = card.querySelector('.bg-gradient-to-r');
                        const progressText = card.querySelector('.font-medium');
                        if (progressBar && progressText) {
                            const percent = (exercise.progress / exercise.total) * 100;
                            progressBar.style.width = percent + '%';
                            progressText.textContent = `${exercise.progress}/${exercise.total} funções`;
                        }
                    }
                }
            });
        }

        updateAchievements() {
            const achievementContainer = document.querySelector('.flex.flex-wrap.gap-3');
            if (!achievementContainer) return;

            const achievementIcons = {
                'primeiro-codigo': 'zap',
                'mestre-loop': 'code',
                'funcao-expert': 'function-square',
                'precisao-total': 'target'
            };

            const achievementNames = {
                'primeiro-codigo': 'Primeiro Código',
                'mestre-loop': 'Mestre do Loop',
                'funcao-expert': 'Função Expert',
                'precisao-total': 'Precisão Total'
            };

            achievementContainer.innerHTML = this.stats.achievements.map(achievement => `
                <div class="achievement-badge">
                    <i data-lucide="${achievementIcons[achievement]}" class="w-4 h-4 inline mr-1"></i>
                    ${achievementNames[achievement]}
                </div>
            `).join('');

            lucide.createIcons();
        }

        completeExercise(exerciseId) {
            if (this.exercises[exerciseId] && !this.exercises[exerciseId].completed) {
                this.exercises[exerciseId].completed = true;
                this.stats.completedExercises++;
                this.stats.totalPoints += this.exercises[exerciseId].points;

                // Atualizar sequência
                this.stats.currentStreak++;

                this.saveStats();
                this.updateUI();
                this.showNotification(`Exercício completado! +${this.exercises[exerciseId].points} pontos!`, 'success');
                this.checkAchievements();
            }
        }

        checkAchievements() {
            const newAchievements = [];

            // Primeiro código
            if (this.stats.completedExercises >= 1 && !this.stats.achievements.includes('primeiro-codigo')) {
                newAchievements.push('primeiro-codigo');
            }

            // Mestre do loop
            if (this.stats.completedExercises >= 5 && !this.stats.achievements.includes('mestre-loop')) {
                newAchievements.push('mestre-loop');
            }

            // Função expert
            if (this.stats.completedExercises >= 8 && !this.stats.achievements.includes('funcao-expert')) {
                newAchievements.push('funcao-expert');
            }

            // Precisão total
            if (this.stats.accuracy >= 90 && !this.stats.achievements.includes('precisao-total')) {
                newAchievements.push('precisao-total');
            }

            newAchievements.forEach(achievement => {
                this.stats.achievements.push(achievement);
                setTimeout(() => {
                    this.showAchievementNotification(achievement);
                }, 1000);
            });

            if (newAchievements.length > 0) {
                this.saveStats();
                this.updateAchievements();
            }
        }

        showAchievementNotification(achievement) {
            const names = {
                'primeiro-codigo': 'Primeiro Código!',
                'mestre-loop': 'Mestre do Loop!',
                'funcao-expert': 'Função Expert!',
                'precisao-total': 'Precisão Total!'
            };

            this.showNotification(`🏆 Nova conquista desbloqueada: ${names[achievement]}`, 'success');
        }

        showNotification(message, type = 'info') {
            const container = document.body;
            const notification = document.createElement('div');
            notification.className = `fixed top-4 right-4 bg-white border-l-4 p-4 rounded-lg shadow-xl z-50 transform translate-x-full transition-transform duration-300 ${
                type === 'success' ? 'border-green-500 text-green-800' :
                type === 'error' ? 'border-red-500 text-red-800' :
                'border-blue-500 text-blue-800'
            }`;

            notification.innerHTML = `
                <div class="flex items-center">
                    <i data-lucide="${
                        type === 'success' ? 'check-circle' :
                        type === 'error' ? 'alert-circle' :
                        'info'
                    }" class="w-5 h-5 mr-3"></i>
                    <span class="font-medium">${message}</span>
                    <button class="ml-auto text-gray-400 hover:text-gray-600" onclick="this.parentElement.parentElement.remove()">
                        <i data-lucide="x" class="w-4 h-4"></i>
                    </button>
                </div>
            `;

            container.appendChild(notification);
            lucide.createIcons();

            setTimeout(() => {
                notification.classList.remove('translate-x-full');
            }, 100);

            setTimeout(() => {
                notification.classList.add('translate-x-full');
                setTimeout(() => notification.remove(), 300);
            }, 4000);
        }

        bindEvents() {
            // Event listeners para interações futuras
            document.addEventListener('exercise-completed', (e) => {
                this.completeExercise(e.detail.exerciseId);
            });
        }
    }

    // Inicializar sistema de exercícios
    const exerciseManager = new ExerciseManager();

    // Função global para completar exercícios (pode ser chamada de outros módulos)
    window.completeExercise = (exerciseId) => {
        exerciseManager.completeExercise(exerciseId);
    };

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

    document.querySelectorAll('.exercise-card').forEach(card => {
        observer.observe(card);
    });
});
