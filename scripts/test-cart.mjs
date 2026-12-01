import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

// Exercise the cart's actual pure modules without adding a browser/test dependency.
const compiled = mkdtempSync(join(tmpdir(), 'smece-cart-test-'));
for (const name of ['crepes-menu', 'menu', 'modifiers', 'cart-model', 'fulfillment']) {
  const source = readFileSync(new URL(`../app/naruci/${name}.ts`, import.meta.url), 'utf8');
  const result = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  writeFileSync(join(compiled, `${name}.js`), result.outputText);
}
const require = createRequire(import.meta.url);
const { menu, promoCombo, resolveMenuItem } = require(join(compiled, 'menu.js'));
const { emptySelection, normalizeSelection, optionGroups, canCustomize, unitPrice } = require(join(compiled, 'modifiers.js'));
const { makeLine, addLine, changeLine, replaceLine, restoreCart, migrateCart, priceCart, maxQuantity } = require(join(compiled, 'cart-model.js'));
const { getCartVenues } = require(join(compiled, 'fulfillment.js'));
process.on('exit', () => rmSync(compiled, { recursive: true, force: true }));
const selection = (optionIds = [], omitted = [], note = '') => ({ optionIds, omitted, note });
const total = cart => priceCart(cart).reduce((sum, line) => sum + line.total, 0);

test('paid extras and drinks are charged per portion on both giros and burgers', () => {
  const gyros = makeLine('giros-pita', selection(['kajmak', 'coca-cola']), 2);
  const burger = makeLine('burger-klasik', selection(['sprza', 'cola-zero']), 1);
  const plain = makeLine('giros-pita');
  assert.equal(priceCart([gyros])[0].unitPrice, 920);
  assert.equal(priceCart([gyros])[0].total, 1840);
  assert.equal(priceCart([burger])[0].unitPrice, 1020);
  assert.equal(total([gyros, plain, burger]), 3450);
});

test('same dish with different additions, omissions or notes stays separate', () => {
  const variants = [emptySelection(), selection(['kajmak']), selection([], ['Crveni luk']), selection([], [], 'Sos odvojeno')];
  const cart = variants.reduce((lines, value) => addLine(lines, makeLine('giros-pita', value)), []);
  assert.equal(cart.length, 4);
  assert.equal(new Set(cart.map(line => line.key)).size, 4);
  assert.equal(total(cart), 4 * 590 + 150);
});

test('identical choices merge regardless of click order, and quantity changes target just that variant', () => {
  let cart = addLine([], makeLine('giros-pita', selection(['kajmak', 'tartar']), 2));
  cart = addLine(cart, makeLine('giros-pita', selection(['tartar', 'kajmak']), 1));
  cart = addLine(cart, makeLine('giros-pita'));
  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 3);
  cart = changeLine(cart, cart[1].key, -1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);
});

test('editing updates prices, merges an identical existing variant and retains other dishes', () => {
  const customized = makeLine('giros-pita', selection(['kajmak']), 2);
  const plain = makeLine('giros-pita');
  const burger = makeLine('burger-klasik');
  const edited = replaceLine([customized, plain, burger], customized.key, emptySelection(), 2);
  assert.equal(edited.length, 2);
  assert.equal(edited.find(line => line.productId === 'giros-pita').quantity, 3);
  assert.equal(total(edited), 590 * 3 + 690);
});

test('saved baskets restore choices and recalculate current catalog prices rather than trusting stored amounts', () => {
  const line = makeLine('burger-klasik', selection(['sprza', 'cola-zero'], ['Crveni luk'], 'Sos odvojeno'), 2);
  const restored = restoreCart({ version: 2, lines: [{ ...line, key: 'fake', unitPrice: 1, total: 1 }] });
  assert.deepEqual(restored, [line]);
  assert.equal(total(restored), 2040);
  assert.equal(priceCart(restored)[0].selection.note, 'Sos odvojeno');
});

test('invalid saved options and quantities are rejected and all selection limits hold', () => {
  const item = menu.find(item => item.id === 'giros-pita');
  const raw = selection(optionGroups(item).flatMap(group => group.options.map(option => option.id)).concat(['invented', 'extra-cheddar']), ['Pita', 'Crveni luk', 'not-real'], 'x'.repeat(240));
  const normalized = normalizeSelection(item, raw);
  for (const group of optionGroups(item)) assert.ok(group.options.filter(option => normalized.optionIds.includes(option.id)).length <= group.max);
  assert.ok(!normalized.optionIds.includes('invented'));
  assert.ok(!normalized.optionIds.includes('extra-cheddar'));
  assert.ok(!normalized.omitted.includes('Crveni luk')); // Added onion takes precedence.
  assert.equal(normalized.note.length, 200);
  const lines = restoreCart({ version: 2, lines: [
    { productId: 'giros-pita', quantity: 2, selection: raw },
    { productId: 'unknown', quantity: 3 },
    { productId: 'sushi-nutela-banana', quantity: 1 },
    { productId: 'slana-sushi-grcka', quantity: 1 },
    { productId: 'palacinka-rolovana', quantity: 1 },
    { productId: 'palacinka-povrce', quantity: 1 },
    { productId: 'burger-klasik', quantity: -1 },
    { productId: 'burger-klasik', quantity: 1.5 },
    { productId: 'burger-klasik', quantity: '2' },
  ] });
  assert.equal(lines.length, 1);
  assert.equal(lines[0].quantity, 2);
});

test('legacy basket migrates without losing meals, while invalid entries are dropped', () => {
  const migrated = migrateCart({ 'giros-pita': 2, 'burger-klasik': 1, 'palacinka-klasik': 3, unknown: 9, 'giros-veliki': -1 });
  assert.equal(migrated.length, 3);
  assert.equal(migrated.reduce((sum, line) => sum + line.quantity, 0), 6);
  assert.equal(total(migrated), 590 * 2 + 690 + 390 * 3);
  assert.ok(migrated.every(line => line.selection.optionIds.length === 0));
});

test('quantity cap and sweet extra sanitization stay consistent', () => {
  const item = menu.find(item => item.id === 'slatka-nutela');
  const line = makeLine(item.id, selection(['kajmak', 'cola-zero'], ['Sir'], 'x'), 999);
  assert.deepEqual(line.selection, selection([], [], 'x'));
  assert.equal(line.quantity, maxQuantity);
  assert.equal(addLine([line], line)[0].quantity, maxQuantity);
  assert.equal(changeLine([line], line.key, 1)[0].quantity, maxQuantity);
  assert.deepEqual(changeLine([line], line.key, -maxQuantity), []);
  assert.deepEqual(restoreCart(null), []);
});

test('promo combo keeps its advertised price through additions, quantities and saved baskets', () => {
  const line = makeLine(promoCombo.id, selection(['coca-cola', 'kajmak'], ['Crveni luk']), 2);
  assert.equal(canCustomize(promoCombo), false);
  assert.deepEqual(line.selection, emptySelection());
  assert.equal(priceCart([line])[0].unitPrice, promoCombo.price);
  assert.equal(total([line]), promoCombo.price * 2);
  const restored = restoreCart({ version: 2, lines: [{ ...line, total: 1, unitPrice: 1 }] });
  assert.equal(total(restored), promoCombo.price * 2);
  const plainGyrosWithDrink = makeLine('giros-pita', selection(['coca-cola']));
  assert.equal(total([plainGyrosWithDrink]), 770);
  assert.equal(total([line, plainGyrosWithDrink]), promoCombo.price * 2 + 770);
  assert.equal(priceCart([line])[0].item.ingredients.length, 3);
});

test('giros and burgers share one pickup venue, while all pancakes use the creperie', () => {
  assert.deepEqual(getCartVenues([makeLine('giros-pita'), makeLine('burger-klasik')]), ['savory']);
  assert.deepEqual(getCartVenues([makeLine('palacinka-cokolada'), makeLine('palacinka-slana'), makeLine('slana-proteinska')]), ['crepes']);
  assert.deepEqual(getCartVenues([]), []);
});

test('adding a sweet or savory pancake to giros requires two venues without changing meal prices', () => {
  for (const pancake of ['palacinka-cokolada', 'palacinka-slana']) {
    const cart = [makeLine('giros-pita', selection(['coca-cola'])), makeLine(pancake)];
    const before = total(cart);
    assert.deepEqual(getCartVenues(cart), ['savory', 'crepes']);
    assert.equal(total(cart), before);
  }
});

test('the giros and pancake promo alone requires delivery despite its giros category', () => {
  const cart = [makeLine(promoCombo.id)];
  assert.deepEqual(getCartVenues(cart), ['savory', 'crepes']);
  assert.equal(total(cart), promoCombo.price);
});

test('removing the last item from the other venue restores pickup eligibility', () => {
  const giros = makeLine('giros-pita');
  const pancake = makeLine('palacinka-slana');
  const mixed = [giros, pancake];
  assert.deepEqual(getCartVenues(changeLine(mixed, giros.key, -1)), ['crepes']);
  assert.deepEqual(getCartVenues(changeLine(mixed, pancake.key, -1)), ['savory']);
  const withCombo = [...mixed, makeLine(promoCombo.id)];
  assert.deepEqual(getCartVenues(changeLine(withCombo, giros.key, -1)), ['savory', 'crepes']);
});

test('restored baskets recalculate venue restrictions from the catalog', () => {
  const restored = restoreCart({ version: 2, lines: [{ ...makeLine(promoCombo.id), venues: ['savory'] }] });
  assert.deepEqual(getCartVenues(restored), ['savory', 'crepes']);
  assert.deepEqual(getCartVenues([{ ...makeLine('giros-pita'), quantity: 0 }, makeLine('palacinka-cokolada')]), ['crepes']);
});


test('confirmed creperie catalog has unique IDs and contains no drink items', () => {
  const crepes = menu.filter(item => item.menuGroup);
  assert.equal(crepes.length, 95);
  assert.equal(new Set(menu.map(item => item.id)).size, menu.length);
  for (const item of crepes) {
    assert.ok(Number.isInteger(item.price) && item.price > 0, item.id);
    assert.deepEqual(item.venues, ['crepes']);
    assert.ok(['slatko','slano','dorucak'].includes(item.course));
    assert.ok(!/smoothie|šejk|limunada|ledeni čaj|ceđeni sok/i.test(item.name));
  }
  assert.equal(resolveMenuItem('slatka-nutela').price, 390);
  assert.equal(resolveMenuItem('slatka-dubai-malina').price, 850);
  assert.equal(resolveMenuItem('upgrade-bajadera').price, 800);
  assert.equal(resolveMenuItem('dorucak-proteinski-8').price, 700);
});

test('sweet extras use supplied prices, are per portion, and survive restoration and edits', () => {
  const sweet = makeLine('slatka-nutela', selection(['cream-nutella', 'cream-pistac', 'fruit-malina']), 2);
  assert.equal(priceCart([sweet])[0].unitPrice, 880);
  assert.equal(total([sweet]), 1760);
  const restored = restoreCart({version:2, lines:[{...sweet,total:1}]});
  assert.equal(total(restored), 1760);
  assert.deepEqual(restored[0].selection.optionIds, ['cream-nutella','cream-pistac','fruit-malina']);
  const edited = replaceLine(restored, restored[0].key, selection(['cream-kinder']), 3);
  assert.equal(total(edited), (390+160)*3);
  assert.equal(addLine([sweet],makeLine('slatka-nutela')).length, 2);
});

test('sweet choices reject savory extras and drinks, and only one ice cream flavor is billed', () => {
  const item = resolveMenuItem('slatka-nutela');
  const normalized = normalizeSelection(item, selection(['coca-cola','kajmak','tartar','ice-vanila','ice-linolada'],['Sir']));
  assert.deepEqual(normalized.optionIds,['ice-vanila']);
  assert.deepEqual(normalized.omitted,[]);
  assert.equal(unitPrice(item,normalized),510);
  assert.equal(unitPrice(item,selection(['ice-linolada'])),530);
  assert.equal(unitPrice(item,selection(['ice-none'])),390);
  assert.ok(!optionGroups(item).some(group=>group.id==='drinks'));
});

test('Baba Jokine defaults to a mix and preserves the chosen box flavor separately', () => {
  const plain=makeLine('baba-jokine');
  assert.deepEqual(plain.selection.optionIds,['flavor-0']);
  const other=makeLine('baba-jokine',selection(['flavor-3','cream-oreo']));
  assert.equal(priceCart([other])[0].unitPrice,570);
  assert.equal(addLine([plain],other).length,2);
  assert.deepEqual(restoreCart({version:2,lines:[other]}),[other]);
});

test('all new creperie categories keep the correct pickup venue and legacy pancake IDs migrate', () => {
  for (const id of ['slana-classic','tortilja-sefova','sendvic-diavola','dorucak-balkanski','bubble-oreo','gelato-nutella-dream']) {
    assert.deepEqual(getCartVenues([makeLine(id)]),['crepes'],id);
  }
  const legacy = restoreCart({version:2,lines:[{productId:'palacinka-cokolada',quantity:2}]});
  assert.equal(legacy[0].productId,'slatka-nutela');
  assert.equal(total(legacy),780);
});
