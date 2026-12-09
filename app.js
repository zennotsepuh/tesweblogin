// distance to the EDGE of
// the button, not its centre 
const ex = Math.max(
Math.abs(dx) - hw, 0);
// cornered? spend the
// clanped axis on the free
// one so it runs along
// the wall instead of
// waiting to be clicked
T.x = clamp(kx = spilly
 * .9 * (dx > 0 ?- 1 : 1));
