const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function runGameAndScreenshot() {
  console.log('🎮 启动龟兔赛跑游戏...');
  
  const browser = await puppeteer.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });

  // 创建截图目录
  const screenshotDir = '/root/.openclaw/workspace/turtle-rabbit-race/screenshots';
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }

  try {
    console.log('📄 加载游戏页面...');
    await page.goto('file:///root/.openclaw/workspace/turtle-rabbit-race/index.html', {
      waitUntil: 'networkidle0'
    });

    // 等待游戏加载
    await page.waitForSelector('.race-track', { timeout: 5000 });

    // 截图1: 初始状态
    await page.screenshot({ 
      path: path.join(screenshotDir, '1-initial.png'),
      fullPage: true 
    });
    console.log('📸 截图1: 初始状态');

    // 选择乌龟
    await page.click('#btnTurtle');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: path.join(screenshotDir, '2-selected-turtle.png'),
      fullPage: true 
    });
    console.log('📸 截图2: 选择乌龟');

    // 开始游戏
    await page.click('#btnStart');
    await page.waitForTimeout(1000);
    
    await page.screenshot({ 
      path: path.join(screenshotDir, '3-start-game.png'),
      fullPage: true 
    });
    console.log('📸 截图3: 比赛开始');

    // 模拟游戏 - 乌龟前进
    let finished = false;
    let steps = 0;
    const maxSteps = 35;

    while (!finished && steps < maxSteps) {
      // 按空格键
      await page.keyboard.press('Space');
      await page.waitForTimeout(400);
      steps++;

      // 检查是否获胜
      const status = await page.evaluate(() => {
        const text = document.getElementById('status').textContent;
        return text.includes('赢') || text.includes('输');
      });

      if (status) {
        finished = true;
        break;
      }

      // 每隔5步截一张图
      if (steps % 5 === 0) {
        await page.screenshot({ 
          path: path.join(screenshotDir, `4-progress-${steps}.png`),
          fullPage: true 
        });
        console.log(`📸 进度截图: ${steps}/${maxSteps}`);
      }
    }

    // 最终截图
    await page.screenshot({ 
      path: path.join(screenshotDir, '5-finish.png'),
      fullPage: true 
    });
    console.log('📸 截图5: 比赛结束');

    console.log('✅ 游戏完成！截图已保存到:');
    console.log(`   ${screenshotDir}/`);

  } catch (error) {
    console.error('❌ 错误:', error.message);
  } finally {
    await browser.close();
    console.log('🎬 浏览器已关闭');
  }
}

// 运行游戏测试
runGameAndScreenshot().catch(err => {
  console.error('💥 执行失败:', err);
  process.exit(1);
});
