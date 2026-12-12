export const bowls = [
  { size: '1 L', name: 'Ribbed glass with coral lid', photos: [8, 6, 3] },
  { size: '1.5 L', name: 'Rectangular glass with aqua clips', photos: [1, 5, 0] },
  { size: '2 L', name: 'Deep round glass with green handle', photos: [7, 4, 2] },
  { size: '2.6 L', name: 'Deep rectangular glass with charcoal clips', photos: [12, 13] },
];

export const sets = [
  { id: 'mix', name: 'A Little of Everything', count: 6, mix: [2, 2, 2], price: 129000, regular: 158500,
    use: 'Two each of the 1 L, 1.5 L, 2 L and 2.6 L bowls for packed lunches, dinner leftovers and a big pot of stew.' },
  { id: 'soup', name: 'Soup Pot Sundays', count: 6, mix: [0, 0, 6], price: 140000, regular: 187000,
    use: 'Six deep bowls for generous batches of egusi, ogbono and your favourite stews.' },
  { id: 'dinner', name: 'Dinner for Later', count: 6, mix: [0, 3, 3], price: 137000, regular: 171000,
    use: 'Keep rice and sides in three medium bowls and mains in three deep bowls.' },
  { id: 'midweek', name: 'Midweek Meals', count: 6, mix: [0, 6, 0], price: 127000, regular: 156000,
    use: 'Six matching rectangular bowls for generous portions of pasta, rice and beans.' },
  { id: 'batch', name: 'The Big Batch Duo', count: 6, mix: [0, 0, 3, 3], price: 146000, regular: 192000,
    use: 'Pack stew in the round bowls and family portions of rice in the larger ones.' },
  { id: 'bulk', name: 'The Ultimate Bulk Set', count: 6, mix: [0, 0, 0, 6], price: 196000, regular: 296000,
    use: 'Six extra-large bowls for big pots of soup, stew and jollof rice.' },
  { id: 'family', name: 'The Family Feast', count: 8, mix: [2, 3, 3], price: 156000, regular: 215500,
    use: 'Pack lunches, save side dishes and portion out three big batches of soup.' },
  { id: 'lunch', name: 'Lunchbox Club', count: 8, mix: [8, 0, 0], price: 135000, regular: 177000,
    use: 'Pack individual lunches or divide one big cook into eight smaller portions.' },
  { id: 'classic', name: 'Kitchen Classics', count: 12, mix: [], price: 125000, regular: 135000,
    use: 'Our original set for snacks, sauces and leftovers, from 150 ml to 1,040 ml.' },
];

export type BowlSet = typeof sets[number];
export const money = (value: number) => '₦' + value.toLocaleString('en-NG');

export function contents(set: BowlSet) {
  if (!set.mix.length) return '4 square, 4 round and 4 rectangular bowls';
  return set.mix.flatMap((qty, i) => qty ? [qty + ' bowls (' + bowls[i].size + ')'] : []).join(' · ');
}
