// ===== WRECK-IT RALPH TYPING GAME - MAIN GAME LOGIC =====

class TypingGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Game state
        this.gameState = 'menu'; // menu, playing, paused, gameOver
        this.score = 0;
        this.startTime = null;
        this.currentTime = 0;
        this.wordsTyped = 0;
        this.correctChars = 0;
        this.totalChars = 0;
        
        // High score system
        this.highScore = this.loadHighScore();
        this.isNewHighScore = false;
        
        // Difficulty system
        this.selectedDifficulty = 'easy';
        this.difficultySettings = {
            easy: {
                ralphDestructionInterval: 10000,    // 10 seconds
                name: 'آسان',
                icon: '😊'
            },
            medium: {
                ralphDestructionInterval: 5000,     // 5 seconds
                name: 'متوسط',
                icon: '😐'
            },
            hard: {
                ralphDestructionInterval: 3000,     // 3 seconds
                name: 'سخت',
                icon: '😤'
            }
        };
        
        // Ralph's destruction timer
        this.ralphDestructionTimer = 0;
        this.ralphDestructionInterval = this.difficultySettings[this.selectedDifficulty].ralphDestructionInterval;
        this.lastRalphDestruction = 0;
        
        // Sound manager
        this.soundManager = new SoundManager();
        
        // Game objects
        this.ralph = null;
        this.player = null;
        this.fallingLetters = [];
        this.bricks = [];
        this.particles = [];
        
        // Current word system
        this.currentWord = '';
        this.currentWordIndex = 0;
        this.typedText = '';
        
        // Stage-based word lists from main typing app
        this.stageWords = {
            
            3: ['شکم', 'کیش', 'مشت', 'کشت', 'شبنم', 'نمک', 'کمک', 'شمس', 'مشک', 'شکست', 'نشست', 'کشک', 'تشک', 'کشمش', 'کشتن', 'مکش', 'شیک', 'کشمکش', 'شکن', 'شب', 'کش', 'شک', 'تمشک', 'مشکی', 'مسکن', 'تسکین', 'مشکین', 'نشیمن', 'میکنم', 'میکنی', 'سیمکش', 'سیم', 'سمت', 'تیم', 'مست', 'بمب', 'سینی', 'نسبت', 'تنیس', 'سیب', 'مس'],
            4: ['کلام', 'مالک', 'کمال', 'شمال', 'سالک', 'کابل', 'ملک', 'ماسک', 'کلاس', 'کلمات', 'اشکال', 'لاک', 'سال', 'کالا', 'املت', 'کامل', 'شامل', 'سلام', 'کلم', 'ملس', 'اسکی', 'کلاسیک', 'مالیات', 'املاک', 'اسکلت', 'اکلیل', 'الکل', 'اشک', 'الک', 'اسکناس', 'کلاس', 'شکم', 'کیش', 'مشت', 'کشت', 'شبنم', 'نمک', 'کمک', 'شمس', 'مشک', 'شکست', 'نشست', 'کشک'],
            5: ['عقل', 'علم', 'عمل', 'عشق', 'قسم', 'شمع', 'عقاب', 'قلم', 'عالم', 'مقنع', 'عکس', 'عمق', 'عقلا', 'علما', 'عملا', 'عاشق',  'قسمت', 'شمعک', 'عقابی', 'قلمی', 'عالمی', 'مقنعه', 'عکاس', 'عمیق', 'علاقه',  'عقعق', 'علق', 'عنق', 'کلام', 'مالک', 'کمال', 'شمال', 'سالک', 'کابل', 'ملک', 'ماسک', 'کلاس'],
            6: ['فهم', 'شفا', 'کافه', 'قله', 'هیکل', 'کشف', 'فلسفه', 'کلمه', 'ملکه', 'هاتف', 'علف', 'فهمی', 'شفاف', 'کافی', 'قلهک', 'هیکلی', 'کاشف', 'فیلسوف', 'کلمات', 'ملکوت', 'هاتفی', 'علفی', 'شقه', 'قهقهه', 'عقه', 'عقل', 'علم', 'عمل', 'عشق', 'قسم', 'شمع', 'عقاب', 'قلم', 'عالم', 'مقنع', 'عکس', 'عمق'],
            7: ['تخت', 'سخت', 'بخت', 'میخ', 'ثبت',  'نسخه', 'مثال', 'خیال', 'خیمه', 'شاخه', 'خفه', 'تخته', 'سختی', 'بختی', 'میخی', 'ثبتی',  'نسخه', 'مثالی', 'خیالی', 'خیمه', 'شاخه', 'فهم', 'شفا', 'کافه', 'قله', 'هیکل', 'کشف', 'فلسفه', 'کلمه', 'ملکه', 'هاتف', 'علف'],
            8: ['صبح', 'صحت', 'شخص', 'حصن', 'صالح', 'حاصل', 'خاص', 'فحص', 'تصحیح', 'صحیح', 'صفحه', 'صحن', 'صلح', 'صبحی', 'صحتک', 'شخصی', 'حصنی',  'حاصله', 'خاصی', 'فحصی', 'تصحیحی', 'صحیحه', 'صفحهی', 'صحنی', 'صلحی', 'بحث', 'تخت', 'سخت', 'بخت', 'میخ', 'ثبت',  'نسخه', 'مثال', 'خیال', 'خیمه', 'شاخه', 'خفه'],
            9: ['بغض', 'ضعف', 'غیبت', 'بعض', 'مبلغ', 'تضمین', 'غصب', 'باغ', 'تیغ',  'شخص', 'غیض', 'بغضی', 'ضعفی', 'غیبتی', 'بعضی', 'مبلغی', 'تضمینی', 'باغی', 'تیغی',  'شخصی', 'غیضی', 'صبح', 'صحت', 'شخص', 'حصن', 'صالح', 'حاصل', 'خاص', 'فحص', 'تصحیح', 'صحیح', 'صفحه', 'صحن', 'صلح'],
            10: ['درس', 'درخت', 'سرد', 'خبر', 'دفتر', 'خرید', 'غرب', 'شخصیت', 'قدرت', 'برق', 'دریا', 'مادر', 'برادر', 'درسی', 'درختی', 'سردی', 'خبری', 'دفتری', 'خریدی', 'غربی', 'شخصیتی', 'قدرتی', 'برقی', 'دریایی', 'مادری', 'برادری', 'بغض', 'ضعف', 'غیبت', 'بعض', 'مبلغ', 'تضمین', 'غصب', 'باغ', 'تیغ', 'شیخ', 'شخص', 'غیض'],
            11: ['وزن', 'زود', 'رویا', 'ورزش', 'موزون', 'زانو', 'روز', 'وزیر', 'زبان', 'موزه', 'زور', 'وزنی', 'زودی', 'رویایی', 'ورزشی', 'موزونی', 'زانویی', 'روزی', 'وزیری', 'زبانی', 'موزهای', 'زوری', 'درس', 'درخت', 'سرد', 'خبر', 'دفتر', 'خرید', 'غرب', 'شخصیت', 'قدرت', 'برق', 'دریا', 'مادر', 'برادر'],
            12: ['طور', 'وطن', 'خطوط', 'وسط', 'طول', 'شرط', 'طوطی', 'سطل', 'طناب', 'قطار', 'خیاط', 'طوری', 'وطنی', 'خطوطی', 'وسطی', 'طولی', 'شرطی', 'طوطیی', 'سطلی', 'طنابی', 'قطاری', 'خیاطی', 'وزن', 'زود', 'رویا', 'ورزش', 'موزون', 'زانو', 'روز', 'وزیر', 'زبان', 'موزه', 'زور'],
            13: ['ظرف', 'نظر', 'حفظ', 'لحظه', 'نظم', 'ظاهر', 'حافظ', 'نظافت', 'منتظر', 'خداحافظی', 'ظرفی', 'نظری', 'حفظی', 'لحظهای', 'نظمی', 'ظاهری', 'حافظی', 'نظافتی', 'منتظری', 'خداحافظ', 'طور', 'وطن', 'خطوط', 'وسط', 'طول', 'شرط', 'طوطی', 'سطل', 'طناب', 'قطار', 'خیاط'],
            14: ['عجیب', 'برج', 'جنس', 'مجلس', 'خارج', 'جدی', 'صبحانه', 'نتیجه', 'جام', 'برنج', 'جوراب', 'جراح', 'عجیبی', 'برجی',  'مجلسی', 'خارجی', 'جدیی', 'صبحانهای', 'نتیجهی', 'جامی', 'برنجی', 'جورابی', 'جراحی', 'ظرف', 'نظر', 'حفظ', 'لحظه', 'نظم', 'ظاهر', 'حافظ', 'نظافت', 'منتظر', 'خداحافظی'],
            15: ['پدر', 'پنج', 'ذات', 'لذت', 'پذیرش', 'پرواز', 'پنجره', 'پاییز', 'پیاز', 'ذرت', 'پزشک', 'پدری', 'پنجی', 'ذاتی', 'لذتی', 'پذیرشی', 'پروازی', 'پنجرهای', 'پاییزی', 'پیازی', 'ذرتی', 'پزشکی', 'عجیب', 'برج', 'جنس', 'مجلس', 'خارج', 'جدی', 'صبحانه', 'نتیجه', 'جام', 'برنج', 'جوراب', 'جراح'],
            16: ['چشم', 'گوش', 'کوچک', 'چراغ', 'گرگ', 'گنج', 'پیچ', 'گچ', 'چگونه', 'چابک', 'گردش', 'گفتگو', 'چوپان', 'گوسفند', 'چشمی', 'گوشی', 'کوچکی', 'چراغی', 'گرگی', 'گنجی', 'پیچی', 'گچی', 'چگونگی', 'چابکی', 'گردشی', 'گفتگویی', 'چوپانی', 'گوسفندی', 'پدر', 'پنج', 'ذات', 'لذت', 'پذیرش', 'پرواز', 'پنجره', 'پاییز', 'پیاز', 'ذرت', 'پزشک']
        };

        // Generate word lists based on difficulty
        this.wordLists = this.generateWordListsByDifficulty();
        
        this.currentDifficulty = 'mixed';
        // Create mixed word pool with balanced distribution
        this.availableWords = [
            ...this.wordLists.easy,
            ...this.wordLists.easy,      // Double easy words for balance
            ...this.wordLists.medium,
            ...this.wordLists.hard
        ];
        
        // Game settings
        this.settings = {
            ralphSpeed: 2,
            letterFallSpeed: 3,
            brickRepairSpeed: 1,
            maxFallingLetters: 5,
            gameWidth: 800,
            gameHeight: 450
        };
        
        // Initialize game
        this.init();
    }
    
    generateWordListsByDifficulty() {
        return {
            easy: [
                ...this.stageWords[3], // مرحله 4
                ...this.stageWords[4], // مرحله 5
                ...this.stageWords[5], // مرحله 6
                ...this.stageWords[6], // مرحله 7
                ...this.stageWords[7]  // مرحله 8
            ],
            medium: [
                ...this.stageWords[3], // مرحله 4
                ...this.stageWords[4], // مرحله 5
                ...this.stageWords[5], // مرحله 6
                ...this.stageWords[6], // مرحله 7
                ...this.stageWords[7], // مرحله 8
                ...this.stageWords[8], // مرحله 9
                ...this.stageWords[9], // مرحله 10
                ...this.stageWords[10], // مرحله 11
                ...this.stageWords[11]  // مرحله 12
            ],
            hard: [
                ...this.stageWords[3], // مرحله 4
                ...this.stageWords[4], // مرحله 5
                ...this.stageWords[5], // مرحله 6
                ...this.stageWords[6], // مرحله 7
                ...this.stageWords[7], // مرحله 8
                ...this.stageWords[8], // مرحله 9
                ...this.stageWords[9], // مرحله 10
                ...this.stageWords[10], // مرحله 11
                ...this.stageWords[11], // مرحله 12
                ...this.stageWords[12], // مرحله 13
                ...this.stageWords[13], // مرحله 14
                ...this.stageWords[14]  // مرحله 15
            ]
        };
    }
    
    init() {
        this.setupCanvas();
        this.setupEventListeners();
        this.setupGameObjects();
        this.loadAssets();
        this.startGameLoop();
    }
    
    setupCanvas() {
        // Set canvas size
        this.canvas.width = this.settings.gameWidth;
        this.canvas.height = this.settings.gameHeight;
        
        // Set pixel perfect rendering
        this.ctx.imageSmoothingEnabled = false;
        this.ctx.webkitImageSmoothingEnabled = false;
        this.ctx.mozImageSmoothingEnabled = false;
        this.ctx.msImageSmoothingEnabled = false;
    }
    
    setupEventListeners() {
        // Game control buttons
        document.getElementById('startBtn').addEventListener('click', () => this.startGameWithCountdown());
        document.getElementById('pauseBtn').addEventListener('click', () => this.pauseGame());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
        document.getElementById('backBtn').addEventListener('click', () => this.goBack());
        
        // Difficulty selection buttons
        document.getElementById('easyBtn').addEventListener('click', () => this.setDifficulty('easy'));
        document.getElementById('mediumBtn').addEventListener('click', () => this.setDifficulty('medium'));
        document.getElementById('hardBtn').addEventListener('click', () => this.setDifficulty('hard'));
        
        // Confirm difficulty button
        document.getElementById('confirmDifficultyBtn').addEventListener('click', () => this.confirmDifficulty());
        
        // Modal buttons
        document.getElementById('playAgainBtn').addEventListener('click', () => this.restartGame());
        document.getElementById('saveScoreBtn').addEventListener('click', () => this.saveScore());
        document.getElementById('closeModalBtn').addEventListener('click', () => this.closeModal());
        
        // Instructions modal buttons
        document.getElementById('showInstructionsBtn').addEventListener('click', () => this.showInstructions());
        document.getElementById('closeInstructionsBtn').addEventListener('click', () => this.hideInstructions());
        
        // Typing input
        const typingInput = document.getElementById('typingInput');
        typingInput.addEventListener('input', (e) => this.handleTyping(e));
        typingInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
        
        // Prevent context menu on canvas
        this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    
    setupGameObjects() {
        // Initialize Ralph (will be created in ralph.js)
        this.ralph = new Ralph(this.canvas.width / 2, this.canvas.height - 200);
        
        // Initialize Player (will be created in player.js)
        this.player = new Player(this.canvas.width / 2, this.canvas.height - 100);
        
        // Initialize bricks (house structure)
        this.initializeBricks();
        
        // Set first word
        this.setNewWord();
    }
    
    initializeBricks() {
        this.bricks = [];
        const brickWidth = 40;
        const brickHeight = 20;
        const houseWidth = 400;
        const houseHeight = 300;
        const startX = (this.canvas.width - houseWidth) / 2;
        const startY = this.canvas.height - houseHeight - 50;
        
        // Create house structure with bricks
        for (let row = 0; row < Math.floor(houseHeight / brickHeight); row++) {
            for (let col = 0; col < Math.floor(houseWidth / brickWidth); col++) {
                // Skip some bricks to create door and windows
                if (this.shouldSkipBrick(row, col, Math.floor(houseWidth / brickWidth), Math.floor(houseHeight / brickHeight))) {
                    continue;
                }
                
                this.bricks.push({
                    x: startX + col * brickWidth,
                    y: startY + row * brickHeight,
                    width: brickWidth,
                    height: brickHeight,
                    health: 100,
                    maxHealth: 100,
                    color: this.getBrickColor(row, col),
                    isDestroyed: false
                });
            }
        }
        
        // Start with 4 broken bricks
        this.breakInitialBricks();
    }
    
    breakInitialBricks() {
        // Randomly select 4 bricks to break at the start
        const availableBricks = this.bricks.filter(brick => !brick.isDestroyed);
        const bricksToBreak = 4;
        
        for (let i = 0; i < bricksToBreak && availableBricks.length > 0; i++) {
            const randomIndex = Math.floor(Math.random() * availableBricks.length);
            const brickToBreak = availableBricks[randomIndex];
            brickToBreak.isDestroyed = true;
            brickToBreak.health = 0;
            
            // Remove from available bricks
            availableBricks.splice(randomIndex, 1);
        }
    }
    
    shouldSkipBrick(row, col, totalCols, totalRows) {
        // Create door (bottom center)
        if (row >= totalRows - 4 && col >= Math.floor(totalCols / 2) - 1 && col <= Math.floor(totalCols / 2) + 1) {
            return true;
        }
        
        // Create windows
        if (row >= 3 && row <= 5) {
            // Left window
            if (col >= 2 && col <= 4) return true;
            // Right window
            if (col >= totalCols - 5 && col <= totalCols - 3) return true;
        }
        
        return false;
    }
    
    getBrickColor(row, col) {
        const colors = ['#8B4513', '#A0522D', '#CD853F', '#DEB887'];
        return colors[(row + col) % colors.length];
    }
    
    loadAssets() {
        // In a real implementation, you would load sprite images here
        // For now, we'll use canvas drawing for pixel art
        console.log('Assets loaded (using canvas drawing)');
    }
    
    startGame() {
        this.gameState = 'playing';
        this.startTime = Date.now();
        this.lastRalphDestruction = Date.now();
        this.score = 0;
        this.wordsTyped = 0;
        this.correctChars = 0;
        this.totalChars = 0;
        
        // Reset bricks and break initial 4
        this.initializeBricks();
        
        // Update UI
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        document.getElementById('restartBtn').disabled = false;
        document.getElementById('typingInput').focus();
        
        // Start Ralph's destruction
        this.ralph.startDestroying();
        
        // Start background music
        this.soundManager.playBackgroundMusic();
        
        console.log('Game started!');
    }
    
    showInstructions() {
        // Show instructions modal
        document.getElementById('instructionsModal').classList.remove('hidden');
    }
    
    hideInstructions() {
        // Hide instructions modal
        document.getElementById('instructionsModal').classList.add('hidden');
    }
    
    pauseGame() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
            document.getElementById('pauseBtn').textContent = '▶️ ادامه';
            // Stop background music when paused
            this.soundManager.stopBackgroundMusic();
        } else if (this.gameState === 'paused') {
            this.gameState = 'playing';
            document.getElementById('pauseBtn').textContent = '⏸️ توقف';
            document.getElementById('typingInput').focus();
            // Resume background music when unpaused
            this.soundManager.playBackgroundMusic();
        }
    }
    
    restartGame() {
        this.gameState = 'menu';
        this.score = 0;
        this.startTime = null;
        this.currentTime = 0;
        this.wordsTyped = 0;
        this.correctChars = 0;
        this.totalChars = 0;
        this.typedText = '';
        
        // Reset game objects
        this.fallingLetters = [];
        this.particles = [];
        this.initializeBricks();
        this.ralph.reset();
        this.player.reset();
        this.setNewWord();
        
        // Update UI
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
        document.getElementById('restartBtn').disabled = true;
        document.getElementById('pauseBtn').textContent = '⏸️ توقف';
        document.getElementById('typingInput').value = '';
        document.getElementById('typingInput').blur();
        
        // Show difficulty selection and hide game elements
        document.querySelector('.difficulty-selection').classList.remove('hidden');
        document.querySelector('.game-canvas-container').classList.add('hidden');
        document.querySelector('.game-controls').classList.add('hidden');
        
        // Close modal if open
        this.closeModal();
        
        // Update stats display
        this.updateStatsDisplay();
        
        console.log('Game restarted!');
    }
    
    goBack() {
        // Navigate back to main app (will be implemented when integrating)
        navigateToPage('../stages.html');
    }
    
    setDifficulty(difficulty) {
        // Only allow difficulty change when game is not playing
        if (this.gameState === 'playing') {
            return;
        }
        
        this.selectedDifficulty = difficulty;
        this.currentDifficulty = difficulty;
        this.ralphDestructionInterval = this.difficultySettings[difficulty].ralphDestructionInterval;
        
        // Update available words based on difficulty
        this.updateWordsForDifficulty(difficulty);
        
        // Update UI - remove active class from all buttons
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to selected button
        const selectedBtn = document.getElementById(difficulty + 'Btn');
        if (selectedBtn) {
            selectedBtn.classList.add('active');
        }
        
        console.log('Difficulty set to:', difficulty, 'Words available:', this.availableWords.length, 'Interval:', this.ralphDestructionInterval);
    }
    
    updateWordsForDifficulty(difficulty) {
        // Update available words based on selected difficulty
        if (difficulty === 'easy') {
            this.availableWords = [...this.wordLists.easy];
        } else if (difficulty === 'medium') {
            this.availableWords = [...this.wordLists.medium];
        } else if (difficulty === 'hard') {
            this.availableWords = [...this.wordLists.hard];
        } else {
            // Mixed difficulty (default)
            this.availableWords = [
                ...this.wordLists.easy,
                ...this.wordLists.easy,      // Double easy words for balance
                ...this.wordLists.medium,
                ...this.wordLists.hard
            ];
        }
        
        // Shuffle the words for variety
        this.shuffleArray(this.availableWords);
    }
    
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    
    confirmDifficulty() {
        // Hide difficulty selection
        document.querySelector('.difficulty-selection').classList.add('hidden');
        
        // Show game canvas and controls
        document.querySelector('.game-canvas-container').classList.remove('hidden');
        document.querySelector('.game-controls').classList.remove('hidden');
        
        // Focus on typing input
        const typingInput = document.getElementById('typingInput');
        if (typingInput) {
            typingInput.focus();
        }
        
        console.log('Difficulty confirmed:', this.selectedDifficulty);
    }
    
    startGameWithCountdown() {
        // Show countdown overlay
        this.showCountdown();
    }
    
    showCountdown() {
        // Create countdown overlay if it doesn't exist
        let countdownOverlay = document.getElementById('countdownOverlay');
        if (!countdownOverlay) {
            countdownOverlay = document.createElement('div');
            countdownOverlay.id = 'countdownOverlay';
            countdownOverlay.className = 'countdown-overlay';
            document.body.appendChild(countdownOverlay);
        }
        
        // Show the overlay
        countdownOverlay.classList.remove('hidden');
        
        let count = 5;
        const updateCountdown = () => {
            if (count > 0) {
                countdownOverlay.innerHTML = `
                    <div class="countdown-content">
                        <h2 class="countdown-title">آماده باشید!</h2>
                        <div class="countdown-number">${count}</div>
                        <p class="countdown-text">بازی در ${count} ثانیه شروع می‌شود</p>
                    </div>
                `;
                count--;
                setTimeout(updateCountdown, 1000);
            } else {
                countdownOverlay.innerHTML = `
                    <div class="countdown-content">
                        <h2 class="countdown-title">شروع!</h2>
                        <div class="countdown-number">🎮</div>
                    </div>
                `;
                setTimeout(() => {
                    countdownOverlay.classList.add('hidden');
                    this.startGame();
                }, 500);
            }
        };
        
        updateCountdown();
    }
    
    setNewWord() {
        if (this.availableWords.length === 0) {
            // Refill mixed word list
            this.refillWordList();
        }
        
        const randomIndex = Math.floor(Math.random() * this.availableWords.length);
        this.currentWord = this.availableWords.splice(randomIndex, 1)[0];
        this.currentWordIndex = 0;
        this.typedText = '';
        
        // Update UI
        document.getElementById('currentWord').textContent = this.currentWord;
        document.getElementById('wordProgress').style.width = '0%';
        document.getElementById('typingInput').value = '';
        
        console.log('New word:', this.currentWord);
    }
    
    refillWordList() {
        // Refill with mixed difficulty words, maintaining balance
        this.availableWords = [
            ...this.wordLists.easy,
            ...this.wordLists.easy,      // Double easy words for balance
            ...this.wordLists.medium,
            ...this.wordLists.hard
        ];
        
        // Shuffle the array for better randomness
        for (let i = this.availableWords.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.availableWords[i], this.availableWords[j]] = [this.availableWords[j], this.availableWords[i]];
        }
        
        console.log('Word list refilled with mixed difficulty words');
    }
    
    increaseDifficulty() {
        // Gradually increase game speed instead of changing word difficulty
        this.settings.ralphSpeed += 0.3;
        this.settings.letterFallSpeed += 0.3;
        
        console.log('Game speed increased. Ralph speed:', this.settings.ralphSpeed, 'Letter speed:', this.settings.letterFallSpeed);
    }
    
    handleTyping(event) {
        if (this.gameState !== 'playing') return;
        
        const input = event.target.value;
        this.typedText = input;
        this.totalChars++;
        
        // Check if typing is correct
        const isCorrect = this.currentWord.startsWith(input);
        const feedback = document.getElementById('typingFeedback');
        
        if (isCorrect) {
            this.correctChars++;
            feedback.textContent = '✓ Correct';
            feedback.className = 'typing-feedback correct';
            
            // Update progress bar
            const progress = (input.length / this.currentWord.length) * 100;
            document.getElementById('wordProgress').style.width = progress + '%';
            
            // Check if word is complete
            if (input === this.currentWord) {
                this.completeWord();
                // Play success sound for completed word
                this.soundManager.playSuccess();
                // Clear input and move to next word immediately
                event.target.value = '';
                this.typedText = '';
            }
        } else {
            feedback.textContent = '✗ Incorrect';
            feedback.className = 'typing-feedback incorrect';
            // Play error sound for incorrect typing
            this.soundManager.playError();
        }
    }
    
    handleKeyDown(event) {
        if (this.gameState !== 'playing') return;
        
        // Handle Enter key for word completion
        if (event.key === 'Enter' && this.typedText === this.currentWord) {
            this.completeWord();
        }
        
        // Handle Escape key for pause
        if (event.key === 'Escape') {
            this.pauseGame();
        }
    }
    
    completeWord() {
        this.wordsTyped++;
        this.score += this.currentWord.length * 10;
        
        // Repair bricks
        this.repairBricks();
        
        // Create success particles
        this.createSuccessParticles();
        
        // Set new word
        this.setNewWord();
        
        // Check win condition
        this.checkWinCondition();
        
        console.log('Word completed:', this.currentWord, 'Score:', this.score);
    }
    
    repairBricks() {
        // Find destroyed bricks first, then damaged bricks
        const destroyedBricks = this.bricks.filter(brick => brick.isDestroyed);
        const damagedBricks = this.bricks.filter(brick => brick.health < brick.maxHealth && !brick.isDestroyed);
        
        // Prioritize repairing destroyed bricks
        if (destroyedBricks.length > 0) {
            const brickToRepair = destroyedBricks[Math.floor(Math.random() * destroyedBricks.length)];
            brickToRepair.isDestroyed = false;
            brickToRepair.health = brickToRepair.maxHealth;
            
            // Visual feedback for repair
            this.createRepairParticles(brickToRepair.x + brickToRepair.width / 2, brickToRepair.y + brickToRepair.height / 2);
        } else if (damagedBricks.length > 0) {
            const brickToRepair = damagedBricks[Math.floor(Math.random() * damagedBricks.length)];
            brickToRepair.health = Math.min(brickToRepair.maxHealth, brickToRepair.health + 25);
            
            // Visual feedback for repair
            this.createRepairParticles(brickToRepair.x + brickToRepair.width / 2, brickToRepair.y + brickToRepair.height / 2);
        }
    }
    
    createSuccessParticles() {
        const playerX = this.player.x;
        const playerY = this.player.y;
        
        for (let i = 0; i < 10; i++) {
            this.particles.push({
                x: playerX + Math.random() * 40 - 20,
                y: playerY + Math.random() * 40 - 20,
                vx: Math.random() * 4 - 2,
                vy: Math.random() * 4 - 2,
                life: 30,
                maxLife: 30,
                color: '#27ae60',
                size: Math.random() * 4 + 2
            });
        }
    }
    
    createRepairParticles(x, y) {
        for (let i = 0; i < 5; i++) {
            this.particles.push({
                x: x + Math.random() * 20 - 10,
                y: y + Math.random() * 20 - 10,
                vx: Math.random() * 2 - 1,
                vy: Math.random() * 2 - 1,
                life: 20,
                maxLife: 20,
                color: '#3498db',
                size: Math.random() * 3 + 1
            });
        }
    }
    
    checkWinCondition() {
        const healthyBricks = this.bricks.filter(brick => brick.health > 50).length;
        const totalBricks = this.bricks.length;
        
        if (healthyBricks / totalBricks > 0.8) {
            // Player is winning - house is mostly repaired
            this.player.setMood('happy');
        } else if (healthyBricks / totalBricks < 0.3) {
            // Ralph is winning - house is mostly destroyed
            this.gameOver('lose');
        }
    }
    
    gameOver(result) {
        this.gameState = 'gameOver';
        
        // Stop background music
        this.soundManager.stopBackgroundMusic();
        
        // Calculate final stats
        const finalTime = (Date.now() - this.startTime) / 1000;
        const wpm = this.wordsTyped > 0 ? Math.round((this.wordsTyped / finalTime) * 60) : 0;
        const accuracy = this.totalChars > 0 ? Math.round((this.correctChars / this.totalChars) * 100) : 100;
        
        // Check for new high score
        this.isNewHighScore = this.score > this.highScore;
        if (this.isNewHighScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }
        
        // Update modal
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalWPM').textContent = wpm;
        document.getElementById('finalTime').textContent = this.formatTime(finalTime);
        document.getElementById('finalAccuracy').textContent = accuracy;
        
        // Show high score info
        const highScoreElement = document.getElementById('highScore');
        if (highScoreElement) {
            highScoreElement.textContent = this.highScore;
        }
        
        // Show new high score message if applicable
        const newHighScoreElement = document.getElementById('newHighScore');
        if (newHighScoreElement) {
            if (this.isNewHighScore) {
                newHighScoreElement.textContent = '🎉 رکورد جدید! 🎉';
                newHighScoreElement.style.display = 'block';
            } else {
                newHighScoreElement.style.display = 'none';
            }
        }
        
        // Show difficulty selection and hide game elements after game ends
        document.querySelector('.difficulty-selection').classList.remove('hidden');
        document.querySelector('.game-canvas-container').classList.add('hidden');
        document.querySelector('.game-controls').classList.add('hidden');
        
        // Show modal
        document.getElementById('gameOverModal').classList.remove('hidden');
        
        console.log('Game Over:', result, 'Final Score:', this.score, 'High Score:', this.highScore);
    }
    
    saveScore() {
        // Save score to localStorage (will integrate with main app later)
        const gameData = {
            score: this.score,
            wpm: Math.round((this.wordsTyped / ((Date.now() - this.startTime) / 1000)) * 60),
            accuracy: Math.round((this.correctChars / this.totalChars) * 100),
            time: (Date.now() - this.startTime) / 1000,
            date: new Date().toISOString()
        };
        
        const savedScores = JSON.parse(localStorage.getItem('ralphGameScores') || '[]');
        savedScores.push(gameData);
        localStorage.setItem('ralphGameScores', JSON.stringify(savedScores));
        
        alert('رکورد شما ذخیره شد!');
        console.log('Score saved:', gameData);
    }
    
    closeModal() {
        document.getElementById('gameOverModal').classList.add('hidden');
    }
    
    update() {
        if (this.gameState !== 'playing') return;
        
        // Update current time
        this.currentTime = this.startTime ? (Date.now() - this.startTime) / 1000 : 0;
        
        // Update game objects
        this.ralph.update();
        this.player.update();
        
        // Update falling letters
        this.updateFallingLetters();
        
        // Update particles
        this.updateParticles();
        
        // Update bricks (damage from Ralph)
        this.updateBricks();
        
        // Update UI
        this.updateStatsDisplay();
        
        // Check game conditions
        this.checkGameConditions();
    }
    
    updateFallingLetters() {
        // Remove old letters
        this.fallingLetters = this.fallingLetters.filter(letter => letter.y < this.canvas.height + 50);
        
        // Update existing letters
        this.fallingLetters.forEach(letter => {
            letter.y += this.settings.letterFallSpeed;
            letter.rotation += letter.rotationSpeed;
        });
        
        // Letters now come from destroyed bricks instead of Ralph's hammer
    }
    
    addFallingLetter() {
        if (this.fallingLetters.length >= this.settings.maxFallingLetters) return;
        
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const randomLetter = letters[Math.floor(Math.random() * letters.length)];
        
        this.fallingLetters.push({
            x: this.ralph.x + Math.random() * 100 - 50,
            y: this.ralph.y + 50,
            letter: randomLetter,
            rotation: 0,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            color: '#8B4513'
        });
    }

    addFallingLetterFromBrick(brickX, brickY) {
        if (this.fallingLetters.length >= this.settings.maxFallingLetters) return;
        
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const randomLetter = letters[Math.floor(Math.random() * letters.length)];
        
        // Create 2-3 letters from each destroyed brick
        const letterCount = Math.floor(Math.random() * 2) + 2;
        for (let i = 0; i < letterCount; i++) {
            this.fallingLetters.push({
                x: brickX + Math.random() * 40 - 20,
                y: brickY,
                letter: letters[Math.floor(Math.random() * letters.length)],
                rotation: 0,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                color: '#8B4513'
            });
        }
    }
    
    updateParticles() {
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life--;
            return particle.life > 0;
        });
    }
    
    updateBricks() {
        // Ralph destroys one brick every 5 seconds
        const currentTime = Date.now();
        if (this.ralph.isDestroying && currentTime - this.lastRalphDestruction >= this.ralphDestructionInterval) {
            const healthyBricks = this.bricks.filter(brick => brick.health > 0 && !brick.isDestroyed);
            if (healthyBricks.length > 0) {
                const brickToDestroy = healthyBricks[Math.floor(Math.random() * healthyBricks.length)];
                brickToDestroy.isDestroyed = true;
                brickToDestroy.health = 0;
                
                // Create destruction particles
                this.createDestructionParticles(brickToDestroy.x + brickToDestroy.width / 2, brickToDestroy.y + brickToDestroy.height / 2);
                
                // Create falling letters from the destroyed brick
                this.addFallingLetterFromBrick(brickToDestroy.x + brickToDestroy.width / 2, brickToDestroy.y + brickToDestroy.height / 2);
                
                // Reset timer
                this.lastRalphDestruction = currentTime;
                
                console.log('Ralph destroyed a brick! Remaining healthy bricks:', healthyBricks.length - 1);
            }
        }
    }
    
    createDestructionParticles(x, y) {
        for (let i = 0; i < 8; i++) {
            this.particles.push({
                x: x + Math.random() * 20 - 10,
                y: y + Math.random() * 20 - 10,
                vx: Math.random() * 6 - 3,
                vy: Math.random() * 6 - 3,
                life: 25,
                maxLife: 25,
                color: '#8B4513',
                size: Math.random() * 4 + 2
            });
        }
    }
    
    checkGameConditions() {
        // Check if all bricks are destroyed (lose condition)
        const destroyedBricks = this.bricks.filter(brick => brick.isDestroyed).length;
        const totalBricks = this.bricks.length;
        
        if (destroyedBricks >= totalBricks) {
            this.gameOver('lose');
            return;
        }
        
        // Check win condition: all broken bricks are repaired
        const brokenBricks = this.bricks.filter(brick => brick.isDestroyed || brick.health < brick.maxHealth).length;
        if (brokenBricks === 0) {
            this.gameOver('win');
            return;
        }
    }
    
    updateStatsDisplay() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('timer').textContent = this.formatTime(this.currentTime);
        
        if (this.startTime && this.currentTime > 0) {
            const wpm = Math.round((this.wordsTyped / this.currentTime) * 60);
            document.getElementById('wpm').textContent = wpm;
        }
    }
    
    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background
        this.drawBackground();
        
        // Draw bricks (house)
        this.drawBricks();
        
        // Draw game objects
        this.ralph.render(this.ctx);
        this.player.render(this.ctx);
        
        // Draw falling letters
        this.drawFallingLetters();
        
        // Draw particles
        this.drawParticles();
        
        // Draw UI elements
        this.drawUI();
    }
    
    drawBackground() {
        // Sky gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.3, '#98FB98');
        gradient.addColorStop(1, '#8FBC8F');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Ground
        this.ctx.fillStyle = '#228B22';
        this.ctx.fillRect(0, this.canvas.height - 50, this.canvas.width, 50);
    }
    
    drawBricks() {
        this.bricks.forEach(brick => {
            if (brick.isDestroyed) return;
            
            // Calculate brick color based on health
            const healthRatio = brick.health / brick.maxHealth;
            const alpha = Math.max(0.3, healthRatio);
            
            this.ctx.save();
            this.ctx.globalAlpha = alpha;
            
            // Draw brick shadow first
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.fillRect(brick.x + 3, brick.y + 3, brick.width, brick.height);
            
            // Create gradient for brick
            const gradient = this.ctx.createLinearGradient(
                brick.x, brick.y, 
                brick.x, brick.y + brick.height
            );
            
            // Parse the brick color and create lighter/darker versions
            const baseColor = brick.color;
            let r, g, b;
            if (baseColor.startsWith('#')) {
                r = parseInt(baseColor.slice(1, 3), 16);
                g = parseInt(baseColor.slice(3, 5), 16);
                b = parseInt(baseColor.slice(5, 7), 16);
            } else {
                // Default brick color
                r = 205; g = 133; b = 63;
            }
            
            // Create gradient stops
            gradient.addColorStop(0, `rgb(${Math.min(255, r + 30)}, ${Math.min(255, g + 30)}, ${Math.min(255, b + 30)})`);
            gradient.addColorStop(0.3, baseColor);
            gradient.addColorStop(0.7, baseColor);
            gradient.addColorStop(1, `rgb(${Math.max(0, r - 40)}, ${Math.max(0, g - 40)}, ${Math.max(0, b - 40)})`);
            
            // Draw brick with gradient
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
            
            // Add highlight on top edge
            this.ctx.fillStyle = `rgba(255, 255, 255, 0.4)`;
            this.ctx.fillRect(brick.x, brick.y, brick.width, 2);
            
            // Add darker edge on bottom
            this.ctx.fillStyle = `rgba(0, 0, 0, 0.3)`;
            this.ctx.fillRect(brick.x, brick.y + brick.height - 2, brick.width, 2);
            
            // Draw brick border with depth
            this.ctx.strokeStyle = `rgb(${Math.max(0, r - 60)}, ${Math.max(0, g - 60)}, ${Math.max(0, b - 60)})`;
            this.ctx.lineWidth = 1.5;
            this.ctx.strokeRect(brick.x, brick.y, brick.width, brick.height);
            
            // Add mortar lines for realism
            this.ctx.strokeStyle = '#8B7355';
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(brick.x, brick.y + brick.height);
            this.ctx.lineTo(brick.x + brick.width, brick.y + brick.height);
            this.ctx.moveTo(brick.x + brick.width, brick.y);
            this.ctx.lineTo(brick.x + brick.width, brick.y + brick.height);
            this.ctx.stroke();
            
            // Draw health indicator with glow effect
            if (healthRatio < 1) {
                // Create damage glow
                const damageGradient = this.ctx.createRadialGradient(
                    brick.x + brick.width/2, brick.y + brick.height/2, 0,
                    brick.x + brick.width/2, brick.y + brick.height/2, brick.width/2
                );
                damageGradient.addColorStop(0, `rgba(231, 76, 60, ${(1 - healthRatio) * 0.8})`);
                damageGradient.addColorStop(1, `rgba(231, 76, 60, ${(1 - healthRatio) * 0.2})`);
                
                this.ctx.fillStyle = damageGradient;
                this.ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
            }
            
            this.ctx.restore();
        });
    }
    
    drawFallingLetters() {
        this.fallingLetters.forEach(letter => {
            this.ctx.save();
            this.ctx.translate(letter.x, letter.y);
            this.ctx.rotate(letter.rotation);
            
            this.ctx.font = 'bold 24px Vazir';
            this.ctx.fillStyle = letter.color;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText(letter.letter, 0, 0);
            
            // Add shadow
            this.ctx.shadowColor = 'rgba(0,0,0,0.5)';
            this.ctx.shadowBlur = 3;
            this.ctx.shadowOffsetX = 2;
            this.ctx.shadowOffsetY = 2;
            
            this.ctx.restore();
        });
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            
            this.ctx.save();
            
            // Create glow effect
            const glowGradient = this.ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size * 3
            );
            
            // Parse particle color for glow
            let glowColor = particle.color;
            if (particle.color.includes('rgb')) {
                glowColor = particle.color.replace('rgb', 'rgba').replace(')', ', 0.3)');
            } else {
                glowColor = 'rgba(255, 255, 255, 0.3)';
            }
            
            glowGradient.addColorStop(0, particle.color);
            glowGradient.addColorStop(0.5, glowColor);
            glowGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            // Draw glow
            this.ctx.globalAlpha = alpha * 0.6;
            this.ctx.fillStyle = glowGradient;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Draw main particle with gradient
            const particleGradient = this.ctx.createRadialGradient(
                particle.x - particle.size * 0.3, particle.y - particle.size * 0.3, 0,
                particle.x, particle.y, particle.size
            );
            
            // Create lighter center and darker edge
            if (particle.color.includes('rgb')) {
                const match = particle.color.match(/\d+/g);
                if (match && match.length >= 3) {
                    const r = parseInt(match[0]);
                    const g = parseInt(match[1]);
                    const b = parseInt(match[2]);
                    
                    particleGradient.addColorStop(0, `rgb(${Math.min(255, r + 50)}, ${Math.min(255, g + 50)}, ${Math.min(255, b + 50)})`);
                    particleGradient.addColorStop(0.7, particle.color);
                    particleGradient.addColorStop(1, `rgb(${Math.max(0, r - 30)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 30)})`);
                }
            } else {
                particleGradient.addColorStop(0, '#ffffff');
                particleGradient.addColorStop(0.7, particle.color);
                particleGradient.addColorStop(1, '#000000');
            }
            
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = particleGradient;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Add sparkle effect for some particles
            if (particle.type === 'success' && Math.random() < 0.3) {
                this.ctx.globalAlpha = alpha * 0.8;
                this.ctx.fillStyle = '#ffffff';
                this.ctx.beginPath();
                this.ctx.arc(particle.x + Math.random() * 4 - 2, particle.y + Math.random() * 4 - 2, 1, 0, Math.PI * 2);
                this.ctx.fill();
            }
            
            this.ctx.restore();
        });
    }
    
    drawUI() {
        // Draw game state indicators
        if (this.gameState === 'paused') {
            this.ctx.save();
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.ctx.fillStyle = '#fff';
            this.ctx.font = 'bold 48px Vazir';
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            this.ctx.fillText('⏸️ بازی متوقف شده', this.canvas.width / 2, this.canvas.height / 2);
            this.ctx.restore();
        }
    }
    
    startGameLoop() {
        const gameLoop = () => {
            this.update();
            this.render();
            requestAnimationFrame(gameLoop);
        };
        
        gameLoop();
        console.log('Game loop started');
    }
    
    // High score management methods
    loadHighScore() {
        try {
            const savedHighScore = localStorage.getItem('ralphGameHighScore');
            return savedHighScore ? parseInt(savedHighScore) : 0;
        } catch (error) {
            console.error('Error loading high score:', error);
            return 0;
        }
    }
    
    saveHighScore() {
        try {
            localStorage.setItem('ralphGameHighScore', this.highScore.toString());
            console.log('High score saved:', this.highScore);
        } catch (error) {
            console.error('Error saving high score:', error);
        }
    }
    
    getHighScore() {
        return this.highScore;
    }
}

// Global game instance
let game;

// Initialize game function
function initializeGame() {
    game = new TypingGame();
    
    // Update high score display in header
    const currentHighScoreElement = document.getElementById('currentHighScore');
    if (currentHighScoreElement) {
        currentHighScoreElement.textContent = game.getHighScore();
    }
    
    // Set default difficulty to easy
    game.setDifficulty('easy');
    
    console.log('Wreck-It Ralph Typing Game initialized!');
}