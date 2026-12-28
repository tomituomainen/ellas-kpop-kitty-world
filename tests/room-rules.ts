import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { catalog, rooms, spawns } from '../src/content.js';
import type { Def } from '../src/content.js';
import { assessDrop, canMove, cook, decode, drop, find, invite, newGame } from '../src/state.js';
import type { Entity, Game } from '../src/state.js';

function entity(game: Game, id: string) {
  const found = find(game, id);
  assert.ok(found, 'Tuntematon instanssi: ' + id);
  return found;
}

function perform(game: Game, action: string) {
  if (action.startsWith('cook ')) return cook(game, entity(game, action.slice(5)));
  const [source, target] = action.split(' > ');
  assert.ok(source && target, 'Tuntematon toiminto: ' + action);
  entity(game, source);
  entity(game, target);
  const before = structuredClone(game);
  const assessment = assessDrop(game, source, target);
  assert.deepEqual(game, before, 'Arviointi muutti tilaa');
  const result = drop(game, source, 50, 50, target);
  assert.equal(assessment.allowed, result.changed);
  if (!assessment.allowed) assert.equal(result.text, assessment.reason);
  return result;
}

function prepare(game: Game, steps: string) {
  if (steps === '-') return;
  for (const step of steps.split('; ')) {
    if (step === 'aava saapuu') {
      assert.equal(invite(game, 'aava').changed, true);
    } else if (step.startsWith('@')) {
      const item = entity(game, step.slice(1));
      if (item.room === 'away') assert.ok(invite(game,item.id).changed);
      Object.assign(item, { room: game.room, x: 10, y: 70 });
      delete item.parent;
      delete item.link;
      delete item.slot;
    } else if (step.startsWith('+')) {
      const def = step.slice(1) as Def;
      assert.ok(Object.hasOwn(catalog, def) && !find(game, def), step);
      game.entities.push({ id: def, def, room: game.room, x: 10, y: 70 });
    } else if (step.startsWith('dirty ')) {
      entity(game, step.slice(6)).dirty = true;
    } else {
      assert.equal(perform(game, step).changed, true, step);
    }
  }
}

const rows = (markdown: string) => markdown.split(/\r?\n/)
  .filter(line => /^\| [A-Z]\d+ \|/.test(line))
  .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));

export function testRoomRules() {
  for (const page of [{ id: 'README', room: 'cafe' as const }, ...rooms.map(room => ({ id: room.id, room: room.id }))]) {
    const markdown = readFileSync('docs/room-rules/' + page.id + '.md', 'utf8');
    const [rulesText, casesText] = markdown.split('## Testitapaukset');
    assert.ok(casesText, page.id);
    const rules = rows(rulesText);
    const cases = rows(casesText);
    test('Sääntöjen ja kohteiden kattavuus · ' + page.id, () => {
      assert.ok(rules.length > 0);
      assert.equal(new Set(rules.map(([rule]) => rule)).size, rules.length);
      assert.deepEqual(new Set(cases.map(([rule]) => rule)), new Set(rules.map(([rule]) => rule)));
      if (page.id === 'README') return;
      const initial = newGame();
      const fixed = spawns.filter(([id, , room]) => room === page.room && !canMove(entity(initial, id)));
      const targets = rules.flatMap(([rule, cell]) => Array.from(cell.matchAll(/`([a-z0-9-]+)`/g), match => {
        const id = match[1];
        assert.ok(cases.some(([ref, , action]) => ref === rule && action.endsWith(' > ' + id)), rule + ': ' + id);
        return id;
      }));
      assert.equal(new Set(targets).size, targets.length);
      assert.deepEqual(new Set(targets), new Set(fixed.filter(([, def]) => catalog[def].kind !== 'mess').map(([id]) => id)));
    });
    for (const [rule, steps, action, accepted, expected] of cases) {
      test(page.id + ' ' + rule + ' · ' + steps + ' · ' + action, () => {
        assert.ok(accepted === 'kyllä' || accepted === 'ei', accepted);
        const game = newGame();
        game.room = page.room;
        prepare(game, steps);
        const before = structuredClone(game);
        assert.equal(perform(game, action).changed, accepted === 'kyllä');
        if (accepted === 'ei') {
          assert.equal(expected, '-');
          assert.deepEqual(game, before);
          return;
        }
        const saved = decode(JSON.stringify(game));
        const saveExpected = JSON.parse(JSON.stringify(game)) as Game;
        for (const item of saveExpected.entities) {
          if (item.pose === 'read' || item.pose === 'handstand' || item.pose === 'swing') delete item.pose;
        }
        assert.deepEqual(saved, saveExpected);
        assert.ok(saved);
        const outcomes: Record<string, Record<string, unknown> | null> = JSON.parse(expected);
        assert.ok(Object.keys(outcomes).length);
        for (const [id, fields] of Object.entries(outcomes)) {
          const transientPose = fields && ['read','handstand','swing'].includes(String(fields.pose));
          const actual: Game | Entity | undefined = id === '$' ? saved : find(transientPose ? game : saved, id);
          if (fields === null) {
            assert.equal(actual, undefined, id);
            continue;
          }
          assert.ok(actual, id);
          for (const [key, value] of Object.entries(fields)) {
            assert.deepEqual((actual as Record<string, unknown>)[key], value ?? undefined, id + '.' + key);
          }
        }
      });
    }
  }
}
