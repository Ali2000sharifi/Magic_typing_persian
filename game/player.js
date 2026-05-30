// ===== PLAYER CHARACTER CLASS =====

class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 60;
        this.height = 100;
        
        // Animation properties
        this.currentFrame = 0;
        this.frameCount = 0;
        this.animationSpeed = 10;
        this.currentAnimation = 'idle';
        
        // Emotional state
        this.mood = 'neutral'; // neutral, happy, worried, sad
        this.moodTimer = 0;
        
        // Repair properties
        this.isRepairing = false;
        this.repairCooldown = 0;
        this.toolSwing = 0;
        this.toolDirection = 1;
        
        // Movement properties
        this.vx = 0;
        this.vy = 0;
        this.bobOffset = 0;
        
        // Pixel art colors (improved palette)
        this.colors = {
            skin: '#F4C2A1',
            hair: '#8B4513',
            shirt: '#4169E1',
            pants: '#2F4F4F',
            shoes: '#654321',
            tool: '#C0C0C0',
            toolHandle: '#8B4513',
            belt: '#8B4513',
            shirtAccent: '#1E90FF',
            eyeColor: '#4169E1',
            mouthColor: '#CD5C5C'
        };
        
        // Typing feedback
        this.showingFeedback = false;
        this.feedbackTimer = 0;
        this.feedbackType = 'none'; // 'correct', 'incorrect', 'none'
        
        this.init();
    }
    
    init() {
        // Initialize player state
        this.setMood('neutral');
    }
    
    update() {
        this.frameCount++;
        
        // Update animation frame
        if (this.frameCount % this.animationSpeed === 0) {
            this.currentFrame = (this.currentFrame + 1) % 4;
        }
        
        // Update mood timer
        this.updateMood();
        
        // Update repair animation
        this.updateRepair();
        
        // Update tool swing
        this.updateTool();
        
        // Update idle animation (bobbing)
        this.updateIdleAnimation();
        
        // Update feedback display
        this.updateFeedback();
    }
    
    updateMood() {
        this.moodTimer++;
        
        // Auto-return to neutral mood after some time
        if (this.moodTimer > 180 && this.mood !== 'neutral') { // 3 seconds
            this.setMood('neutral');
        }
    }
    
    updateRepair() {
        if (this.isRepairing) {
            this.repairCooldown--;
            
            if (this.repairCooldown <= 0) {
                this.currentAnimation = 'repairing';
                this.repairCooldown = 20; // Repair animation duration
            }
        }
    }
    
    updateTool() {
        if (this.currentAnimation === 'repairing') {
            this.toolSwing += this.toolDirection * 0.4;
            
            if (this.toolSwing > 1) {
                this.toolDirection = -1;
            } else if (this.toolSwing < -0.3) {
                this.toolDirection = 1;
                this.currentAnimation = 'idle';
                this.isRepairing = false;
            }
        } else {
            this.toolSwing = Math.max(0, this.toolSwing - 0.1);
        }
    }
    
    updateIdleAnimation() {
        if (this.currentAnimation === 'idle') {
            this.bobOffset = Math.sin(this.frameCount * 0.1) * 2;
        } else {
            this.bobOffset = 0;
        }
    }
    
    updateFeedback() {
        if (this.showingFeedback) {
            this.feedbackTimer--;
            if (this.feedbackTimer <= 0) {
                this.showingFeedback = false;
                this.feedbackType = 'none';
            }
        }
    }
    
    setMood(newMood) {
        this.mood = newMood;
        this.moodTimer = 0;
        
        // Set appropriate animation
        switch (newMood) {
            case 'happy':
                this.currentAnimation = 'celebrating';
                break;
            case 'worried':
                this.currentAnimation = 'worried';
                break;
            case 'sad':
                this.currentAnimation = 'sad';
                break;
            default:
                this.currentAnimation = 'idle';
        }
    }
    
    startRepairing() {
        this.isRepairing = true;
        this.repairCooldown = 20;
        this.setMood('happy');
    }
    
    showTypingFeedback(isCorrect) {
        this.showingFeedback = true;
        this.feedbackTimer = 30; // Show for 0.5 seconds
        this.feedbackType = isCorrect ? 'correct' : 'incorrect';
        
        if (isCorrect) {
            this.setMood('happy');
        } else {
            this.setMood('worried');
        }
    }
    
    reset() {
        this.x = 500;
        this.y = 500;
        this.currentFrame = 0;
        this.frameCount = 0;
        this.currentAnimation = 'idle';
        this.mood = 'neutral';
        this.moodTimer = 0;
        this.isRepairing = false;
        this.repairCooldown = 0;
        this.toolSwing = 0;
        this.toolDirection = 1;
        this.bobOffset = 0;
        this.showingFeedback = false;
        this.feedbackTimer = 0;
        this.feedbackType = 'none';
    }
    
    render(ctx) {
        ctx.save();
        
        // Apply bobbing offset
        const renderY = this.y + this.bobOffset;
        
        // Draw player's body parts
        this.drawBody(ctx, renderY);
        this.drawHead(ctx, renderY);
        this.drawArms(ctx, renderY);
        this.drawLegs(ctx, renderY);
        this.drawTool(ctx, renderY);
        
        // Draw feedback effects
        if (this.showingFeedback) {
            this.drawFeedbackEffects(ctx, renderY);
        }
        
        // Draw mood effects
        this.drawMoodEffects(ctx, renderY);
        
        ctx.restore();
    }
    
    drawBody(ctx, y) {
        // Body shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
        ctx.fillRect(this.x + 17, y + 32, 30, 40);
        
        // Shirt (improved design with gradient)
        const shirtGradient = ctx.createLinearGradient(this.x + 15, y + 30, this.x + 45, y + 30);
        shirtGradient.addColorStop(0, this.colors.shirt);
        shirtGradient.addColorStop(0.5, '#6495ED');
        shirtGradient.addColorStop(1, '#4169E1');
        ctx.fillStyle = shirtGradient;
        ctx.fillRect(this.x + 15, y + 30, 30, 40);
        
        // Shirt collar
        ctx.fillStyle = this.colors.shirtAccent;
        ctx.fillRect(this.x + 25, y + 30, 10, 8);
        
        // Shirt buttons (with glow effect)
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(this.x + 28, y + 35, 2, 2);
        ctx.fillRect(this.x + 28, y + 40, 2, 2);
        ctx.fillRect(this.x + 28, y + 45, 2, 2);
        ctx.shadowBlur = 0;
        
        // Pants shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(this.x + 17, y + 72, 30, 35);
        
        // Pants (with gradient)
        const pantsGradient = ctx.createLinearGradient(this.x + 15, y + 70, this.x + 45, y + 70);
        pantsGradient.addColorStop(0, this.colors.pants);
        pantsGradient.addColorStop(0.5, '#708090');
        pantsGradient.addColorStop(1, '#2F4F4F');
        ctx.fillStyle = pantsGradient;
        ctx.fillRect(this.x + 15, y + 70, 30, 35);
        
        // Belt
        ctx.fillStyle = this.colors.belt;
        ctx.fillRect(this.x + 15, y + 68, 30, 4);
        
        // Belt buckle
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(this.x + 27, y + 69, 6, 2);
        
        // Add shirt details
        this.addShirtDetails(ctx, y);
    }
    
    drawHead(ctx, y) {
        // Face (slightly wider)
        ctx.fillStyle = this.colors.skin;
        ctx.fillRect(this.x + 19, y + 5, 22, 30);
        
        // Hair (modern style)
        ctx.fillStyle = this.colors.hair;
        ctx.fillRect(this.x + 17, y + 2, 26, 10);
        // Hair spikes
        ctx.fillRect(this.x + 20, y + 1, 3, 2);
        ctx.fillRect(this.x + 25, y + 0, 3, 3);
        ctx.fillRect(this.x + 30, y + 1, 3, 2);
        ctx.fillRect(this.x + 35, y + 2, 3, 2);
        
        // Ears
        ctx.fillStyle = this.colors.skin;
        ctx.fillRect(this.x + 17, y + 15, 3, 6);
        ctx.fillRect(this.x + 40, y + 15, 3, 6);
        
        // Eyes
        this.drawEyes(ctx, y);
        
        // Nose (improved)
        ctx.fillStyle = '#E6B896';
        ctx.fillRect(this.x + 29, y + 18, 2, 4);
        
        // Mouth
        this.drawMouth(ctx, y);
        
        // Eyebrows
        this.drawEyebrows(ctx, y);
    }
    
    drawEyes(ctx, y) {
        // Eye whites
        ctx.fillStyle = '#FFF';
        ctx.fillRect(this.x + 22, y + 12, 5, 4);
        ctx.fillRect(this.x + 33, y + 12, 5, 4);
        
        // Eye irises
        ctx.fillStyle = this.colors.eyeColor;
        ctx.fillRect(this.x + 23, y + 13, 3, 2);
        ctx.fillRect(this.x + 34, y + 13, 3, 2);
        
        // Eye pupils
        ctx.fillStyle = '#000';
        let pupilOffsetX = 0;
        let pupilOffsetY = 0;
        
        // Adjust pupil position based on mood
        if (this.mood === 'worried') {
            pupilOffsetY = 1;
        } else if (this.mood === 'happy') {
            pupilOffsetY = -1;
        }
        
        ctx.fillRect(this.x + 24 + pupilOffsetX, y + 13 + pupilOffsetY, 1, 2);
        ctx.fillRect(this.x + 35 + pupilOffsetX, y + 13 + pupilOffsetY, 1, 2);
        
        // Eye highlights
        ctx.fillStyle = '#FFF';
        ctx.fillRect(this.x + 24, y + 13, 1, 1);
        ctx.fillRect(this.x + 35, y + 13, 1, 1);
    }
    
    drawMouth(ctx, y) {
        ctx.fillStyle = '#000';
        
        switch (this.mood) {
            case 'happy':
                // Smile
                ctx.fillRect(this.x + 24, y + 24, 8, 2);
                ctx.fillRect(this.x + 23, y + 23, 2, 2);
                ctx.fillRect(this.x + 31, y + 23, 2, 2);
                break;
            case 'worried':
                // Worried expression
                ctx.fillRect(this.x + 26, y + 25, 4, 2);
                break;
            case 'sad':
                // Sad mouth
                ctx.fillRect(this.x + 24, y + 26, 8, 2);
                ctx.fillRect(this.x + 25, y + 25, 2, 2);
                ctx.fillRect(this.x + 29, y + 25, 2, 2);
                break;
            default:
                // Neutral mouth
                ctx.fillRect(this.x + 26, y + 24, 4, 2);
        }
    }
    
    drawEyebrows(ctx, y) {
        ctx.fillStyle = this.colors.hair;
        
        if (this.mood === 'worried') {
            // Worried eyebrows (angled)
            ctx.fillRect(this.x + 21, y + 9, 6, 2);
            ctx.fillRect(this.x + 31, y + 9, 6, 2);
            ctx.fillRect(this.x + 20, y + 10, 2, 2);
            ctx.fillRect(this.x + 36, y + 10, 2, 2);
        } else {
            // Normal eyebrows
            ctx.fillRect(this.x + 22, y + 9, 5, 2);
            ctx.fillRect(this.x + 31, y + 9, 5, 2);
        }
    }
    
    drawArms(ctx, y) {
        const armOffset = this.getArmOffset();
        
        // Left arm
        ctx.fillStyle = this.colors.skin;
        ctx.fillRect(this.x + 5 + armOffset.leftX, y + 35 + armOffset.leftY, 10, 25);
        
        // Right arm (tool arm)
        ctx.fillRect(this.x + 45 + armOffset.rightX, y + 35 + armOffset.rightY, 10, 25);
        
        // Hands
        ctx.fillStyle = this.colors.skin;
        ctx.fillRect(this.x + 3 + armOffset.leftX, y + 55 + armOffset.leftY, 6, 6);
        ctx.fillRect(this.x + 51 + armOffset.rightX, y + 55 + armOffset.rightY, 6, 6);
    }
    
    drawLegs(ctx, y) {
        const legOffset = this.getLegOffset();
        
        // Legs (better proportions)
        ctx.fillStyle = this.colors.pants;
        ctx.fillRect(this.x + 18 + legOffset.leftX, y + 105, 10, 20);
        ctx.fillRect(this.x + 32 + legOffset.rightX, y + 105, 10, 20);
        
        // Shoes (improved design)
        ctx.fillStyle = this.colors.shoes;
        ctx.fillRect(this.x + 15 + legOffset.leftX, y + 120, 14, 10);
        ctx.fillRect(this.x + 31 + legOffset.rightX, y + 120, 14, 10);
        
        // Shoe soles
        ctx.fillStyle = '#2F2F2F';
        ctx.fillRect(this.x + 15 + legOffset.leftX, y + 128, 14, 2);
        ctx.fillRect(this.x + 31 + legOffset.rightX, y + 128, 14, 2);
        
        // Shoe laces
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(this.x + 21 + legOffset.leftX, y + 122, 2, 4);
        ctx.fillRect(this.x + 37 + legOffset.rightX, y + 122, 2, 4);
    }
    
    drawTool(ctx, y) {
        const toolX = this.x + 55;
        const toolY = y + 45 + (this.toolSwing * 15);
        const toolAngle = this.toolSwing * Math.PI / 6;
        
        ctx.save();
        ctx.translate(toolX, toolY);
        ctx.rotate(toolAngle);
        
        // Tool handle
        ctx.fillStyle = this.colors.toolHandle;
        ctx.fillRect(-1, 0, 2, 25);
        
        // Tool head (repair tool)
        ctx.fillStyle = this.colors.tool;
        ctx.fillRect(-4, -6, 8, 8);
        
        // Tool details
        ctx.fillStyle = '#FFB347';
        ctx.fillRect(-3, -4, 6, 2);
        ctx.fillRect(-3, -1, 6, 2);
        
        ctx.restore();
    }
    
    drawFeedbackEffects(ctx, y) {
        const alpha = this.feedbackTimer / 30;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        
        if (this.feedbackType === 'correct') {
            // Green sparkles
            ctx.fillStyle = '#27ae60';
            for (let i = 0; i < 5; i++) {
                const sparkX = this.x + 30 + Math.cos(this.frameCount * 0.2 + i) * 20;
                const sparkY = y + 20 + Math.sin(this.frameCount * 0.2 + i) * 15;
                ctx.fillRect(sparkX, sparkY, 3, 3);
            }
        } else if (this.feedbackType === 'incorrect') {
            // Red X marks
            ctx.strokeStyle = '#e74c3c';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.x + 10, y + 10);
            ctx.lineTo(this.x + 20, y + 20);
            ctx.moveTo(this.x + 20, y + 10);
            ctx.lineTo(this.x + 10, y + 20);
            ctx.stroke();
        }
        
        ctx.restore();
    }
    
    drawMoodEffects(ctx, y) {
        if (this.mood === 'happy' && this.currentAnimation === 'celebrating') {
            // Happy particles
            ctx.fillStyle = '#FFD700';
            for (let i = 0; i < 3; i++) {
                const particleX = this.x + 30 + Math.cos(this.frameCount * 0.3 + i * 2) * 25;
                const particleY = y + 10 + Math.sin(this.frameCount * 0.3 + i * 2) * 10;
                ctx.fillRect(particleX, particleY, 2, 2);
            }
        } else if (this.mood === 'worried') {
            // Worry sweat drops
            ctx.fillStyle = '#87CEEB';
            const sweatX = this.x + 35;
            const sweatY = y + 8 + Math.sin(this.frameCount * 0.2) * 2;
            ctx.fillRect(sweatX, sweatY, 2, 4);
            ctx.fillRect(sweatX + 1, sweatY + 4, 2, 2);
        } else if (this.mood === 'sad') {
            // Tear drops
            ctx.fillStyle = '#87CEEB';
            const tearX = this.x + 25;
            const tearY = y + 20 + (this.frameCount % 20);
            ctx.fillRect(tearX, tearY, 1, 3);
        }
    }
    
    getArmOffset() {
        let leftX = 0, leftY = 0, rightX = 0, rightY = 0;
        
        if (this.currentAnimation === 'celebrating') {
            const celebrationCycle = Math.sin(this.frameCount * 0.4);
            leftX = celebrationCycle * 5;
            leftY = -Math.abs(celebrationCycle) * 3;
            rightX = -celebrationCycle * 5;
            rightY = -Math.abs(celebrationCycle) * 3;
        } else if (this.currentAnimation === 'repairing') {
            rightX = this.toolSwing * 8;
            rightY = -this.toolSwing * 4;
        } else if (this.currentAnimation === 'worried') {
            leftY = Math.sin(this.frameCount * 0.2) * 2;
            rightY = Math.sin(this.frameCount * 0.2) * 2;
        }
        
        return { leftX, leftY, rightX, rightY };
    }
    
    getLegOffset() {
        let leftX = 0, rightX = 0;
        
        if (this.currentAnimation === 'celebrating') {
            const celebrationCycle = Math.sin(this.frameCount * 0.5);
            leftX = celebrationCycle * 2;
            rightX = -celebrationCycle * 2;
        }
        
        return { leftX, rightX };
    }
    
    addShirtDetails(ctx, y) {
        // Shirt collar
        ctx.fillStyle = '#228B22';
        ctx.fillRect(this.x + 20, y + 30, 20, 4);
        
        // Shirt pocket
        ctx.strokeStyle = '#228B22';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x + 32, y + 40, 8, 6);
        
        // Shirt buttons
        ctx.fillStyle = '#FFF';
        ctx.fillRect(this.x + 28, y + 35, 2, 2);
        ctx.fillRect(this.x + 28, y + 42, 2, 2);
        ctx.fillRect(this.x + 28, y + 49, 2, 2);
        ctx.fillRect(this.x + 28, y + 56, 2, 2);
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
    
    // Get tool position for repair detection
    getToolPosition() {
        return {
            x: this.x + 55,
            y: this.y + 45 + (this.toolSwing * 15),
            isSwinging: this.toolSwing > 0.3
        };
    }
}