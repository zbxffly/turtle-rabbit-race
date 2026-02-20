const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1024, height: 768 });

  console.log('🎮 启动游戏...');

  // 访问游戏
  await page.goto('file:///root/.openclaw/workspace/turtle-rabbit-race/index.html');
  
  // 等待页面加载
  await page.waitForSelector('.race-track', { timeout: 5000 });
  
  console.log('✅ 游戏加载完成');
  
  // 截图1: 初始状态
  await page.screenshot({ path: '/root/.openclaw/workspace/turtle-rabbit-race/screenshots/1-initial.png' });
  console.log('📸 截图1: 初始状态');

  // 选择乌龟
  await page.click('#btnTurtle');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/root/.openclaw/workspace/turtle-rabbit-race/screenshots/2-selected-turtle.png' });
  console.log('📸 截图2: 选择乌龟');

  // 开始游戏
  await page.click('#btnStart');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/root/.openclaw/workspace/turtle-rabbit-race/screenshots/3-start-game.png' });
  console.log('📸 截图3: 开始游戏');

  // 模拟空格键前进 (多次)
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press('Space');
    await page.waitForTimeout(300);
    
    // 检查是否获胜
    const winner = await page.evaluate(() => {
      const status = document.getElementById('status').textContent;
      return status.includes('赢') || status.includes('输');
    });
    
    if (winner) {
      console.log('🏁 比赛结束！');
      break;
    }
  }

  // 最终截图
  await page.screenshot({ path: '/root/.openclaw/workspace/tirtle-rabbit-race/screenshots/4-finish.png' });
  console.log('📸 截图4: 比赛结束');

  await browser.close();
  console.log('✅ 测试完成，截图已保存！');
})();
