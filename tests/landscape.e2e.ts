import { devices, expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

const profiles = ['iPhone SE landscape','iPhone SE (3rd gen) landscape','iPad (gen 6) landscape'] as const;
const rooms = ['cafe','kitchen','stage','home'] as const;
const item = (page: Page,id: string) => page.locator('[data-item="'+id+'"]');

async function checkTextLayout(area: Locator, selector: string) {
  const issues = await area.evaluate((area,selector) => {
    const bounds = area.getBoundingClientRect();
    const labels = Array.from(area.querySelectorAll(selector)).flatMap(node => {
      if (!node.textContent?.trim() || !node.getClientRects().length) return [];
      const box = node.getBoundingClientRect();
      return [{text:node.textContent.trim(),box}];
    });
    const issues: string[] = [];
    for (const [index,{text,box}] of labels.entries()) {
      if (box.left < bounds.left-1 || box.right > bounds.right+1 || box.top < bounds.top-1 || box.bottom > bounds.bottom+1) {
        issues.push('Reunan yli: '+text);
      }
      for (const other of labels.slice(index+1)) {
        if (box.left < other.box.right-1 && box.right > other.box.left+1 &&
            box.top < other.box.bottom-1 && box.bottom > other.box.top+1) {
          issues.push(text+' / '+other.text);
        }
      }
    }
    return issues;
  },selector);
  expect(issues).toEqual([]);
}

async function artBounds(sprite: Locator) {
  return sprite.locator('.figure svg > g').first().evaluate((group: SVGGElement) => {
    const box = group.getBBox();
    const matrix = group.getScreenCTM()!;
    const start = new DOMPoint(box.x,box.y).matrixTransform(matrix);
    const end = new DOMPoint(box.x+box.width,box.y+box.height).matrixTransform(matrix);
    return {x:start.x,y:start.y,width:end.x-start.x,height:end.y-start.y,right:end.x,bottom:end.y};
  });
}

for (const profile of profiles) {
  test.describe(profile, () => {
    const { viewport, deviceScaleFactor, userAgent, hasTouch, isMobile } = devices[profile];
    test.use({ viewport, deviceScaleFactor, userAgent, hasTouch, isMobile, reducedMotion: 'reduce' });

    test('Vaakanäkymän huoneet ja vaatekaappi', async ({page},info) => {
      test.skip(info.project.name === 'android-emulaatio', 'Testi käyttää omia kosketusnäyttöprofiileja.');
      await page.goto('./');
      const board = page.locator('#board');
      for (const [index,room] of rooms.entries()) {
        await expect(board).toHaveClass(new RegExp(room === 'kitchen' ? 'kitchen-board' : room+'-board'));
        await page.screenshot({path:info.outputPath(room+'.png'),animations:'disabled',scale:'css'});
        await checkTextLayout(page.locator('.topbar'),'h2, #feedback, .room-chip, .clock');
        await checkTextLayout(board,'.name, .room-art text');
        expect(await page.evaluate(() => [document.documentElement.scrollWidth <= innerWidth,
          document.documentElement.scrollHeight <= innerHeight])).toEqual([true,true]);

        if (room === 'cafe' && viewport.width < 700) {
          const scene = (await board.boundingBox())!;
          const table = await artBounds(item(page,'table'));
          const counter = await artBounds(item(page,'counter'));
          expect(table.right).toBeLessThan(counter.x-20);
          expect(scene.x+scene.width-counter.right).toBeLessThan(32);
          expect(counter.bottom).toBeLessThan(scene.y+scene.height-24);
          const restock = (await item(page,'counter').locator('.fixture-command').boundingBox())!;
          expect(restock.y+restock.height).toBeLessThan((await artBounds(item(page,'cake'))).y+1);
        }
        if (room === 'kitchen') {
          const cup = await artBounds(item(page,'glass'));
          const mop = await artBounds(item(page,'mop'));
          expect(mop.height / cup.height).toBeLessThan(1.9);
          expect((await item(page,'glass').boundingBox())!.width).toBeGreaterThanOrEqual(32);
          await item(page,'fridge').tap();
          await expect(board).toHaveClass(/fridge-open/);
          expect(await page.locator('#kitchen-controls').evaluate(panel => panel.scrollHeight <= panel.clientHeight+1)).toBe(true);
          const fridge = await artBounds(item(page,'fridge'));
          for (const id of ['milk','berry','dough']) {
            const ingredient = await artBounds(item(page,id));
            expect(ingredient.x).toBeGreaterThan(fridge.x);
            expect(ingredient.right).toBeLessThan(fridge.right);
            expect(ingredient.y).toBeGreaterThan(fridge.y);
            expect(ingredient.bottom).toBeLessThan(fridge.bottom);
          }
          await page.screenshot({path:info.outputPath('jaakaappi.png'),animations:'disabled',scale:'css'});
          await page.getByRole('button',{name:'Sulje jääkaappi',exact:true}).tap();
        }
        if (index < rooms.length-1) await page.locator('[data-action="route:right"]').press('Enter');
      }
      await item(page,'cabinet').tap();
      const cabinet = page.getByRole('dialog',{name:'Vaatekaappi'});
      await expect(cabinet).toBeVisible();
      await expect(cabinet.getByRole('group',{name:'Asut'}).getByRole('button')).toHaveCount(3);
      expect(await cabinet.evaluate(dialog => dialog.scrollHeight <= dialog.clientHeight+1)).toBe(true);
      expect((await cabinet.boundingBox())!.height).toBeLessThan(220);
      await page.screenshot({path:info.outputPath('vaatekaappi.png'),animations:'disabled',scale:'css'});
      const outfit = cabinet.locator('[data-action="home-wear:gym"]');
      await outfit.tap();
      await expect(outfit).toHaveAttribute('aria-pressed','true');
    });
  });
}
