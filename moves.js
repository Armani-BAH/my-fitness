// The moving coach: a jointed figure drawn as SVG. Each exercise in MOVES is a list of poses, and the figure glides between them.
// Lengths are fixed and knees and elbows are worked out from where the feet and hands are, so limbs never stretch.
// Pose: h hip [x,y] | a angle from hip to shoulder (90 = upright) | c bend of the back | hd head angle | H,J near and far hand | F,G near and far ankle
//       t,u angle of near and far foot | e knee and elbow sides [near knee, far knee, near elbow, far elbow] | d seconds to get here | w seconds to wait
const COACH = (() => {
  const T = 52, UA = 28, FA = 26, TH = 42, SH = 42, R = Math.PI / 180;
  const ik = (a, b, l1, l2, s) => { let x = b[0] - a[0], y = b[1] - a[1], d = Math.hypot(x, y) || .01; const m = l1 + l2 - .3, lo = Math.abs(l1 - l2) + .3, q = d > m ? m / d : d < lo ? lo / d : 1; x *= q; y *= q; d *= q; const p = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - p * p)) * s; return [[a[0] + x / d * p - y / d * h, a[1] + y / d * p + x / d * h], [a[0] + x, a[1] + y]]; };
  const mix = (a, b, k) => a + (b - a) * k, mix2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), a[2]];
  const polar = (o0, a, o1, b, k) => { const A = Math.atan2(a[1] - o0[1], a[0] - o0[0]); let B = Math.atan2(b[1] - o1[1], b[0] - o1[0]); while (B - A > Math.PI) B -= 2 * Math.PI; while (B - A < -Math.PI) B += 2 * Math.PI; const r = mix(Math.hypot(a[0] - o0[0], a[1] - o0[1]), Math.hypot(b[0] - o1[0], b[1] - o1[1]), k), g = mix(A, B, k); return [r * Math.cos(g), r * Math.sin(g)]; };
  const full = p => { const q = { c: 0, t: 0, u: p.t || 0, e: [1, 1, -1, -1], d: 1, w: .25, ...p }; q.hd ??= q.a; q.J ??= q.H; q.G ??= q.F; return q; };
  const sho = p => [p.h[0] + T * Math.cos(p.a * R), p.h[1] + T * Math.sin(p.a * R)];
  const head = p => { const s = sho(p); return [s[0] + 18 * Math.cos(p.hd * R), s[1] + 18 * Math.sin(p.hd * R)]; };
  const hand = (p, h) => { if (h[2] !== 'h') return h; const k = head(p); return [k[0] + h[0], k[1] + h[1]]; };
  const at = (m, t) => { // pose at time t of the loop
    const P = m.P ||= m.poses.map(full), n = P.length; if (n === 1) return P[0]; const len = P.reduce((s, p) => s + p.d + p.w, 0); t %= len;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; if (t < a.w) return a; t -= a.w; if (t < b.d) { let k = t / b.d; k = k * k * (3 - 2 * k); const o = { ...a }; for (const f of ['a', 'c', 'hd', 't', 'u']) o[f] = mix(a[f], b[f], k); o.h = mix2(a.h, b.h, k); for (const f of ['H', 'J', 'F', 'G']) o[f] = mix2(a[f], b[f], k);
      if (m.arc) { const sa = sho(a), sb = sho(b), so = sho(o); if (m.arc.includes('h')) for (const f of ['H', 'J']) { const z = m.front ? (f === 'H' ? 15 : -15) : 0, v = polar([sa[0] + z, sa[1] - 2], a[f], [sb[0] + z, sb[1] - 2], b[f], k); o[f] = [so[0] + z + v[0], so[1] - 2 + v[1]]; } if (m.arc.includes('f')) for (const f of ['F', 'G']) { const v = polar(a.h, a[f], b.h, b[f], k); o[f] = [o.h[0] + v[0], o.h[1] + v[1]]; } }
      return o; } t -= b.d; } return P[0]; };
  let off = 0; const X = x => (x + 160 + off).toFixed(1), Y = y => (212 - y).toFixed(1), L = (l, w, c) => `<path d="M${l.map(p => X(p[0]) + ' ' + Y(p[1])).join('L')}" stroke="${c}" stroke-width="${w}"/>`;
  const PROP = {
    chair: x => `<path d="M${X(x - 24)} ${Y(45)}H${X(x + 24)}M${X(x - 21)} ${Y(44)}V${Y(0)}M${X(x + 21)} ${Y(44)}V${Y(0)}M${X(x - 24)} ${Y(45)}V${Y(94)}" stroke="var(--fw)" stroke-width="7"/>`,
    sofa: x => `<path d="M${X(x)} ${Y(41)}H${X(x + 62)}M${X(x)} ${Y(9)}H${X(x + 62)}" stroke="var(--fw)" stroke-width="8"/><path d="M${X(x)} ${Y(26)}H${X(x + 62)}" stroke="var(--fw)" stroke-width="34" opacity=".75"/>`,
    wall: x => `<path d="M${X(x)} ${Y(0)}V${Y(205)}" stroke="var(--fw)" stroke-width="9"/>`,
    step: x => `<path d="M${X(x)} ${Y(9)}H${X(x + 50)}" stroke="var(--fw)" stroke-width="20" stroke-linecap="butt"/>`,
  };
  const held = { bottle: (p, v) => `<path d="M${X(p[0] - (v ? 0 : 7))} ${Y(p[1] - (v ? 7 : 0))}L${X(p[0] + (v ? 0 : 7))} ${Y(p[1] + (v ? 7 : 0))}" stroke="var(--c)" stroke-width="10"/><path d="M${X(p[0] + (v ? 0 : 11))} ${Y(p[1] + (v ? 11 : 0))}h.1" stroke="var(--fw)" stroke-width="7"/>`, pack: p => `<path d="M${X(p[0])} ${Y(p[1] - 5)}V${Y(p[1] - 15)}" stroke="var(--m1)" stroke-width="26"/><path d="M${X(p[0] - 5)} ${Y(p[1] - 12)}h9" stroke="#ffc329" stroke-width="4"/>` };
  function frame(m, t) {
    off = m.dx || 0; const p = at(m, t), f = m.front, s = sho(p), sw = f ? 15 : 0, hw = f ? 8 : 0, k = head(p), e = p.e;
    const leg = (hp, an, side, ft, shade) => { const [kn, q] = ik(hp, an, TH, SH, side), v = [Math.cos(ft * R), Math.sin(ft * R)], z = f ? 7 : 14, c = f ? 0 : 3; return L([hp, kn], 16, shade ? 'var(--f3)' : 'var(--f2)') + L([kn, q], 11, shade ? 'var(--s2)' : 'var(--s1)') + L([[q[0] - v[0] * c, q[1] - v[1] * c - (Math.abs(v[1]) < .5 ? 2 : 0)], [q[0] + v[0] * z, q[1] + v[1] * z - (Math.abs(v[1]) < .5 ? 2 : 0)]], 9, shade ? 'var(--h2)' : 'var(--h1)'); };
    const arm = (sp, h, side, shade, front) => { h = hand(p, h); const [el, q] = ik(sp, h, UA, FA, side); return L([sp, el], 11, shade ? 'var(--t2)' : 'var(--t1)') + L([el, q], 8, shade ? 'var(--s2)' : 'var(--s1)') + `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="5" fill="${shade ? 'var(--s2)' : 'var(--s1)'}"/>` + (m.hold && (front || m.both) ? held[m.hold](q, m.upright) : ''); };
    const mid = [(p.h[0] + s[0]) / 2 - Math.sin(p.a * R) * p.c * 2, (p.h[1] + s[1]) / 2 + Math.cos(p.a * R) * p.c * 2];
    const body = `<path d="M${X(p.h[0])} ${Y(p.h[1] + (f ? 9 : 0))}Q${X(mid[0])} ${Y(mid[1])} ${X(s[0])} ${Y(s[1])}" stroke="var(--t1)" stroke-width="${f ? 30 : 23}"/>` + (f ? L([[s[0] - 14, s[1] - 2], [s[0] + 14, s[1] - 2]], 14, 'var(--t1)') : '') + L([[p.h[0] - hw, p.h[1]], [p.h[0] + hw, p.h[1]]], f ? 17 : 19, 'var(--f2)');
    const g = p.hd * R, hx = [k[0] - Math.sin(g) * (f ? 0 : 3) + Math.cos(g) * 3.500, k[1] + Math.cos(g) * (f ? 0 : 3) + Math.sin(g) * 3.500];
    const hd = L([s, k], 9, 'var(--s2)') + `<circle cx="${X(hx[0])}" cy="${Y(hx[1])}" r="11.500" fill="var(--h1)"/><circle cx="${X(k[0] + (f ? 0 : Math.sin(g) * 1.500))}" cy="${Y(k[1] - (f ? 1.500 : Math.cos(g) * 1.500))}" r="10" fill="var(--s1)"/>` + (f ? [-3.500, 3.500] : [0]).map(z => { const q = f ? [k[0] + z, k[1] + 1] : [k[0] + Math.sin(g) * 6.500 + Math.cos(g) * 2, k[1] - Math.cos(g) * 6.500 + Math.sin(g) * 2]; return `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="1.400" fill="var(--h1)"/>`; }).join('');
    const NL = leg([p.h[0] + hw, p.h[1]], p.F, e[0], p.t), FL = leg([p.h[0] - hw, p.h[1]], p.G, e[1], p.u, !f), NA = arm([s[0] + sw, s[1] - (f ? 2 : 0)], p.H, e[2], 0, 1), FA_ = arm([s[0] - sw, s[1] - (f ? 2 : 0)], p.J, e[3], !f, f);
    return (m.props || []).map(([n, x]) => PROP[n](x)).join('') + `<path d="M8 217H312" stroke="var(--fw)" stroke-width="3"/>` + (f ? FL + NL + body + hd + FA_ + NA : FA_ + FL + body + hd + NL + NA);
  }
  const loop = m => (m.P ||= m.poses.map(full)).reduce((s, p) => s + p.d + p.w, 0);
  // Exercises on the floor are shown closer
  const box = m => m.B ||= Math.max(...(m.poses.map(full)).flatMap(p => [head(p)[1] + 12, hand(p, p.H)[1], hand(p, p.J)[1], p.F[1], p.G[1]])) < 128 && !m.props ? '26 38 268 187.500' : '0 1 320 224';
  return { frame, box, at, full, sho, head, hand, loop, len: { T, arm: UA + FA, leg: TH + SH } };
})();
// Small helpers for writing poses. body: straight line from the toes to the shoulder, as in a push up
const body = (ax, ay, sy, len = 136) => { const g = Math.asin((sy - ay) / len), l = len - 52; return { h: [ax + l * Math.cos(g), ay + l * Math.sin(g)], a: g * 180 / Math.PI }; };
const swap = p => ({ ...p, H: p.J ?? p.H, J: p.H, F: p.G ?? p.F, G: p.F, t: p.u ?? p.t, u: p.t, ...(p.e ? { e: [p.e[1], p.e[0], p.e[3], p.e[2]] } : {}) });

const ST = { h: [0, 90], a: 90, H: [5, 91], F: [0, 7] }, SQ = { h: [-34, 46], a: 60, hd: 78, H: [42, 96], F: [0, 7] };
const LIE = { h: [0, 11], a: 180, hd: 176, F: [48, 7] }, QUAD = { h: [-20, 49], a: 6, hd: 0, H: [34, 4], F: [-62, 6], t: 180 };
const PU = { ...body(-78, 17, 58), H: [54, 4], F: [-78, 17], t: -75, hd: 24 }, PD = { ...body(-78, 17, 24), H: [50, 4], F: [-78, 17], t: -75, hd: 8 };
const FP = { ...body(-78, 17, 35), H: [80, 6], F: [-78, 17], t: -75, hd: 14 };
const DB = { h: [0, 11], a: 180, hd: 176, H: [-48, 64], F: [42, 53], t: 80 }, dbx = { ...DB, J: [-103, 16], F: [81, 20], G: [42, 53], H: [-48, 64], w: .4, d: 1.300 };
const RUN = { h: [0, 92], a: 86, H: [-20, 112], J: [27, 126], F: [37, 52], G: [0, 9], t: -10, u: 0, w: 0, d: .32 };
const kn = body(-50, 9, 58, 94), kn2 = body(-50, 9, 23, 94), kleg = q => ({ F: [-76, 36], t: 120 });
const MOVES = {
  'Bodyweight squat': { poses: [ST, { ...SQ, d: 1.400 }] },
  'Chair squat': { props: [['chair', -48]], poses: [ST, { h: [-36, 57], a: 66, hd: 80, H: [38, 100], F: [0, 7], d: 1.500, w: .5 }] },
  'Wall sit': { props: [['wall', -17]], poses: [{ h: [0, 48], a: 90, H: [32, 58], F: [41, 7], w: 1.200 }, { h: [0, 47], a: 90, c: .6, H: [32, 57], F: [41, 7], w: 1.200 }] },
  'Lunge': { poses: [ST, { h: [8, 51], a: 88, H: [12, 52], F: [42, 7], G: [-46, 15], u: -65, d: 1.200 }, ST, { h: [8, 51], a: 88, H: [12, 52], G: [42, 7], F: [-46, 15], t: -65, u: 0, d: 1.200 }] },
  'Side lunge': { front: 1, poses: [{ h: [0, 79], a: 90, H: [11, 122], J: [-11, 122], F: [46, 7], G: [-46, 7], t: 0, u: 180, e: [1, -1, -1, 1] }, { h: [27, 50], a: 82, hd: 88, H: [44, 92], J: [22, 92], F: [48, 7], G: [-52, 7], t: 0, u: 180, e: [1, -1, -1, 1], d: 1.200 }, { h: [0, 79], a: 90, H: [11, 122], J: [-11, 122], F: [46, 7], G: [-46, 7], t: 0, u: 180, e: [1, -1, -1, 1] }, { h: [-27, 50], a: 98, hd: 92, H: [-22, 92], J: [-44, 92], F: [52, 7], G: [-48, 7], t: 0, u: 180, e: [1, -1, -1, 1], d: 1.200 }] },
  'Bulgarian split squat': { props: [['sofa', -118]], poses: [{ h: [0, 86], a: 84, H: [8, 86], F: [18, 7], G: [-62, 52], u: 180 }, { h: [-6, 53], a: 74, hd: 82, H: [14, 52], F: [20, 7], G: [-62, 52], u: 180, d: 1.400 }] },
  'Step up': { props: [['step', 22]], poses: [{ h: [0, 89], a: 84, H: [6, 90], F: [38, 27], G: [-6, 7] }, { h: [30, 106], a: 86, H: [36, 108], F: [38, 27], G: [18, 46], d: .9, w: 0 }, { h: [36, 110], a: 90, H: [40, 111], F: [38, 27], G: [40, 27], d: .4, w: .3 }, { h: [30, 104], a: 86, H: [36, 106], F: [38, 27], G: [14, 42], d: .5, w: 0 }] },
  'Goblet squat': { hold: 'pack', poses: [{ ...ST, H: [20, 124] }, { ...SQ, a: 68, hd: 80, H: [6, 84], d: 1.400 }] },
  'Backpack deadlift': { hold: 'pack', poses: [{ ...ST, H: [12, 89] }, { h: [-26, 80], a: 14, hd: 24, H: [22, 42], F: [0, 7], d: 1.500 }] },
  'Glute bridge': { poses: [{ ...LIE, H: [1, 6] }, { h: [-8, 39], a: 212.500, hd: 178, H: [1, 6], F: [48, 7], d: 1, w: .6 }] },
  'Single-leg glute bridge': { poses: [{ ...LIE, H: [1, 6], G: [76, 42], u: 80 }, { h: [-8, 39], a: 212.500, hd: 178, H: [1, 6], F: [48, 7], G: [64, 78], u: 90, d: 1, w: .5 }] },
  'Donkey kick': { arc: 'f', poses: [QUAD, { ...QUAD, F: [-60, 91], t: 90, G: [-62, 6], u: 180, d: 1, w: .3 }] },
  'Calf raise': { poses: [{ ...ST, w: .15 }, { h: [4, 101], a: 90, H: [9, 102], F: [4, 18], t: -48, d: .8, w: .5 }] },
  'Push up': { poses: [PU, { ...PD, d: 1.200 }] },
  'Knee push up': { poses: [{ ...kn, ...kleg(), H: [40, 4], hd: 34 }, { ...kn2, ...kleg(), H: [40, 4], hd: 12, d: 1.200 }] },
  'Incline push up': { props: [['sofa', 42]], poses: [{ ...body(-68, 17, 99), H: [50, 47], F: [-68, 17], t: -55 }, { ...body(-68, 17, 66), H: [50, 47], F: [-68, 17], t: -65, d: 1.200 }] },
  'Wall push up': { props: [['wall', 76]], poses: [{ h: [4, 90], a: 80, H: [66, 134], F: [-11, 7] }, { h: [22, 84], a: 66, H: [66, 132], F: [-11, 9], t: -14, d: 1.200 }] },
  'Pike push up': { poses: [{ h: [0, 88], a: -48, hd: -60, H: [66, 4], F: [-28, 12], t: -50 }, { h: [8, 83], a: -66, hd: -84, H: [62, 4], F: [-28, 12], t: -50, d: 1.300 }] },
  'Chair dip': { props: [['chair', -52]], poses: [{ h: [-14, 48], a: 92, H: [-29, 49], F: [48, 7] }, { h: [-10, 24], a: 94, H: [-29, 49], F: [48, 7], d: 1.200 }] },
  'Backpack row': { hold: 'pack', poses: [{ h: [-24, 80], a: 24, hd: 30, H: [26, 50], F: [0, 7] }, { h: [-24, 80], a: 24, hd: 30, H: [4, 79], F: [0, 7], d: .9, w: .4 }] },
  'Superman': { poses: [{ h: [0, 11], a: 1, hd: 4, H: [104, 7], F: [-82, 7], t: 190 }, { h: [0, 11], a: 13, c: -4, hd: 22, H: [100, 40], F: [-78, 33], t: 165, d: 1, w: .9 }] },
  'Bird dog': { poses: [QUAD, { ...QUAD, J: [84, 60], F: [-102, 54], G: [-62, 6], H: [34, 4], t: 180, u: 180, d: 1.200, w: .7 }, QUAD, { ...QUAD, H: [84, 60], J: [34, 4], G: [-102, 54], F: [-62, 6], d: 1.200, w: .7 }] },
  'Bottle shoulder press': { hold: 'bottle', poses: [{ ...ST, H: [15, 149] }, { ...ST, H: [4, 194], d: 1, w: .3 }] },
  'Bottle lateral raise': { front: 1, hold: 'bottle', upright: 1, arc: 'h', poses: [{ ...ST, H: [24, 87], J: [-24, 87], F: [12, 7], G: [-12, 7], t: 0, u: 180, e: [1, -1, 1, -1] }, { ...ST, H: [68, 143], J: [-68, 143], F: [12, 7], G: [-12, 7], t: 0, u: 180, e: [1, -1, -1, 1], d: 1.100, w: .3 }] },
  'Bottle curl': { hold: 'bottle', arc: 'h', poses: [ST, { ...ST, H: [17, 135], d: 1, w: .3 }] },
  'Overhead triceps extension': { hold: 'bottle', upright: 1, poses: [{ ...ST, H: [-17, 156] }, { ...ST, H: [3, 195], d: 1, w: .3 }] },
  'Plank': { poses: [{ ...FP, w: 1 }, { ...FP, h: [FP.h[0], FP.h[1] + 1.200], w: 1 }] },
  'Side plank': { poses: [{ ...FP, J: [80, 6], H: [54, 88], t: 80, w: 1.200 }, { ...FP, h: [FP.h[0], FP.h[1] + 1.500], J: [80, 6], H: [54, 88], t: 80, w: 1.200 }] },
  'Crunch': { poses: [{ ...LIE, H: [-2, 9, 'h'] }, { ...LIE, a: 160, c: 4, hd: 138, H: [-2, 9, 'h'], d: .9, w: .3 }] },
  'Sit up': { poses: [{ ...LIE, H: [-2, 9, 'h'] }, { h: [0, 12], a: 78, c: 2, hd: 74, H: [-9, 2, 'h'], F: [48, 7], d: 1.200, w: .2 }] },
  'Leg raise': { arc: 'f', poses: [{ ...LIE, H: [1, 6], F: [83, 14], t: 80 }, { ...LIE, H: [1, 6], F: [8, 94], t: 100, d: 1.400, w: .2 }] },
  'Dead bug': { arc: 'hf', poses: [DB, dbx, DB, swap({ ...dbx, u: 80 })] },
  'Mountain climber': { poses: [{ ...PU, F: [-6, 20], G: [-78, 17], t: -40, u: -75, w: .02, d: .38 }, { ...PU, G: [-6, 20], F: [-78, 17], u: -40, w: .02, d: .38 }] },
  'Bicycle crunch': { poses: [{ ...LIE, a: 160, c: 4, hd: 140, H: [0, 9, 'h'], F: [20, 52], G: [80, 26], t: 60, u: 70, d: .8, w: .1 }, { ...LIE, a: 160, c: 4, hd: 140, H: [0, 9, 'h'], G: [20, 52], F: [80, 26], u: 60, t: 70, d: .8, w: .1 }] },
  'Flutter kicks': { poses: [{ ...LIE, H: [1, 6], F: [82, 18], G: [77, 40], t: 75, w: 0, d: .35 }, { ...LIE, H: [1, 6], G: [82, 18], F: [77, 40], t: 75, w: 0, d: .35 }] },
  'Jumping jack': { front: 1, arc: 'h', poses: [{ h: [0, 90], a: 90, H: [24, 87], J: [-24, 87], F: [9, 7], G: [-9, 7], u: 180, e: [1, -1, 1, -1], w: .05, d: .4 }, { h: [0, 84], a: 90, H: [30, 183], J: [-30, 183], F: [40, 7], G: [-40, 7], u: 180, e: [1, -1, 1, -1], w: .05, d: .4 }] },
  'High knees': { poses: [RUN, swap(RUN)] },
  'March in place': { poses: [{ ...RUN, F: [38, 44], d: .45, w: .15 }, { ...ST, d: .45, w: .05 }, swap({ ...RUN, F: [38, 44], d: .45, w: .15 }), { ...ST, d: .45, w: .05 }] },
  'Squat jump': { poses: [{ ...SQ, H: [-24, 52], w: .15 }, { h: [0, 104], a: 90, H: [4, 208], F: [0, 21], t: -50, d: .4, w: .06 }, { ...SQ, H: [-24, 52], d: .5 }] },
  'Shadow boxing': { poses: [{ h: [-2, 83], a: 86, H: [18, 146], J: [22, 142], F: [-22, 9], G: [20, 7], t: -10, u: 0, w: .12, d: .25 }, { h: [2, 83], a: 82, H: [18, 146], J: [62, 142], F: [-22, 9], G: [20, 7], t: -10, u: 0, w: .06, d: .2 }, { h: [-2, 83], a: 86, H: [18, 146], J: [22, 142], F: [-22, 9], G: [20, 7], t: -10, u: 0, w: .06, d: .25 }, { h: [5, 82], a: 80, H: [66, 141], J: [22, 142], F: [-22, 12], G: [20, 7], t: -30, u: 0, w: .06, d: .2 }] },
  'Burpee': { dx: 70, poses: [{ ...ST, h: [-60, 90], F: [-60, 7], H: [-55, 91] }, { h: [-82, 38], a: 18, hd: 30, H: [-22, 5], F: [-60, 12], t: -30, d: .7, w: .05 }, { ...body(-150, 17, 58), hd: 24, H: [-20, 4], F: [-150, 17], t: -75, d: .5, w: .25 }, { h: [-82, 38], a: 18, hd: 30, H: [-22, 5], F: [-60, 12], t: -30, d: .5, w: .05 }, { h: [-60, 104], a: 90, H: [-56, 208], F: [-60, 21], t: -50, d: .5, w: .05 }] },
  'Cat cow': { poses: [{ ...QUAD, c: 9, hd: -50, d: 1.800, w: .6 }, { ...QUAD, c: -7, hd: 45, d: 1.800, w: .6 }] },
  'Child\'s pose': { poses: [{ h: [-38, 24], a: 62, hd: 62, H: [2, 28], F: [-40, 6], t: 180, w: .6 }, { h: [-38, 24], a: -10, c: 6, hd: -12, H: [66, 4], F: [-40, 6], t: 180, d: 2, w: 2.500 }] },
  'Seated forward fold': { poses: [{ h: [-40, 12], a: 88, H: [-6, 28], F: [43, 9], t: 85, w: .6 }, { h: [-40, 12], a: 34, c: 5, hd: 24, H: [42, 20], F: [43, 9], t: 85, d: 2, w: 2.500 }] },
  'Cobra stretch': { poses: [{ h: [-10, 11], a: 3, hd: 5, H: [40, 4], F: [-92, 7], t: 190, w: .5 }, { h: [-10, 12], a: 50, c: -7, hd: 72, H: [30, 4], F: [-92, 7], t: 190, d: 2, w: 2 }] },
  'Hip flexor stretch': { poses: [{ h: [0, 49], a: 90, H: [32, 58], F: [40, 7], G: [-58, 6], u: 180, w: .6 }, { h: [9, 44], a: 94, H: [36, 52], F: [40, 7], G: [-58, 6], u: 180, d: 1.800, w: 2 }] },
};

// How to do each exercise: three steps, then the mistake to avoid. English | Arabic
const HOW = Object.fromEntries(`Bodyweight squat|Stand with feet shoulder width apart;Push your hips back and bend your knees as if to sit;Press through your heels to stand|Do not let your knees fall inward|وقّف ورجولك بعرض أكتافك;رجّع وركك ورا وانزل كأنك بتقعد;ادفع بكعبك وارجع وقّف|لا تخلي ركبك تدخل لداخل
Chair squat|Stand in front of a steady chair;Lower slowly until you just touch the seat;Stand up without using your hands|Do not drop onto the chair|وقّف جدام كرسي ثابت;انزل شوي شوي لين تلمس الكرسي;قوم بدون ما تستخدم إيدك|لا تطيح على الكرسي مرة وحدة
Wall sit|Lean your back flat on a wall;Slide down until your thighs are level;Hold and keep breathing|Keep your knees above your ankles, not past your toes|سند ظهرك كله على الطوفة;انزل لين تصير فخوذك مستوية;اثبت وتنفس عادي|خل ركبك فوق كعبك، لا تطلع عن أصابعك
Lunge|Take a long step forward;Lower until the back knee nearly touches the floor;Push back up and change legs|Keep your chest up and do not lean forward|خذ خطوة طويلة لجدام;انزل لين الركبة اللي ورا تقرب من الأرض;ارجع وبدّل الرجل|خل صدرك مرفوع ولا تميل لجدام
Side lunge|Stand with your feet wide;Bend one knee and push your hips back over it;Push back to the middle and change sides|Keep the whole foot on the floor|وقّف وافتح رجولك وايد;اثني ركبة وحدة ورجّع وركك صوبها;ارجع للنص وبدّل الجهة|خل قدمك كلها على الأرض
Bulgarian split squat|Rest the top of your back foot on a sofa;Lower straight down on the front leg;Push through the front heel to rise|Stand far enough forward to keep the front heel down|حط ظهر قدمك اللي ورا على الكنبة;انزل سيدة على الرجل اللي جدام;ادفع بكعبك وارتفع|ابتعد عن الكنبة شوي عشان ما يرتفع كعبك
Step up|Put your whole foot on a stair or a steady step;Press through the heel to stand on it;Step down slowly, then change legs|Do not push off with the lower foot|حط قدمك كلها على درجة ثابتة;ادفع بكعبك واصعد;انزل شوي شوي وبعدين بدّل الرجل|لا تنط بالرجل اللي تحت
Goblet squat|Hold a loaded backpack against your chest;Sit down between your knees;Stand up and keep the bag close|Do not round your back|امسك شنطة فيها وزن على صدرك;انزل بين ركبك;قوم وخل الشنطة قريبة منك|لا تحني ظهرك
Backpack deadlift|Hold a loaded backpack in front of your thighs;Push your hips back with a flat back and slide it down;Squeeze your glutes to stand tall|Bend from the hips, not from your back|امسك شنطة فيها وزن جدام فخوذك;رجّع وركك ورا وظهرك سيدة ونزّل الشنطة;شد مؤخرتك وقوم|الحركة من الورك، مو من الظهر
Glute bridge|Lie on your back with knees bent and feet flat;Lift your hips until knees, hips and shoulders line up;Squeeze for a second, then lower|Do not arch your lower back at the top|نام على ظهرك واثني ركبك وقدمك على الأرض;ارفع وركك لين يصير جسمك خط واحد;شد ثانية وبعدين انزل|لا تقوّس أسفل ظهرك فوق
Single-leg glute bridge|Lie on your back and hold one leg straight out;Lift your hips with the other leg;Lower slowly, then change legs after the set|Keep your hips level|نام على ظهرك ومد رجل وحدة;ارفع وركك بالرجل الثانية;انزل شوي شوي، وبدّل الرجل عقب الجولة|لا تخلي وركك يميل على جهة
Donkey kick|Get on your hands and knees;Lift one bent leg until the thigh is level;Lower slowly, then change legs after the set|Do not let your back sag|انزل على إيدينك وركبك;ارفع رجل وهي مثنية لين يستوي الفخذ;انزل شوي شوي، وبدّل عقب الجولة|لا تخلي ظهرك ينزل
Calf raise|Stand tall, near a wall for balance;Rise onto your toes as high as you can;Pause, then lower slowly|Do not bounce|وقّف سيدة وقريب من طوفة للتوازن;ارتفع على أصابعك قد ما تقدر;اثبت شوي وبعدين انزل ببطء|لا تنط
Push up|Put your hands under your shoulders, body in one line;Lower your chest close to the floor;Push back up|Do not let your hips drop|حط إيدينك تحت أكتافك وجسمك خط واحد;نزّل صدرك قريب من الأرض;ادفع وارتفع|لا تخلي وركك ينزل
Knee push up|Start as in a push up with your knees on the floor;Lower your chest with a straight back;Push back up|Keep hips and shoulders in one line|وضعية الضغط بس ركبك على الأرض;نزّل صدرك وظهرك سيدة;ادفع وارتفع|خل وركك وأكتافك على خط واحد
Incline push up|Put your hands on the edge of a sofa or steady table;Lower your chest to the edge;Push back up|Make sure it cannot slide|حط إيدينك على طرف كنبة أو طاولة ثابتة;نزّل صدرك صوب الطرف;ادفع وارتفع|تأكد إنها ما تتحرك
Wall push up|Stand one step from a wall with hands at chest height;Bend your elbows and bring your chest to the wall;Push away until your arms are straight|Keep your body straight from head to heels|وقّف بعيد خطوة عن الطوفة وإيدينك على مستوى صدرك;اثني كوعك وقرّب صدرك;ادفع لين تستقيم إيدينك|خل جسمك سيدة من راسك لكعبك
Pike push up|Lift your hips high so your body makes an upside-down V;Bend your elbows and lower your head toward the floor;Push back up|Go slowly and keep weight off your neck|ارفع وركك وايد لين يصير جسمك مثل رقم 8;اثني كوعك ونزّل راسك صوب الأرض;ادفع وارتفع|شوي شوي ولا تحط وزنك على رقبتك
Chair dip|Put your hands on the edge of a steady chair, hips just in front;Bend your elbows straight back to lower;Push up until your arms are straight|Stop if the front of your shoulder hurts|حط إيدينك على طرف كرسي ثابت ووركك جدامه;اثني كوعك لورا وانزل;ادفع لين تستقيم إيدينك|وقّف إذا عورك كتفك من جدام
Backpack row|Bend forward from the hips with a flat back;Pull the bag to your belly, elbows close;Lower it slowly|Do not swing your body|ميل لجدام من الورك وظهرك سيدة;اسحب الشنطة لبطنك وكوعك قريب منك;نزّلها شوي شوي|لا تهز جسمك
Superman|Lie on your belly with arms stretched forward;Lift arms, chest and legs a little together;Hold a second and lower|Look at the floor, not ahead|نام على بطنك ومد إيدينك لجدام;ارفع إيدينك وصدرك ورجولك شوي مع بعض;اثبت ثانية وانزل|عينك على الأرض، مو لجدام
Bird dog|Get on your hands and knees;Stretch one arm and the opposite leg;Hold a second and change sides|Keep your hips level|انزل على إيدينك وركبك;مد إيد والرجل اللي عكسها;اثبت ثانية وبدّل|لا تخلي وركك يميل
Bottle shoulder press|Hold full water bottles at your shoulders;Press up until your arms are straight;Lower slowly to your shoulders|Do not lean back|امسك غراش ماي مليانة عند أكتافك;ادفع لفوق لين تستقيم إيدينك;نزّل شوي شوي|لا تميل لورا
Bottle lateral raise|Hold a bottle in each hand at your sides;Raise your arms out to shoulder height;Lower slowly|Do not shrug your shoulders|امسك غرشة في كل إيد على جنبك;ارفع إيدينك على الجنب لمستوى الكتف;نزّل شوي شوي|لا ترفع أكتافك لإذونك
Bottle curl|Hold bottles with palms forward;Bend your elbows and lift to your shoulders;Lower slowly|Keep your elbows at your sides|امسك الغراش وكفك لجدام;اثني كوعك وارفع لكتفك;نزّل شوي شوي|خل كوعك ثابت على جنبك
Overhead triceps extension|Hold one bottle with both hands behind your head;Straighten your arms upward;Bend slowly back down|Keep your elbows pointing forward|امسك غرشة بإيدينك الثنتين ورا راسك;مد إيدينك لفوق;ارجع شوي شوي|خل كوعك لجدام ولا تفتحه
Plank|Rest on your forearms with elbows under your shoulders;Lift your hips so your body is one line;Tighten your belly and breathe|Do not let your hips sag or rise|سند على ساعدك وكوعك تحت كتفك;ارفع وركك لين يصير جسمك خط واحد;شد بطنك وتنفس|لا تنزل وركك ولا ترفعه
Side plank|Lie on your side on one forearm;Lift your hips into a straight line;Hold, then change sides on the next set|Do not let your hips drop|نام على جنبك وسند على ساعدك;ارفع وركك لين يصير جسمك خط واحد;اثبت، وبدّل الجهة في الجولة الثانية|لا تخلي وركك ينزل
Crunch|Lie on your back with knees bent and hands by your ears;Lift your shoulders off the floor;Lower slowly|Do not pull your neck|نام على ظهرك واثني ركبك وإيدينك عند إذونك;ارفع أكتافك عن الأرض;انزل شوي شوي|لا تسحب رقبتك
Sit up|Lie on your back with knees bent;Curl up until you are sitting;Lower slowly, one part of the back at a time|Do not jerk yourself up|نام على ظهرك واثني ركبك;ارتفع لين تقعد;انزل شوي شوي|لا ترتفع بقوة مرة وحدة
Leg raise|Lie flat with your arms at your sides;Raise your straight legs until they point up;Lower slowly without touching the floor|Bend your knees if your lower back lifts|نام على ظهرك وإيدينك على جنبك;ارفع رجولك وهي سيدة لفوق;نزّلها شوي شوي بدون ما تلمس الأرض|إذا ارتفع أسفل ظهرك اثني ركبك
Dead bug|Lie on your back, arms up and knees bent above your hips;Lower one arm and the opposite leg;Return and change sides|Keep your lower back pressed down|نام على ظهرك وإيدينك فوق وركبك مثنية;نزّل إيد والرجل اللي عكسها;ارجع وبدّل|خل أسفل ظهرك لاصق في الأرض
Mountain climber|Start at the top of a push up;Bring one knee toward your chest;Switch legs quickly|Keep your hips low|ابدأ من وضعية الضغط;قرّب ركبة لصدرك;بدّل بسرعة|لا ترفع وركك
Bicycle crunch|Lie on your back with hands by your ears;Bring one knee in and turn the opposite elbow to it;Switch sides slowly|Do not pull your neck|نام على ظهرك وإيدينك عند إذونك;قرّب ركبة ولف كوعك العكسي صوبها;بدّل شوي شوي|لا تسحب رقبتك
Flutter kicks|Lie on your back with legs straight;Lift both feet a little off the floor;Move them up and down in small kicks|Raise your legs higher if your back lifts|نام على ظهرك ورجولك سيدة;ارفع قدمك شوي عن الأرض;حركهم فوق وتحت حركات صغيرة|إذا ارتفع ظهرك ارفع رجولك أكثر
Jumping jack|Stand with feet together and arms down;Jump your feet apart as your arms go up;Jump back and repeat|Land softly on your toes|وقّف ورجولك مضمومة وإيدينك تحت;نط وافتح رجولك وارفع إيدينك;ارجع وكرر|انزل بخفة على أصابعك
High knees|Run in place;Lift each knee to hip height;Swing your arms|Stay upright and land softly|اركض في مكانك;ارفع كل ركبة لمستوى وركك;حرك إيدينك|خل ظهرك سيدة وانزل بخفة
March in place|Stand tall;Lift one knee, then the other;Swing your arms and keep a steady pace|Do not lean back|وقّف سيدة;ارفع ركبة وبعدها الثانية;حرك إيدينك وخل سرعتك ثابتة|لا تميل لورا
Squat jump|Lower into a squat;Jump up as high as you can;Land softly and go into the next one|Skip this one if your knees hurt|انزل سكوات;نط قد ما تقدر;انزل بخفة وكمل|إذا ركبك تعورك خل هالتمرين
Shadow boxing|Stand with one foot forward and hands by your chin;Punch forward with one hand, then the other;Turn your hips with each punch|Do not lock your elbow|حط رجل جدام وإيدينك عند ذقنك;اضرب بإيد وبعدها الثانية;لف وركك مع كل ضربة|لا تقفل كوعك على الآخر
Burpee|Squat down and put your hands on the floor;Step or jump your feet back to a push up position;Jump your feet in, then jump up|Step back instead of jumping to make it easier|انزل وحط إيدينك على الأرض;رجّع رجولك ورا لوضعية الضغط;ارجع برجولك ونط لفوق|عشان يصير أسهل امشِ برجولك بدل ما تنط
Cat cow|Get on your hands and knees;Round your back up and look down;Drop your belly and look up|Move slowly with your breath|انزل على إيدينك وركبك;قوّس ظهرك لفوق وطالع تحت;نزّل بطنك وطالع فوق|حرك شوي شوي مع نفسك
Child's pose|Kneel and sit back on your heels;Fold forward and stretch your arms;Rest your forehead and breathe|Put a pillow under your knees if they hurt|اقعد على كعبك;انحني لجدام ومد إيدينك;ريّح جبهتك وتنفس|إذا ركبك تعورك حط تحتها مخدة
Seated forward fold|Sit with your legs straight in front;Reach toward your feet from your hips;Hold and breathe|Do not bounce or force it|اقعد ومد رجولك جدامك;مد إيدينك صوب قدمك;اثبت وتنفس|لا تنط ولا تضغط على نفسك
Cobra stretch|Lie on your belly with hands beside your chest;Press up and lift your chest, hips down;Hold and breathe|Stop if your lower back hurts|نام على بطنك وإيدينك عند صدرك;ادفع وارفع صدرك ووركك على الأرض;اثبت وتنفس|وقّف إذا عورك أسفل ظهرك
Hip flexor stretch|Kneel on one knee with the other foot in front;Move your hips forward gently;Hold, then change legs on the next set|Do not arch your back|حط ركبة على الأرض والرجل الثانية جدام;قدّم وركك شوي;اثبت، وبدّل الرجل في الجولة الثانية|لا تقوّس ظهرك`.split('\n').map(l => { const [n, e, em, a, am] = l.split('|'); return [n, { en: [e.split(';'), em], ar: [a.split(';'), am] }]; }));
