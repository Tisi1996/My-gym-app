// Iron Myth - Gym Companion App
// Main JavaScript file for handling all interactions and navigation

// App State Management
class AppState {
    constructor() {
        this.currentTab = 'home';
        this.user = {
            level: 7,
            xp: 1750,
            xpToNext: 2300,
            currentTitle: 'The Iron Poet',
            streak: 5
        };
        this.programs = [
            {
                id: 'strength',
                name: 'Strength Foundation',
                days: 3,
                level: 'Beginner',
                description: 'Build a solid foundation with compound movements',
                image: 'https://kimi-web-img.moonshot.cn/img/www.garagegymreviews.com/67335108cf1c239e013475d5f4282f37c407256c.jpg'
            },
            {
                id: 'ppl',
                name: 'Push Pull Legs',
                days: 6,
                level: 'Intermediate',
                description: 'Classic split for optimal muscle development',
                image: 'https://kimi-web-img.moonshot.cn/img/ohioathleticperformance.com/4d794d04eb79f5d887b095969b7248725722d14d.jpg'
            },
            {
                id: 'powerbuilding',
                name: 'Powerbuilding',
                days: 4,
                level: 'Advanced',
                description: 'Combine strength and aesthetics',
                image: 'https://kimi-web-img.moonshot.cn/img/www.thestrengthyard.com/f3c7ef987fe0cbe5dfd7b87f89e12cd62aa36209.jpg'
            }
        ];
        this.currentProgram = 'ppl';
        this.trainingBooks = {
            push: { sessions: 12, lastSession: '3 days ago' },
            pull: { sessions: 11, lastSession: '5 days ago' },
            legs: { sessions: 10, lastSession: '1 week ago' }
        };
        this.missions = [
            {
                id: 'consistency',
                name: 'Consistency Master',
                description: 'Train 7 days in a row',
                xp: 100,
                progress: 3,
                target: 7
            },
            {
                id: 'legs',
                name: 'Leg Day Warrior',
                description: 'Complete 3 leg sessions this week',
                xp: 150,
                progress: 1,
                target: 3
            },
            {
                id: 'volume',
                name: 'Volume Beast',
                description: 'Lift 10,000 kg total this week',
                xp: 200,
                progress: 7600,
                target: 10000
            }
        ];
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.initializeCharts();
        this.startAnimations();
    }

    loadFromStorage() {
        // Load user data from localStorage
        const savedUser = localStorage.getItem('ironMythUser');
        if (savedUser) {
            this.user = { ...this.user, ...JSON.parse(savedUser) };
        }
        
        // Load user programs
        this.loadUserPrograms();
    }
    
    loadUserPrograms() {
        const savedPrograms = localStorage.getItem('ironMythPrograms');
        if (savedPrograms) {
            const userPrograms = JSON.parse(savedPrograms);
            this.displayUserPrograms(userPrograms);
        }
        
        // Load training books
        this.loadTrainingBooks();
    }
    
    loadTrainingBooks() {
        const trainingBooks = JSON.parse(localStorage.getItem('ironMythTrainingBooks') || '{}');
        this.displayTrainingBooks(trainingBooks);
    }
    
    displayTrainingBooks(books) {
        const container = document.getElementById('training-books-container');
        if (!container) return;
        
        const bookEntries = Object.entries(books);
        
        if (bookEntries.length === 0) {
            container.innerHTML = `
                <div class="card p-4 text-center text-gray-400">
                    <p>No training books yet. Create a program to get started!</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = bookEntries.map(([bookId, book]) => {
            const lastSession = book.lastSession ? this.formatLastSession(book.lastSession) : 'Never';
            const initials = book.dayName.split(' ').map(word => word[0]).join('').substring(0, 2);
            const colors = ['blue', 'green', 'red', 'yellow', 'purple', 'pink'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            return `
                <div class="card p-4 cursor-pointer" onclick="app.openTrainingBook('${bookId}')">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center">
                            <div class="w-12 h-12 bg-${color}-600 rounded-lg flex items-center justify-center mr-4">
                                <span class="text-white font-bold">${initials}</span>
                            </div>
                            <div>
                                <h3 class="font-semibold">${book.dayName}</h3>
                                <p class="text-sm text-gray-400">${book.sessions} sessions logged</p>
                                <p class="text-xs text-gray-500">${book.programName}</p>
                            </div>
                        </div>
                        <div class="text-right">
                            <div class="text-sm text-gray-400">Last:</div>
                            <div class="text-sm">${lastSession}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    formatLastSession(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return `${Math.floor(diffDays / 30)} months ago`;
    }
    
    displayUserPrograms(programs) {
        const container = document.getElementById('user-programs');
        if (!container) return;
        
        if (programs.length === 0) {
            container.innerHTML = `
                <div class="card p-4 text-center text-gray-400">
                    <p>No custom programs yet. Create your first program!</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = programs.map(program => `
            <div class="program-card">
                <div class="p-4">
                    <h3 class="font-semibold mb-1">${program.name}</h3>
                    <p class="text-sm text-gray-400 mb-2">${program.days} days/week • ${program.level}</p>
                    <p class="text-sm mb-3">${program.description || 'Custom training program'}</p>
                    <div class="flex gap-2">
                        <button class="btn-primary flex-1" onclick="app.selectProgram('${program.id}')">Select</button>
                        <button class="bg-gray-700 px-4 py-2 rounded-lg text-sm" onclick="app.viewProgram('${program.id}')">View</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    saveToStorage() {
        // Save user data to localStorage
        localStorage.setItem('ironMythUser', JSON.stringify(this.user));
    }

    setupEventListeners() {
        // Navigation tab switching
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = item.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Floating Action Button
        const fab = document.querySelector('.fab');
        if (fab) {
            fab.addEventListener('click', () => this.startSession());
        }
    }

    switchTab(tabName) {
        // Update active tab
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');

        this.currentTab = tabName;

        // Trigger tab-specific animations
        this.animateTabContent(tabName);
    }

    animateTabContent(tabName) {
        // Animate content based on tab
        switch(tabName) {
            case 'home':
                this.animateXPBar();
                break;
            case 'motivation':
                this.animateCharts();
                break;
            case 'gamification':
                this.animateMissions();
                break;
        }
    }

    animateXPBar() {
        const xpBar = document.querySelector('.xp-bar');
        if (xpBar) {
            anime({
                targets: xpBar,
                width: `${(this.user.xp / this.user.xpToNext) * 100}%`,
                duration: 1000,
                easing: 'easeOutQuart'
            });
        }
    }

    animateMissions() {
        const missionCards = document.querySelectorAll('.mission-card');
        anime({
            targets: missionCards,
            translateX: [-50, 0],
            opacity: [0, 1],
            duration: 600,
            delay: anime.stagger(100),
            easing: 'easeOutQuart'
        });
    }

    startSession() {
        // Show session start confirmation
        this.showSessionModal();
    }

    showSessionModal() {
        // Create modal for session start
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-gray-900 rounded-lg p-6 m-4 max-w-sm w-full">
                <h3 class="text-xl font-bold mb-4">Start Training Session</h3>
                <p class="text-gray-300 mb-6">Ready to log your workout?</p>
                <div class="space-y-3">
                    <button class="btn-primary w-full" onclick="app.goToSession()">
                        Start Push Day Session
                    </button>
                    <button class="bg-gray-700 w-full py-3 rounded-lg" onclick="app.closeModal()">
                        Cancel
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Animate modal in
        anime({
            targets: modal,
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }

    closeModal() {
        const modal = document.querySelector('.fixed.inset-0');
        if (modal) {
            anime({
                targets: modal,
                opacity: [1, 0],
                duration: 300,
                easing: 'easeOutQuart',
                complete: () => modal.remove()
            });
        }
    }

    goToSession() {
        // Navigate to session page
        window.location.href = 'session.html';
    }

    selectProgram(programId) {
        // Check if it's a pre-made program
        const premadeProgram = this.programs.find(p => p.id === programId);
        if (premadeProgram) {
            this.currentProgram = programId;
            this.showNotification(`Selected: ${premadeProgram.name}`, 'success');
            this.saveToStorage();
            return;
        }
        
        // Check if it's a user-created program
        const userPrograms = JSON.parse(localStorage.getItem('ironMythPrograms') || '[]');
        const userProgram = userPrograms.find(p => p.id === programId);
        if (userProgram) {
            // Set as active program
            const programs = userPrograms.map(p => ({
                ...p,
                isActive: p.id === programId
            }));
            localStorage.setItem('ironMythPrograms', JSON.stringify(programs));
            
            this.currentProgram = programId;
            this.showNotification(`Selected: ${userProgram.name}`, 'success');
            this.saveToStorage();
            
            // Update home screen
            this.updateHomeScreen(userProgram);
        }
    }
    
    updateHomeScreen(program) {
        // Update today's training display
        const todayElement = document.querySelector('#home-tab .bg-black');
        if (todayElement) {
            const firstDay = program.trainingDays[0];
            if (firstDay) {
                todayElement.innerHTML = `
                    <h3 class="font-semibold mb-2">Today's Training: ${firstDay.name}</h3>
                    <p class="text-sm text-gray-300 mb-3">Program: ${program.name}</p>
                    <button class="btn-primary w-full" onclick="startSession()">
                        Start Session
                    </button>
                `;
            }
        }
    }

    viewProgram(programId) {
        // Check if it's a pre-made program
        const premadeProgram = this.programs.find(p => p.id === programId);
        if (premadeProgram) {
            this.showProgramDetails(premadeProgram);
            return;
        }
        
        // Check if it's a user-created program
        const userPrograms = JSON.parse(localStorage.getItem('ironMythPrograms') || '[]');
        const userProgram = userPrograms.find(p => p.id === programId);
        if (userProgram) {
            this.showUserProgramDetails(userProgram);
        }
    }
    
    showUserProgramDetails(program) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        let exercisesHtml = '';
        program.trainingDays.forEach((day, index) => {
            exercisesHtml += `
                <div class="mb-4">
                    <h4 class="font-semibold text-blue-400 mb-2">Day ${index + 1}: ${day.name}</h4>
                    <div class="space-y-1">
            `;
            
            day.exercises.forEach(exercise => {
                exercisesHtml += `
                    <div class="text-sm bg-gray-800 p-2 rounded">
                        <strong>${exercise.name}</strong> - ${exercise.sets} sets × ${exercise.reps} reps
                        ${exercise.weight ? ` @ ${exercise.weight}kg` : ''}
                        ${exercise.notes ? `<br><small class="text-gray-400">${exercise.notes}</small>` : ''}
                    </div>
                `;
            });
            
            exercisesHtml += `
                    </div>
                </div>
            `;
        });
        
        modal.innerHTML = `
            <div class="bg-gray-900 rounded-lg p-6 max-w-md w-full max-h-96 overflow-y-auto">
                <h3 class="text-xl font-bold mb-4">${program.name}</h3>
                <p class="text-gray-300 mb-4">${program.description || 'Custom training program'}</p>
                <div class="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div><strong>Days:</strong> ${program.days}</div>
                    <div><strong>Level:</strong> ${program.level}</div>
                </div>
                
                <div class="mb-4">
                    <h4 class="font-semibold mb-2">Training Schedule:</h4>
                    ${exercisesHtml}
                </div>
                
                <div class="space-y-3 mt-6">
                    <button class="btn-primary w-full" onclick="app.selectProgram('${program.id}')">
                        Select Program
                    </button>
                    <button class="bg-gray-700 w-full py-3 rounded-lg" onclick="app.closeModal()">
                        Close
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        anime({
            targets: modal,
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }

    showProgramDetails(program) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-gray-900 rounded-lg p-6 m-4 max-w-md w-full max-h-96 overflow-y-auto">
                <img src="${program.image}" alt="${program.name}" class="w-full h-32 object-cover rounded-lg mb-4">
                <h3 class="text-xl font-bold mb-2">${program.name}</h3>
                <p class="text-gray-300 mb-4">${program.description}</p>
                <div class="space-y-2 mb-6">
                    <div class="flex justify-between">
                        <span class="text-gray-400">Days per week:</span>
                        <span>${program.days}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-400">Level:</span>
                        <span>${program.level}</span>
                    </div>
                </div>
                <div class="space-y-3">
                    <button class="btn-primary w-full" onclick="app.selectProgram('${program.id}')">
                        Select Program
                    </button>
                    <button class="bg-gray-700 w-full py-3 rounded-lg" onclick="app.closeModal()">
                        Close
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        anime({
            targets: modal,
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }

    openTrainingBook(bookId) {
        const trainingBooks = JSON.parse(localStorage.getItem('ironMythTrainingBooks') || '{}');
        const book = trainingBooks[bookId];
        if (book) {
            this.showTrainingBook(bookId, book);
        }
    }

    showTrainingBook(bookId, book) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        
        const lastSession = book.lastSession ? this.formatLastSession(book.lastSession) : 'Never';
        
        modal.innerHTML = `
            <div class="bg-gray-900 rounded-lg p-6 m-4 max-w-md w-full max-h-96 overflow-y-auto">
                <h3 class="text-xl font-bold mb-4">${book.dayName} Book</h3>
                <div class="space-y-4 mb-6">
                    <div class="text-center">
                        <div class="text-3xl font-bold text-blue-400">${book.sessions}</div>
                        <div class="text-sm text-gray-400">Total Sessions</div>
                    </div>
                    <div class="text-center">
                        <div class="text-sm text-gray-400">Last Session:</div>
                        <div class="font-medium">${lastSession}</div>
                    </div>
                    <div class="text-center">
                        <div class="text-sm text-gray-400">Total Volume:</div>
                        <div class="font-medium">${book.totalVolume.toLocaleString()} kg</div>
                    </div>
                </div>
                <div class="space-y-3">
                    <button class="btn-primary w-full" onclick="app.startBookSession('${bookId}')">
                        Start ${book.dayName} Session
                    </button>
                    <button class="bg-gray-700 w-full py-3 rounded-lg" onclick="app.closeModal()">
                        Close
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        anime({
            targets: modal,
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }

    startBookSession(bookId) {
        this.closeModal();
        // Store the selected book ID for the session page
        localStorage.setItem('selectedTrainingBook', bookId);
        this.goToSession();
    }

    showProgramBuilder() {
        window.location.href = 'program-builder.html?mode=ai';
    }

    showManualBuilder() {
        window.location.href = 'program-builder.html?mode=manual';
    }

    exportData() {
        const data = {
            user: this.user,
            programs: this.programs,
            trainingBooks: this.trainingBooks,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'iron-myth-backup.json';
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('Backup downloaded!', 'success');
    }

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        if (data.user && data.programs) {
                            this.user = data.user;
                            this.programs = data.programs;
                            this.trainingBooks = data.trainingBooks;
                            this.saveToStorage();
                            this.showNotification('Backup restored successfully!', 'success');
                            location.reload();
                        } else {
                            this.showNotification('Invalid backup file', 'error');
                        }
                    } catch (error) {
                        this.showNotification('Error reading backup file', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg z-50 ${
            type === 'success' ? 'bg-green-600' : 
            type === 'error' ? 'bg-red-600' : 'bg-blue-600'
        }`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        anime({
            targets: notification,
            translateX: [100, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
        
        setTimeout(() => {
            anime({
                targets: notific