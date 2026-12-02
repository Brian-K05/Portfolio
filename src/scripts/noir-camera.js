/* PORTFOLIO-007 camera (inlined after the stage so the first paint is already in place; no dependencies).
   World: the workspace photograph (1671×941) scaled by the camera. Screen: live HTML at its native 1200×750,
   outside the scaled world, given one composed matrix3d per frame (camera affine × monitor homography) so its
   text is rasterised at the final size and stays crisp. Monitor quad measured at Gate B in workspace pixels. */
(function () {
  var world = document.querySelector('[data-world]'), screen = document.querySelector('[data-screen]');
  if (!world || !screen) return;
  var pin = world.parentElement, IW = 1671, IH = 941, SW = 1200, SH = 750, FX = 869.5, FY = 408.5;
  var Q = [[668, 276], [1071, 291], [1070, 537], [668, 541]], S = [[0, 0], [SW, 0], [SW, SH], [0, SH]];
  function solve(A, b) { /* Gaussian elimination with partial pivoting, 8×8 */
    var n = b.length, M = A.map(function (r, i) { return r.concat(b[i]); });
    for (var c = 0; c < n; c++) {
      var p = c; for (var r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      var t = M[c]; M[c] = M[p]; M[p] = t;
      for (r = c + 1; r < n; r++) { var f = M[r][c] / M[c][c]; for (var k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    var x = new Array(n);
    for (var i = n - 1; i >= 0; i--) { var s = M[i][n]; for (var j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
    return x;
  }
  var A = [], B = [];
  for (var i = 0; i < 4; i++) {
    var x = S[i][0], y = S[i][1], u = Q[i][0], v = Q[i][1];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v);
  }
  var H = solve(A, B), vw, vh, s0, s1, p0x, p0y, last = 0;
  function measure() {
    vw = pin.clientWidth; vh = pin.clientHeight;
    s0 = Math.max(vw / IW, vh / IH);                              /* cover */
    s1 = Math.max(s0, Math.min(0.9 * vw / 403, 0.84 * vh / 265)); /* monitor fills ~90% wide or 84% tall */
    p0x = vw / 2 + (FX - IW / 2) * s0; p0y = vh / 2 + (FY - IH / 2) * s0; /* monitor centre on screen at the start */
  }
  function apply(t) {
    last = t;
    var s = s0 * Math.pow(s1 / s0, t);                 /* geometric zoom reads as a constant-speed dolly */
    var mx = p0x + (vw / 2 - p0x) * t, my = p0y + (vh / 2 - p0y) * t;
    var tx = mx - s * FX, ty = my - s * FY;
    world.style.transform = 'matrix(' + s + ',0,0,' + s + ',' + tx + ',' + ty + ')';
    var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    screen.style.transform = 'matrix3d(' + [s * a + tx * g, s * d + ty * g, 0, g, s * b + tx * h, s * e + ty * h, 0, h, 0, 0, 1, 0, s * c + tx, s * f + ty, 0, 1].join(',') + ')';
  }
  window.__noirCam = {
    measure: measure, apply: apply,
    reset: function () { world.style.transform = ''; screen.style.transform = ''; },
    last: function () { return last; }
  };
  if (document.documentElement.classList.contains('cine')) { measure(); apply(0); }
})();
