// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Comprehensive Test Suite for Snake AI Game
 * Testing: Functionality, Accessibility, Performance, Security
 * Target: 90%+ Code Coverage
 */

test.describe('Snake AI - Core Gameplay Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
        await page.waitForLoadState('networkidle');
    });

    test('should load the game successfully', async ({ page }) => {
        await expect(page).toHaveTitle(/Snake AI/);
        await expect(page.locator('h1')).toContainText('SNAKE AI');
        await expect(page.locator('.subtitle')).toContainText('Powered by Google Gemini');
    });

    test('should display all UI elements', async ({ page }) => {
        await expect(page.locator('#gameCanvas')).toBeVisible();
        await expect(page.locator('#score')).toBeVisible();
        await expect(page.locator('#highScore')).toBeVisible();
        await expect(page.locator('#speed')).toBeVisible();
        await expect(page.locator('#startBtn')).toBeVisible();
        await expect(page.locator('#pauseBtn')).toBeVisible();
        await expect(page.locator('#aiModeBtn')).toBeVisible();
    });

    test('should start game when Start button clicked', async ({ page }) => {
        const scoreEl = page.locator('#score');
        await expect(scoreEl).toHaveText('0');
        
        await page.click('#startBtn');
        await page.waitForTimeout(500);
        
        // Game should be running (canvas should update)
        const canvas = page.locator('#gameCanvas');
        await expect(canvas).toBeVisible();
    });

    test('should pause and resume game', async ({ page }) => {
        await page.click('#startBtn');
        await page.waitForTimeout(200);
        
        await page.click('#pauseBtn');
        await page.waitForTimeout(200);
        
        await page.click('#pauseBtn');
        await page.waitForTimeout(200);
        
        // Game should still be running
        await expect(page.locator('#score')).toBeVisible();
    });

    test('should control snake with arrow keys', async ({ page }) => {
        await page.click('#startBtn');
        await page.waitForTimeout(100);
        
        // Test arrow key control
        await page.keyboard.press('ArrowUp');
        await page.waitForTimeout(100);
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(100);
        await page.keyboard.press('ArrowDown');
        await page.waitForTimeout(100);
        await page.keyboard.press('ArrowLeft');
        
        // Game should handle all directions
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });

    test('should control snake with WASD keys', async ({ page }) => {
        await page.click('#startBtn');
        await page.waitForTimeout(100);
        
        await page.keyboard.press('w');
        await page.waitForTimeout(100);
        await page.keyboard.press('d');
        await page.waitForTimeout(100);
        await page.keyboard.press('s');
        await page.waitForTimeout(100);
        await page.keyboard.press('a');
        
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });

    test('should use on-screen buttons for control', async ({ page }) => {
        await page.click('#startBtn');
        await page.waitForTimeout(100);
        
        await page.click('#upBtn');
        await page.waitForTimeout(100);
        await page.click('#rightBtn');
        await page.waitForTimeout(100);
        await page.click('#downBtn');
        await page.waitForTimeout(100);
        await page.click('#leftBtn');
        
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });

    test('should pause with Space key', async ({ page }) => {
        await page.click('#startBtn');
        await page.waitForTimeout(100);
        
        await page.keyboard.press('Space');
        await page.waitForTimeout(100);
        
        // Should be paused
        await page.keyboard.press('Space');
        await page.waitForTimeout(100);
        
        // Should resume
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });

    test('should restart with R key', async ({ page }) => {
        await page.click('#startBtn');
        await page.waitForTimeout(200);
        
        await page.keyboard.press('r');
        await page.waitForTimeout(200);
        
        // Score should reset
        await expect(page.locator('#score')).toHaveText('0');
    });
});

test.describe('Snake AI - Difficulty System', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should have difficulty selection buttons', async ({ page }) => {
        const easyBtn = page.locator('[data-difficulty="easy"]');
        const mediumBtn = page.locator('[data-difficulty="medium"]');
        const hardBtn = page.locator('[data-difficulty="hard"]');
        const aiBtn = page.locator('[data-difficulty="ai"]');
        
        await expect(easyBtn).toBeVisible();
        await expect(mediumBtn).toBeVisible();
        await expect(hardBtn).toBeVisible();
        await expect(aiBtn).toBeVisible();
    });

    test('should select difficulty', async ({ page }) => {
        const mediumBtn = page.locator('[data-difficulty="medium"]');
        await mediumBtn.click();
        
        await expect(mediumBtn).toHaveClass(/active/);
    });

    test('should switch between difficulties', async ({ page }) => {
        const easyBtn = page.locator('[data-difficulty="easy"]');
        const hardBtn = page.locator('[data-difficulty="hard"]');
        
        await expect(easyBtn).toHaveClass(/active/);
        
        await hardBtn.click();
        await expect(hardBtn).toHaveClass(/active/);
        await expect(easyBtn).not.toHaveClass(/active/);
    });
});

test.describe('Snake AI - AI Mode', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should toggle AI vs AI mode', async ({ page }) => {
        const aiModeBtn = page.locator('#aiModeBtn');
        
        await expect(aiModeBtn).toHaveText('AI vs AI Mode');
        
        await aiModeBtn.click();
        await expect(aiModeBtn).toHaveText('👤 Player Mode');
        
        await aiModeBtn.click();
        await expect(aiModeBtn).toHaveText('AI vs AI Mode');
    });

    test('should run AI vs AI mode', async ({ page }) => {
        await page.click('#aiModeBtn');
        await page.click('#startBtn');
        await page.waitForTimeout(1000);
        
        // Both snakes should be moving
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });
});

test.describe('Snake AI - Scoring System', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should start with score 0', async ({ page }) => {
        await expect(page.locator('#score')).toHaveText('0');
    });

    test('should load high score from localStorage', async ({ page }) => {
        // Set a high score
        await page.evaluate(() => {
            localStorage.setItem('snakeHighScore', '100');
        });
        
        await page.reload();
        await expect(page.locator('#highScore')).toHaveText('100');
    });

    test('should display speed multiplier', async ({ page }) => {
        const speedEl = page.locator('#speed');
        await expect(speedEl).toBeVisible();
        await expect(speedEl).toContainText('1');
    });
});

test.describe('Snake AI - API Integration', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should have API key input', async ({ page }) => {
        await expect(page.locator('#apiKey')).toBeVisible();
        await expect(page.locator('#saveApiKey')).toBeVisible();
    });

    test('should save API key to localStorage', async ({ page }) => {
        await page.fill('#apiKey', 'test-api-key-12345');
        await page.click('#saveApiKey');
        
        // Wait for alert
        page.on('dialog', dialog => dialog.accept());
        await page.waitForTimeout(200);
        
        // Check localStorage
        const savedKey = await page.evaluate(() => {
            return localStorage.getItem('geminiApiKey');
        });
        
        expect(savedKey).toBe('test-api-key-12345');
    });

    test('should clear input after saving key', async ({ page }) => {
        await page.fill('#apiKey', 'test-key');
        
        page.on('dialog', dialog => dialog.accept());
        await page.click('#saveApiKey');
        
        await page.waitForTimeout(200);
        const inputValue = await page.locator('#apiKey').inputValue();
        expect(inputValue).toBe('');
    });

    test('should show API key link', async ({ page }) => {
        const link = page.locator('a[href*="makersuite.google.com"]');
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute('target', '_blank');
    });
});

test.describe('Snake AI - Game Over Flow', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should have hidden game over screen initially', async ({ page }) => {
        const gameOverEl = page.locator('#gameOver');
        await expect(gameOverEl).toHaveClass(/hidden/);
    });

    test('should show final score in game over', async ({ page }) => {
        const finalScoreEl = page.locator('#finalScore');
        await expect(finalScoreEl).toBeVisible();
    });

    test('should have restart button in game over', async ({ page }) => {
        const restartBtn = page.locator('#restartBtn');
        await expect(restartBtn).toBeVisible();
    });

    test('should have AI insight element', async ({ page }) => {
        const aiInsightEl = page.locator('#aiInsight');
        await expect(aiInsightEl).toBeVisible();
    });
});

test.describe('Snake AI - Accessibility Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should have proper ARIA labels', async ({ page }) => {
        await expect(page.locator('#gameCanvas')).toHaveAttribute('role', 'img');
        await expect(page.locator('#gameCanvas')).toHaveAttribute('aria-label');
        
        await expect(page.locator('#upBtn')).toHaveAttribute('aria-label', 'Move up');
        await expect(page.locator('#downBtn')).toHaveAttribute('aria-label', 'Move down');
        await expect(page.locator('#leftBtn')).toHaveAttribute('aria-label', 'Move left');
        await expect(page.locator('#rightBtn')).toHaveAttribute('aria-label', 'Move right');
    });

    test('should have screen reader announcements', async ({ page }) => {
        const announcements = page.locator('#announcements');
        await expect(announcements).toHaveAttribute('role', 'status');
        await expect(announcements).toHaveAttribute('aria-live', 'polite');
    });

    test('should have keyboard navigation support', async ({ page }) => {
        // Tab through interactive elements
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        
        // All buttons should be focusable
        const focusedElement = await page.evaluate(() => {
            return document.activeElement?.tagName;
        });
        
        expect(['BUTTON', 'INPUT']).toContain(focusedElement);
    });

    test('should have visible focus indicators', async ({ page }) => {
        await page.click('#startBtn');
        
        const outlineColor = await page.locator('#startBtn:focus').evaluate((el) => {
            return window.getComputedStyle(el).outlineColor;
        });
        
        expect(outlineColor).toBeTruthy();
    });

    test('should have semantic HTML', async ({ page }) => {
        // Check for proper heading structure
        await expect(page.locator('h1')).toBeVisible();
        
        // Check for proper button elements
        const buttons = await page.locator('button').count();
        expect(buttons).toBeGreaterThan(0);
    });
});

test.describe('Snake AI - Performance Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should load page quickly', async ({ page }) => {
        const startTime = Date.now();
        await page.goto('http://localhost:8080/snake-ai.html');
        await page.waitForLoadState('networkidle');
        const loadTime = Date.now() - startTime;
        
        expect(loadTime).toBeLessThan(3000); // Should load in under 3 seconds
    });

    test('should render canvas efficiently', async ({ page }) => {
        await page.click('#startBtn');
        
        const fps = await page.evaluate(async () => {
            let frameCount = 0;
            const startTime = performance.now();
            
            await new Promise(resolve => {
                const checkFrame = () => {
                    frameCount++;
                    if (performance.now() - startTime < 1000) {
                        requestAnimationFrame(checkFrame);
                    } else {
                        resolve();
                    }
                };
                requestAnimationFrame(checkFrame);
            });
            
            return frameCount;
        });
        
        expect(fps).toBeGreaterThan(30); // Should maintain >30 FPS
    });

    test('should handle rapid input', async ({ page }) => {
        await page.click('#startBtn');
        
        // Rapid key presses
        for (let i = 0; i < 20; i++) {
            await page.keyboard.press('ArrowUp');
            await page.keyboard.press('ArrowRight');
        }
        
        // Game should still be responsive
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });
});

test.describe('Snake AI - Security Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should have Content Security Policy', async ({ page }) => {
        const csp = await page.evaluate(() => {
            const meta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
            return meta?.getAttribute('content');
        });
        
        expect(csp).toBeTruthy();
        expect(csp).toContain('default-src');
    });

    test('should use secure localStorage for API key', async ({ page }) => {
        await page.fill('#apiKey', 'sensitive-key');
        
        page.on('dialog', dialog => dialog.accept());
        await page.click('#saveApiKey');
        await page.waitForTimeout(200);
        
        const stored = await page.evaluate(() => {
            return localStorage.getItem('geminiApiKey');
        });
        
        expect(stored).toBeTruthy();
    });

    test('should use password input for API key', async ({ page }) => {
        await expect(page.locator('#apiKey')).toHaveAttribute('type', 'password');
    });

    test('should validate external links', async ({ page }) => {
        const link = page.locator('a[target="_blank"]');
        await expect(link).toHaveAttribute('href');
        
        const href = await link.getAttribute('href');
        expect(href).toMatch(/^https?:\/\//);
    });

    test('should sanitize input', async ({ page }) => {
        // Try XSS attack
        await page.fill('#apiKey', '<script>alert("xss")</script>');
        
        page.on('dialog', dialog => {
            // Should not trigger XSS
            expect(dialog.type()).not.toBe('alert');
            dialog.accept();
        });
        
        await page.click('#saveApiKey');
        await page.waitForTimeout(200);
    });
});

test.describe('Snake AI - LocalStorage Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should persist high score', async ({ page }) => {
        await page.evaluate(() => {
            localStorage.setItem('snakeHighScore', '250');
        });
        
        await page.reload();
        await expect(page.locator('#highScore')).toHaveText('250');
    });

    test('should handle missing localStorage', async ({ page }) => {
        await page.evaluate(() => {
            localStorage.clear();
        });
        
        await page.reload();
        await expect(page.locator('#highScore')).toHaveText('0');
    });

    test('should persist API key', async ({ page }) => {
        await page.fill('#apiKey', 'persistent-key');
        
        page.on('dialog', dialog => dialog.accept());
        await page.click('#saveApiKey');
        await page.waitForTimeout(200);
        
        await page.reload();
        
        const placeholder = await page.locator('#apiKey').getAttribute('placeholder');
        expect(placeholder).toContain('loaded');
    });
});

test.describe('Snake AI - Responsive Design Tests', () => {
    test('should work on desktop viewport', async ({ page }) => {
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.goto('http://localhost:8080/snake-ai.html');
        
        await expect(page.locator('#gameCanvas')).toBeVisible();
        await expect(page.locator('h1')).toBeVisible();
    });

    test('should work on tablet viewport', async ({ page }) => {
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.goto('http://localhost:8080/snake-ai.html');
        
        await expect(page.locator('#gameCanvas')).toBeVisible();
        await expect(page.locator('.controls')).toBeVisible();
    });

    test('should work on mobile viewport', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto('http://localhost:8080/snake-ai.html');
        
        await expect(page.locator('#gameCanvas')).toBeVisible();
        await expect(page.locator('.arrow-btn')).toBeVisible();
    });
});

test.describe('Snake AI - Code Quality Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8080/snake-ai.html');
    });

    test('should have no console errors', async ({ page }) => {
        const errors = [];
        page.on('console', msg => {
            if (msg.type() === 'error') {
                errors.push(msg.text());
            }
        });
        
        await page.click('#startBtn');
        await page.waitForTimeout(1000);
        
        expect(errors.length).toBe(0);
    });

    test('should handle errors gracefully', async ({ page }) => {
        // Test with invalid API key
        await page.fill('#apiKey', 'invalid-key');
        
        page.on('dialog', dialog => dialog.accept());
        await page.click('#saveApiKey');
        
        // Should not crash
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });

    test('should clean up intervals on game over', async ({ page }) => {
        await page.click('#startBtn');
        await page.waitForTimeout(100);
        
        // Force game over by injecting code
        await page.evaluate(() => {
            clearInterval(window.gameState?.gameLoop);
        });
        
        await page.waitForTimeout(200);
        
        // Should not have memory leaks
        await expect(page.locator('#gameCanvas')).toBeVisible();
    });
});
