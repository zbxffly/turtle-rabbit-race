const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('🎭 启动Playwright...');

  // 创建截图目录
  const screenshotDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  const browser = await chromium.launch({
    headless: true,  // 无头模式
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: { width: 1200, height: 800 }
  });

  const page = await context.newPage();

  try {
    console.log('📄 加载游戏...');
    await page.goto('file:///root/.openclaw/workspace/turtle-race-race/index.html');

    // 等待游戏加载
    try {
      await page.waitForSelector('.race-track', { timeout: 10000 });
      await page.waitForTimeout(2000);
    } catch (e) {
      console.log('⚠️ 选择器超时，继续...');
    }

    // 截图1: 初始状态
    await page.screenshot({ 
      path: path.join(screenshotDir, '1-initial.png'),
      fullPage: true 
    });
    console.log('📸 截图1: 初始状态 ✅');

    // 选择乌龟 - 使用JavaScript直接点击
    try {
      await page.evaluate(() => {
        document.getElementById('btnTurtle').click();
      });
      await page.waitForTimeout(1000);
    } catch (e) {
      console.log('⚠️ 选择乌龟失败:', e.message);
    }
    
    await page.screenshot({ 
      path: path.join(screenshotDir, '2-selected-turtle.png'),
      fullPage: true 
    });
    console.log('📸 截图2: 选择角色 ✅');

    // 开始游戏
    try {
      await page.evaluate(() => {
        document.getElementById('btnStart').click();
      });
      await page.waitForTimeout(1000);
    } catch (e) {
      console.log('⚠️ 开始游戏失败:', e.message);
    }
    
    await page.screenshot({ 
      path: path.join(screenshotDir, '3-start-game.png'),
      fullPage: true 
    });
    console.log('📸 截图3: 比赛开始 ✅');

    // 模拟游戏 - 简化版本
    let finished = false;
    let steps = 0;
    const maxSteps = 25;

    while (!finished && steps < maxSteps) {
      // 按空格键
      try {
        await page.keyboard.press('Space');
      } catch (e) {
        console.log('⚠️ 按键失败，跳过');
      }
      
      await page.waitForTimeout(400);
      steps++;

      // 检查是否获胜
      try {
        const status = await page.evaluate(() => {
          const text = document.getElementById('status').textContent;
          return {
            finished: text.includes('赢') || text.includes('输'),
            text: text
          };
        });

        if (status.finished) {
          finished = true;
          console.log(`🏁 比赛结束！`);
          console.log(`   结果: ${status.text}`);
          break;
        }
      } catch (e) {
        console.log('⚠️ 检查状态失败，继续...');
      }

      // 每5步截图一张
      if (steps % 5 === 0) {
        await page.screenshot({ 
          path: path.join(screenshotDir, `4-progress-${steps}.png`),
          fullPage: true 
        });
        console.log(`📸 进度截图: ${steps}/${maxSteps} (${Math.floor(steps/maxSteps*100)}%)`);
      }
    }

    // 最终截图
    await page.screenshot({ 
      path: path.join(screenshotDir, '5-finish.png'),
      fullPage: true 
    });
    console.log('📸 截图5: 比赛结束 ✅');

    console.log('');
    console.log('🎉 所有截图已完成！');
    console.log(`📁 截图目录: ${screenshotDir}/`);
    console.log('');
    
    // 列出所有截图
    const files = fs.readdirSync(screenshotDir).sort();
    console.log('📸 生成的截图:');
    files.forEach((file, index) => {
      const filePath = path.join(screenshotDir, file);
      const stats = fs.statSync(filePath);
      console.log(`   ${index + 1}. ${file} (${Math.round(stats.size / 1024)}KB)`);
    });

  } catch (error) {
    console.error('❌ 错误:', error.message);
    console.error(error.stack);
  } finally {
    await browser.close();
    console.log('🎬 浏览器已关闭');
  }
})();
