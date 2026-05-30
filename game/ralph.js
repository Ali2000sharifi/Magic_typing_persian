// ===== RALPH CHARACTER CLASS =====

class Ralph {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 80;
        this.height = 120;
        
        // Animation properties
        this.currentFrame = 0;
        this.frameCount = 0;
        this.animationSpeed = 8;
        this.currentAnimation = 'idle';
        
        // Movement properties
        this.vx = 0;
        this.vy = 0;
        this.speed = 2;
        this.direction = 1; // 1 for right, -1 for left
        
        // Destruction properties
        this.isDestroying = false;
        this.destructionCooldown = 0;
        this.punchSwing = 0;
        this.punchDirection = 1;
        this.isPunching = false;
        
        // Pixel art colors - more faithful to original Ralph
        this.colors = {
            skin: '#FFDBAC',
            hair: '#8B4513',
            shirt: '#DC143C',        // Darker red like original
            overalls: '#4682B4',     // Steel blue overalls
            boots: '#654321',        // Dark brown boots
            fist: '#FFDBAC',
            suspenders: '#2F4F4F',   // Dark gray suspenders
            belt: '#8B4513'          // Brown belt
        };
        
        // Target position for movement
        this.targetX = x;
        this.moveTimer = 0;
        
        this.init();
    }
    
    init() {
        // Set initial target
        this.setNewTarget();
    }
    
    update() {
        this.frameCount++;
        
        // Update animation frame
        if (this.frameCount % this.animationSpeed === 0) {
            this.currentFrame = (this.currentFrame + 1) % 4;
        }
        
        // Update movement
        this.updateMovement();
        
        // Update destruction
        this.updateDestruction();
        
        // Update punch swing
        this.updatePunch();
        
        // Move timer
        this.moveTimer++;
        if (this.moveTimer > 120) { // Change target every 2 seconds
            this.setNewTarget();
            this.moveTimer = 0;
        }
    }
    
    updateMovement() {
        // Move towards target
        const dx = this.targetX - this.x;
        
        if (Math.abs(dx) > 5) {
            this.vx = Math.sign(dx) * this.speed;
            this.direction = Math.sign(dx);
            this.currentAnimation = 'walking';
        } else {
            this.vx = 0;
            this.currentAnimation = 'idle';
        }
        
        // Apply movement
        this.x += this.vx;
        
        // Keep Ralph on screen
        this.x = Math.max(40, Math.min(this.x, 960 - this.width));
    }
    
    updateDestruction() {
        if (this.isDestroying) {
            this.destructionCooldown--;
            
            if (this.destructionCooldown <= 0) {
                this.currentAnimation = 'destroying';
                this.destructionCooldown = 30; // Destroy every 0.5 seconds
            }
        }
    }
    
    // Easing functions for smooth animations
    easeOutBounce(t) {
        if (t < 1 / 2.75) {
            return 7.5625 * t * t;
        } else if (t < 2 / 2.75) {
            return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
        } else if (t < 2.5 / 2.75) {
            return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
        } else {
            return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
        }
    }
    
    easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }

    updatePunch() {
        if (this.currentAnimation === 'destroying') {
            this.isPunching = true;
            
            // Use easing for smoother punch animation
            const punchSpeed = 0.08;
            this.punchSwing += this.punchDirection * punchSpeed;
            
            if (this.punchSwing > 1) {
                this.punchDirection = -1;
                // Add bounce effect when reaching max extension
                this.punchSwing = 1 + this.easeOutBounce(0.1) * 0.1;
            } else if (this.punchSwing < -0.5) {
                this.punchDirection = 1;
                this.currentAnimation = 'idle';
                this.isPunching = false;
            }
            
            // Apply easing to the punch swing for smoother motion
            if (this.punchDirection === 1) {
                // Punch forward with ease-in
                const normalizedSwing = Math.max(0, this.punchSwing);
                this.punchSwing = this.easeInOutQuad(normalizedSwing);
            }
        } else {
            // Smooth return to idle position
            this.punchSwing = Math.max(0, this.punchSwing - 0.15);
            this.isPunching = false;
        }
    }
    
    setNewTarget() {
        // Choose a random position along the top of the house
        const houseLeft = 300;
        const houseRight = 700;
        this.targetX = houseLeft + Math.random() * (houseRight - houseLeft);
    }
    
    startDestroying() {
        this.isDestroying = true;
        this.destructionCooldown = 30;
    }
    
    stopDestroying() {
        this.isDestroying = false;
        this.currentAnimation = 'idle';
    }
    
    reset() {
        this.x = 500;
        this.y = 50;
        this.vx = 0;
        this.vy = 0;
        this.currentFrame = 0;
        this.frameCount = 0;
        this.currentAnimation = 'idle';
        this.isDestroying = false;
        this.destructionCooldown = 0;
        this.punchSwing = 0;
        this.punchDirection = 1;
        this.isPunching = false;
        this.targetX = this.x;
        this.moveTimer = 0;
    }
    
    render(ctx) {
        ctx.save();
        
        // Flip sprite if moving left
        if (this.direction === -1) {
            ctx.scale(-1, 1);
            ctx.translate(-this.x * 2 - this.width, 0);
        }
        
        // Draw Ralph's body parts
        this.drawBody(ctx);
        this.drawHead(ctx);
        this.drawArms(ctx);
        this.drawLegs(ctx);
        
        // Add destruction effects
        if (this.currentAnimation === 'destroying') {
            this.drawDestructionEffects(ctx);
        }
        
        ctx.restore();
    }
    
    drawBody(ctx) {
        // Body shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(this.x + 24, this.y + 37, 36, 30);
        
        // Shirt (red with gradient effect)
        const shirtGradient = ctx.createLinearGradient(this.x + 22, this.y + 35, this.x + 22, this.y + 65);
        shirtGradient.addColorStop(0, this.colors.shirt);
        shirtGradient.addColorStop(0.5, '#DC143C');
        shirtGradient.addColorStop(1, '#8B0000');
        ctx.fillStyle = shirtGradient;
        ctx.fillRect(this.x + 22, this.y + 35, 36, 30);
        
        // Shirt pattern (simple plaid effect)
        ctx.fillStyle = '#B22222';
        ctx.fillRect(this.x + 24, this.y + 37, 32, 2);
        ctx.fillRect(this.x + 24, this.y + 42, 32, 2);
        ctx.fillRect(this.x + 24, this.y + 47, 32, 2);
        ctx.fillRect(this.x + 24, this.y + 52, 32, 2);
        ctx.fillRect(this.x + 24, this.y + 57, 32, 2);
        
        // Overalls shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(this.x + 20, this.y + 67, 44, 55);
        
        // Overalls (main body with gradient)
        const overallsGradient = ctx.createLinearGradient(this.x + 18, this.y + 65, this.x + 62, this.y + 65);
        overallsGradient.addColorStop(0, this.colors.overalls);
        overallsGradient.addColorStop(0.3, '#4682B4');
        overallsGradient.addColorStop(1, '#2F4F4F');
        ctx.fillStyle = overallsGradient;
        ctx.fillRect(this.x + 18, this.y + 65, 44, 55);
        
        // Overalls bib (with gradient)
        const bibGradient = ctx.createLinearGradient(this.x + 28, this.y + 45, this.x + 52, this.y + 45);
        bibGradient.addColorStop(0, this.colors.overalls);
        bibGradient.addColorStop(0.5, '#4682B4');
        bibGradient.addColorStop(1, '#2F4F4F');
        ctx.fillStyle = bibGradient;
        ctx.fillRect(this.x + 28, this.y + 45, 24, 25);
        
        // Suspenders
        ctx.fillStyle = this.colors.suspenders;
        ctx.fillRect(this.x + 26, this.y + 35, 4, 35);
        ctx.fillRect(this.x + 50, this.y + 35, 4, 35);
        
        // Belt
        ctx.fillStyle = this.colors.belt;
        ctx.fillRect(this.x + 18, this.y + 85, 44, 4);
        
        // Belt buckle
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(this.x + 38, this.y + 84, 4, 6);
        
        // Overalls buttons
        ctx.fillStyle = '#C0C0C0';
        ctx.fillRect(this.x + 30, this.y + 50, 2, 2);
        ctx.fillRect(this.x + 48, this.y + 50, 2, 2);
        
        // Add some pixel details
        this.addPixelDetails(ctx);
    }
    
    drawHead(ctx) {
        // Head shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(this.x + 26, this.y + 10, 32, 37);
        
        // Face (wider for Ralph's build with gradient)
        const faceGradient = ctx.createRadialGradient(this.x + 40, this.y + 20, 5, this.x + 40, this.y + 25, 20);
        faceGradient.addColorStop(0, '#FFDBAC');
        faceGradient.addColorStop(0.7, this.colors.skin);
        faceGradient.addColorStop(1, '#D2B48C');
        ctx.fillStyle = faceGradient;
        ctx.fillRect(this.x + 24, this.y + 8, 32, 37);
        
        // Hair (messy brown hair like original Ralph)
        ctx.fillStyle = this.colors.hair;
        ctx.fillRect(this.x + 22, this.y + 3, 36, 12);
        // Hair spikes
        ctx.fillRect(this.x + 20, this.y + 1, 4, 6);
        ctx.fillRect(this.x + 28, this.y + 0, 4, 5);
        ctx.fillRect(this.x + 36, this.y + 0, 4, 5);
        ctx.fillRect(this.x + 44, this.y + 1, 4, 6);
        ctx.fillRect(this.x + 52, this.y + 2, 4, 6);
        
        // Sideburns
        ctx.fillRect(this.x + 22, this.y + 15, 6, 12);
        ctx.fillRect(this.x + 52, this.y + 15, 6, 12);
        
        // Eyes (slightly bigger and more expressive)
        ctx.fillStyle = '#FFF';
        ctx.fillRect(this.x + 28, this.y + 18, 6, 6);
        ctx.fillRect(this.x + 46, this.y + 18, 6, 6);
        
        // Eye pupils
        ctx.fillStyle = '#000';
        ctx.fillRect(this.x + 30, this.y + 20, 3, 3);
        ctx.fillRect(this.x + 48, this.y + 20, 3, 3);
        
        // Eyebrows (thick and expressive)
        ctx.fillStyle = this.colors.hair;
        ctx.fillRect(this.x + 27, this.y + 16, 8, 2);
        ctx.fillRect(this.x + 45, this.y + 16, 8, 2);
        
        // Nose (bigger and more prominent)
        ctx.fillStyle = '#E6C2A6';
        ctx.fillRect(this.x + 37, this.y + 24, 6, 8);
        
        // Mouth (changes based on animation)
        ctx.fillStyle = '#000';
        if (this.currentAnimation === 'destroying') {
            // Angry mouth
            ctx.fillRect(this.x + 35, this.y + 35, 10, 3);
        } else {
            // Normal mouth
            ctx.fillRect(this.x + 37, this.y + 35, 6, 2);
        }
        
        // Facial hair
        ctx.fillStyle = this.colors.hair;
        ctx.fillRect(this.x + 30, this.y + 38, 20, 4);
    }
    
    drawArms(ctx) {
        const armOffset = this.getArmOffset();
        
        // Left arm
        ctx.fillStyle = this.colors.skin;
        ctx.fillRect(this.x + 10 + armOffset.leftX, this.y + 45 + armOffset.leftY, 12, 30);
        
        // Right arm (punching arm)
        const punchExtension = this.isPunching ? this.punchSwing * 15 : 0;
        ctx.fillRect(this.x + 58 + armOffset.rightX + punchExtension, this.y + 45 + armOffset.rightY, 12, 30);
        
        // Fists
        ctx.fillStyle = this.colors.fist;
        // Left fist
        ctx.fillRect(this.x + 8 + armOffset.leftX, this.y + 70 + armOffset.leftY, 8, 8);
        // Right fist (punching fist)
        const fistSize = this.isPunching ? 10 + this.punchSwing * 2 : 8;
        ctx.fillRect(this.x + 64 + armOffset.rightX + punchExtension, this.y + 70 + armOffset.rightY, fistSize, fistSize);
        
        // Add knuckle details to punching fist
        if (this.isPunching) {
            ctx.fillStyle = '#E6C2A6';
            ctx.fillRect(this.x + 66 + armOffset.rightX + punchExtension, this.y + 72 + armOffset.rightY, 2, 2);
            ctx.fillRect(this.x + 68 + armOffset.rightX + punchExtension, this.y + 74 + armOffset.rightY, 2, 2);
        }
    }
    
    drawLegs(ctx) {
        const legOffset = this.getLegOffset();
        
        // Legs (thicker for Ralph's build)
        ctx.fillStyle = this.colors.overalls;
        ctx.fillRect(this.x + 24 + legOffset.leftX, this.y + 100, 14, 25);
        ctx.fillRect(this.x + 42 + legOffset.rightX, this.y + 100, 14, 25);
        
        // Boots (bigger work boots)
        ctx.fillStyle = this.colors.boots;
        ctx.fillRect(this.x + 18 + legOffset.leftX, this.y + 120, 22, 12);
        ctx.fillRect(this.x + 40 + legOffset.rightX, this.y + 120, 22, 12);
        
        // Boot soles
        ctx.fillStyle = '#2F2F2F';
        ctx.fillRect(this.x + 18 + legOffset.leftX, this.y + 130, 22, 3);
        ctx.fillRect(this.x + 40 + legOffset.rightX, this.y + 130, 22, 3);
        
        // Boot laces
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(this.x + 28 + legOffset.leftX, this.y + 122, 2, 6);
        ctx.fillRect(this.x + 50 + legOffset.rightX, this.y + 122, 2, 6);
    }
    

    
    drawDestructionEffects(ctx) {
        // Sparks and debris
        for (let i = 0; i < 5; i++) {
            const sparkX = this.x + 40 + Math.random() * 20 - 10;
            const sparkY = this.y + 80 + Math.random() * 20 - 10;
            
            ctx.fillStyle = '#FFD700';
            ctx.fillRect(sparkX, sparkY, 2, 2);
            
            ctx.fillStyle = '#FF6B35';
            ctx.fillRect(sparkX + 2, sparkY + 2, 1, 1);
        }
        
        // Impact lines
        if (this.punchSwing > 0.5) {
            ctx.strokeStyle = '#FFF';
            ctx.lineWidth = 2;
            ctx.beginPath();
            
            for (let i = 0; i < 3; i++) {
                const lineX = this.x + 60 + i * 8;
                const lineY = this.y + 90;
                ctx.moveTo(lineX, lineY);
                ctx.lineTo(lineX + 10, lineY + 15);
            }
            
            ctx.stroke();
        }
    }
    
    getArmOffset() {
        let leftX = 0, leftY = 0, rightX = 0, rightY = 0;
        
        if (this.currentAnimation === 'walking') {
            const walkCycle = Math.sin(this.frameCount * 0.3);
            leftX = walkCycle * 3;
            leftY = Math.abs(walkCycle) * 2;
            rightX = -walkCycle * 3;
            rightY = Math.abs(walkCycle) * 2;
        } else if (this.currentAnimation === 'destroying') {
            rightX = this.punchSwing * 8;
            rightY = -this.punchSwing * 3;
        }
        
        return { leftX, leftY, rightX, rightY };
    }
    
    getLegOffset() {
        let leftX = 0, rightX = 0;
        
        if (this.currentAnimation === 'walking') {
            const walkCycle = Math.sin(this.frameCount * 0.3);
            leftX = walkCycle * 2;
            rightX = -walkCycle * 2;
        }
        
        return { leftX, rightX };
    }
    
    addPixelDetails(ctx) {
        // Add some pixel art details to make Ralph look more authentic
        
        // Shirt buttons
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(this.x + 38, this.y + 42, 2, 2);
        ctx.fillRect(this.x + 38, this.y + 48, 2, 2);
        ctx.fillRect(this.x + 38, this.y + 54, 2, 2);
        
        // Overall buckles
        ctx.fillStyle = '#C0C0C0';
        ctx.fillRect(this.x + 27, this.y + 40, 4, 4);
        ctx.fillRect(this.x + 49, this.y + 40, 4, 4);
        
        // Pocket
        ctx.strokeStyle = '#000080';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x + 45, this.y + 65, 12, 8);
        
        // Wrinkles and shadows
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(this.x + 22, this.y + 50, 2, 20);
        ctx.fillRect(this.x + 56, this.y + 50, 2, 20);
    }
    
    // Collision detection for interactions
    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }
    
    // Get fist position for destruction detection
    getFistPosition() {
        const armOffset = this.getArmOffset();
        const punchExtension = this.isPunching ? this.punchSwing * 15 : 0;
        return {
            x: this.x + 64 + armOffset.rightX + punchExtension,
            y: this.y + 70 + armOffset.rightY,
            isPunching: this.isPunching && this.punchSwing > 0.3
        };
    }
}