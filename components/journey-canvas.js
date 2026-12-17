// The homepage and sample payment graphic share one animation clock.
// All sample amounts are local to the page. No account or network access.
const tau = 2 * Math.PI;
function line(g, x, y, X, Y, color, width, opacity = 1) {
  g.globalAlpha = opacity;
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(X, Y);
  g.stroke();
  g.globalAlpha = 1;
}
function dot(g, x, y, r, color, opacity = 1) {
  g.globalAlpha = opacity;
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, tau);
  g.fill();
  g.globalAlpha = 1;
}
function halo(g, x, y, r, color, strength) {
  let a = g.createRadialGradient(x, y, 0, x, y, r);
  a.addColorStop(0, color);
  a.addColorStop(1, color + "00");
  g.globalAlpha = strength;
  g.fillStyle = a;
  g.fillRect(x - r, y - r, r * 2, r * 2);
  g.globalAlpha = 1;
}

export function mountJourney(orb, c, onPause) {
  let n = 0,
    t = 1,
    rot = 0,
    playing = false,
    amount = 0,
    from = null,
    prev = 0,
    level = 0;
  function weave(c, t = 0, mode = 0) {
    const g = c.getContext("2d"),
      w = c.width,
      u = Math.PI * 2;
    g.setTransform(w / 800, 0, 0, w / 800, w / 2, w / 2);
    g.clearRect(-400, -400, 800, 800);
    const gl = g.createRadialGradient(0, 0, 30, 0, 0, 388);
    gl.addColorStop(0, "#00316f40");
    gl.addColorStop(0.76, "#0755dc26");
    gl.addColorStop(1, "#0842c000");
    g.fillStyle = gl;
    g.fillRect(-400, -400, 800, 800);
    const pi = Math.PI,
      S = Math.sin,
      C = Math.cos;
    function point(a, b) {
      let v = b + (0.48 + 0.18 * S(mode * 1.57)) * S(2 * a + 3 * b + 0.5 * t) * S(a),
        h = 1.6 * C(a) + 0.65 * S(b * 3 + t) * S(a) + v + 0.24 * t + rot;
      let r =
        (266 + 4 * S(phase * 2.1) + (pulse > 0 && pulse < 1 ? 13 * S(pulse * Math.PI) : 0)) *
        (1 + 0.095 * S(3 * b + t + 3 * a) * S(a) + 0.035 * S(6 * a - t));
      let x = r * S(a) * C(h),
        z = r * S(a) * S(h),
        y = r * C(a);
      const theta = -0.48 + 0.1 * C(t) + mode * 0.38 + tilt,
        y2 = y * C(theta) - z * S(theta),
        z2 = z * C(theta) + y * S(theta),
        f = 1100 / (1100 - z2);
      return [(x * 0.85 + y2 * 0.526) * f, (y2 * 0.85 - x * 0.526) * f, z2];
    }
    g.globalCompositeOperation = "lighter";
    for (let j = 0; j < 470; j++) {
      let a = j * 2.39996 + 0.04 * t,
        l = 125 + 255 * ((j * 0.6732) % 1),
        x = C(a) * l,
        y = S(a) * l;
      g.fillStyle = "rgba(82,180,255," + (0.16 + (0.48 * (j % 7)) / 7) + ")";
      g.beginPath();
      g.arc(x, y, j % 37 === 0 ? 2.2 : 0.7, 0, u);
      g.fill();
    }
    for (let k = 0; k < 2; k++)
      for (let j = 0; j < (k ? 37 : 88); j++) {
        let b = (u * j) / 88,
          last;
        for (let n = 0; n <= (k ? 144 : 76); n++) {
          let a = (pi * n) / 76,
            p = k ? point((pi * (j + 1)) / 38, (n * u) / 144) : point(a, b);
          let f = Math.max(0.035, (p[2] + 300) / 620),
            hue =
              184 +
              75 * (0.5 + 0.5 * S(0.01 * p[1] - 0.006 * p[0] + 0.6 * t + mode * 1.8)) -
              mode * 5;
          if (last) {
            if (n % 4 === 1) {
              g.beginPath();
              g.moveTo(last[0], last[1]);
            }
            g.lineTo(p[0], p[1]);
            if (n % 4 === 0) {
              g.lineWidth = k ? 0.69 : j % 11 === 0 ? 2.35 : 1.18;
              g.strokeStyle =
                "hsla(" +
                hue +
                ",100%," +
                (47 + 15 * f) +
                "%," +
                (k ? 0.09 + 0.27 * f : 0.09 + 0.78 * f * f) +
                ")";
              g.stroke();
            }
          }
          if (!k && j % 11 === 0 && n === 4 * Math.round((7 + ((j * 5 + 13 * t) % 63)) / 4)) {
            g.shadowColor = "#13dfff";
            g.shadowBlur = 14;
            g.fillStyle = "#adffff";
            g.beginPath();
            g.arc(p[0], p[1], 2 + f * 2, 0, u);
            g.fill();
            g.shadowBlur = 0;
          }
          last = p;
        }
      }
    g.globalCompositeOperation = "source-over";
  }

  function draw() {
    let c = orb;
    weave(c, t, level);
    let g = c.getContext("2d");
    g.save();
    g.rotate(-0.29);
    g.lineWidth = 1;
    g.strokeStyle = "#61cfff63";
    g.beginPath();
    g.ellipse(0, 0, 351, 323, 0, 0, 2 * Math.PI);
    g.stroke();
    for (let i = 0; i < 120; i++) {
      const a = (i * 2 * Math.PI) / 120 - Math.PI / 2,
        x = Math.cos(a),
        y = Math.sin(a),
        major = i % 8 === 0;
      g.strokeStyle = major ? "#affaffbb" : "#6dbaff66";
      g.beginPath();
      g.moveTo(357 * x, 329 * y);
      g.lineTo((major ? 368 : 361) * x, (major ? 340 : 333) * y);
      g.stroke();
      if (major) {
        g.shadowBlur = 17;
        g.shadowColor = g.fillStyle =
          n === 3
            ? i < 64
              ? "#44ffd0"
              : "#ffba63"
            : n === 1
              ? i < 64
                ? "#5cdfff"
                : i < 104
                  ? "#aba1ff"
                  : "#fcbfff"
              : n === 2
                ? "#b2efff"
                : "#6ccfff";
        g.beginPath();
        g.arc(351 * x, 323 * y, n === 0 ? 2.1 : n === 3 ? 6 : 4, 0, 6.29);
        g.fill();
        g.shadowBlur = 0;
      }
    }
    g.restore();
    trails(g);
  }
  const cos = Math.cos,
    sin = Math.sin;
  let velocity = 0,
    tilt = 0,
    dy = 0,
    lastMove = 0,
    pulse = -1,
    origin = [0, 0],
    travel = 0,
    phase = 0,
    glide = 0;

  function trails(g) {
    g.save();
    g.globalCompositeOperation = "lighter";
    for (let j = 0; j < 3; j++) {
      g.save();
      g.rotate([-0.44, 0.64, -1.08][j] + 0.09 * sin(phase * 0.65 + j) + tilt * 0.14);
      let color = ["#25dfff", "#9071ff", "#397dff"][j],
        rx = 374 - 12 * j,
        ry = 89 + j * 28 + 27 * sin(phase * 0.83 + j),
        head = phase * (1.18 + j * 0.23) + j * 2.2 + glide;
      let px, py;
      for (let i = 0; i <= 130; i++) {
        let a = head + ((i - 130) * tau) / 130,
          x = rx * cos(a),
          y = ry * sin(a),
          z = sin(a);
        if (i) {
          let alpha = z < 0 ? 0.055 : 0.25;
          line(g, px, py, x, y, color, 0.85, alpha);
          if (i > 92)
            line(
              g,
              px,
              py,
              x,
              y,
              color,
              1 + (2 * (i - 92)) / 38,
              Math.pow((i - 92) / 38, 2) * (z < 0 ? 0.38 : 1),
            );
        }
        px = x;
        py = y;
      }
      halo(g, px, py, 26, color, 0.68);
      dot(g, px, py, 3.7, "#f2ffff");
      g.restore();
    }
    if (pulse >= 0 && pulse < 1) {
      let q = 1 - (1 - pulse) ** 2;
      g.save();
      g.beginPath();
      g.arc(0, 0, 358, 0, tau);
      g.clip();
      for (let i = 0; i < 3; i++) {
        const r = q * 520 - i * 23;
        if (r < 0) continue;
        g.beginPath();
        g.arc(...origin, r, 0, tau);
        g.lineWidth = 1.4 + i;
        g.globalAlpha = (1 - pulse) * (0.72 - i * 0.21);
        g.strokeStyle = "#6cfaff";
        g.stroke();
      }
      for (let i = 0; i < 82; i++) {
        let a = i * 2.4,
          r = q * (50 + ((i * 91) % 350));
        dot(
          g,
          origin[0] + cos(a) * r,
          origin[1] + sin(a) * r,
          1.1 + (i % 3) * 0.48,
          "#a7f6ff",
          1 - pulse,
        );
      }
      g.restore();
    }
    g.restore();
  }
  function ping(x = 0, y = 0) {
    if (playing) {
      pulse = 0;
      origin = [x, y];
    }
  }

  orb.onpointerdown = (e) => {
    from = e.clientX;
    dy = e.clientY;
    travel = 0;
    velocity = 0;
    lastMove = performance.now();
    orb.setPointerCapture(e.pointerId);
  };
  orb.onpointermove = (e) => {
    if (from === null) return;
    let dx = e.clientX - from,
      now = performance.now(),
      da = (dx * 5) / orb.clientWidth;
    travel += Math.abs(dx) + Math.abs(e.clientY - dy);
    rot += da;
    glide += da * 0.7;
    velocity = Math.max(
      -6,
      Math.min(6, velocity * 0.35 + (da * 650) / Math.max(10, now - lastMove)),
    );
    tilt = Math.max(-0.9, Math.min(0.9, tilt + (e.clientY - dy) * 0.006));
    dy = e.clientY;
    from = e.clientX;
    lastMove = now;
    if (!playing) draw();
  };
  orb.onpointerup = (e) => {
    if (from === null) return;
    from = null;
    const r = orb.getBoundingClientRect();
    velocity *= Math.exp(-Math.max(0, performance.now() - lastMove - 100) / 300);
    if (travel < 6) {
      ping(
        ((e.clientX - r.left) * 800) / r.width - 400,
        ((e.clientY - r.top) * 800) / r.height - 400,
      );
      velocity = playing ? 1.65 : 0;
    } else ping();
  };
  orb.onpointercancel = () => {
    from = null;
    velocity = 0;
  };
  orb.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      ping();
      velocity = playing ? 2 : 0;
    } else if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      rot += e.key === "ArrowLeft" ? -0.32 : 0.32;
      draw();
    }
  };

  function fluid() {
    if (!c || !c.clientWidth) return;
    const day = false,
      W = c.clientWidth,
      H = c.clientHeight,
      scale = Math.min(2, devicePixelRatio || 1.5);
    if (c.width !== Math.round(W * scale) || c.height !== Math.round(H * scale)) {
      c.width = Math.round(W * scale);
      c.height = Math.round(H * scale);
    }
    const g = c.getContext("2d"),
      f = (8000 + amount) / 15000,
      now = phase;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clearRect(0, 0, W, H);
    const green = day ? "#008067" : "#38ffcf",
      gold = day ? "#c55e0a" : "#ffb044",
      blue = day ? "#1b51de" : "#42cfff",
      purple = day ? "#5945db" : "#9270ff";
    const R = Math.min(H * 0.31, W * 0.216),
      X = W * 0.47,
      Y = H * 0.5,
      mini = W < 200;
    function arc(r, start, end, w, col, alpha = 1) {
      g.globalAlpha = alpha;
      g.strokeStyle = col;
      g.lineWidth = w;
      g.beginPath();
      g.arc(X, Y, r, start, end);
      g.stroke();
      g.globalAlpha = 1;
    }
    halo(g, X, Y, R * 1.7, blue, day ? 0.07 : 0.17);
    function stream(input, paid, weight) {
      if (weight <= 0) return;
      const col = input ? blue : paid ? green : gold,
        xa = input ? 2 : X + R * 0.71,
        xb = input ? X - R : W - 3,
        ya = input ? Y : Y + (paid ? -1 : 1) * R * 0.69,
        yb = input ? Y : Y + (paid ? -1 : 1) * H * 0.28;
      const bands = mini ? 10 : 18;
      for (let j = 0; j < bands; j++) {
        const a = (j / bands) * tau,
          offset = now * (input ? 1.95 : 1.42) + a;
        function point(k) {
          const wave = sin(k * Math.PI),
            v = sin(k * 5 - offset),
            dx = xb - xa;
          return [
            xa + dx * k,
            ya +
              (yb - ya) * k * k * (3 - 2 * k) +
              wave * (v * (R * 0.38 + 2) * Math.sqrt(weight) + R * 0.13 * sin(k * 6 - now * 2)),
          ];
        }
        g.beginPath();
        for (let k = 0; k <= 40; k++) {
          const p = point(k / 40);
          if (!k) g.moveTo(...p);
          else g.lineTo(...p);
        }
        g.strokeStyle = input && j % 2 ? purple : col;
        g.globalAlpha = 0.19 + 0.58 * (0.5 + 0.5 * cos(offset));
        g.lineWidth = (mini ? 0.75 : 1.08) * (0.26 + 0.74 * Math.sqrt(weight));
        g.stroke();
        g.globalAlpha = 1;
        const v = (now * (0.28 + 0.08 * (j % 3)) + j * 0.618) % 1;
        if (j % 2 === 0) {
          let [x, y] = point(v);
          halo(g, x, y, 6, col, 0.44);
          dot(g, x, y, 1.55, day ? col : "#efffff");
        }
      }
      const x = input ? xa : xb,
        y = input ? ya : yb;
      halo(g, x, y, 16, col, 0.36);
      dot(g, x, y, 3, col);
      dot(g, x, y, 1.3, "#ffffff");
    }
    stream(true, false, 1);
    stream(false, true, f);
    stream(false, false, 1 - f);
    dot(g, X, Y, R, day ? "#f8fbff" : "#07142a");
    arc(R * 0.83, 0, tau, 1, blue, 0.34);
    const start = -Math.PI / 2,
      end = start + tau * f;
    g.shadowBlur = day ? 0 : 9;
    g.shadowColor = green;
    arc(R, start, end, mini ? 3 : 4, green);
    if (f < 1) {
      g.shadowColor = gold;
      arc(R, end, start + tau, mini ? 3 : 4, gold);
    }
    g.shadowBlur = 0;
    for (let i = 0; i < 60; i++) {
      let ang = start + (tau * i) / 60,
        dx = cos(ang),
        dy = sin(ang);
      line(
        g,
        X + dx * (R + 4),
        Y + dy * (R + 4),
        X + dx * (R + (i % 5 === 0 ? 10 : 6)),
        Y + dy * (R + (i % 5 === 0 ? 10 : 6)),
        i < 60 * f ? green : gold,
        1,
        0.63,
      );
    }
    const x = X + R * cos(end),
      y = Y + R * sin(end);
    halo(g, x, y, 12, green, 0.8);
    dot(g, x, y, 3.2, day ? blue : "#fff");
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = day ? "#122747" : "#f6fdff";
    g.font = "600 " + Math.max(11, Math.floor(R * 0.44)) + "px Segoe UI,Arial";
    g.fillText(
      (f === 1 ? "100" : Math.min(99, Math.round(f * 100))) + "%",
      X,
      Y - (R > 35 ? 5 : 0),
    );
    if (R > 35) {
      g.fillStyle = day ? "#465777" : "#a6cde7";
      g.font = "600 10px Segoe UI,Arial";
      g.fillText("PAID", X, Y + 14);
    }
  }

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let raf = 0,
    active = true,
    inView = false,
    chartVisible = false;
  function frame(ms) {
    raf = 0;
    if (!active || document.hidden || !playing || !(inView || chartVisible)) return;
    if (ms - prev >= 32) {
      const dt = Math.min(0.075, (ms - prev) / 1000);
      prev = ms;
      phase += dt;
      if (inView) {
        if (from === null) {
          rot += velocity * dt;
          glide += velocity * dt * 0.7;
          velocity *= Math.exp(-2.2 * dt);
          tilt *= Math.exp(-2 * dt);
        }
        if (pulse >= 0) pulse += dt * 0.87;
        t += dt * 0.55;
        level += (n - level) * (1 - Math.exp(-3.3 * dt));
        draw();
      }
      if (chartVisible) fluid();
    }
    raf = requestAnimationFrame(frame);
  }
  function resume() {
    if (active && !raf && playing) raf = requestAnimationFrame(frame);
  }
  function setPlaying(value) {
    playing = value;
    onPause(!playing);
    velocity = 0;
    pulse = -1;
    level = n;
    if (!playing) {
      cancelAnimationFrame(raf);
      raf = 0;
      draw();
      fluid();
    } else resume();
  }
  const preference = () => setPlaying(!motion.matches);
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target === orb) inView = e.isIntersecting;
      if (e.target === c) chartVisible = e.isIntersecting;
    }
    resume();
  });
  watch.observe(orb);
  watch.observe(c);
  const resize = new ResizeObserver(() => {
    const width = Math.max(
      1,
      Math.round(orb.clientWidth * Math.min(1.6, window.devicePixelRatio || 1)),
    );
    if (orb.width !== width) {
      orb.width = orb.height = width;
      draw();
    }
    fluid();
  });
  resize.observe(orb);
  resize.observe(c);
  motion.addEventListener("change", preference);
  document.addEventListener("visibilitychange", resume);
  preference();
  draw();
  fluid();
  return {
    stage(i) {
      if (i !== n) ping();
      n = i;
      if (!playing || !inView) level = n;
      draw();
    },
    payment(value) {
      amount = value;
      fluid();
    },
    toggle() {
      setPlaying(!playing);
    },
    destroy() {
      active = false;
      cancelAnimationFrame(raf);
      resize.disconnect();
      watch.disconnect();
      motion.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", resume);
      orb.onpointerdown =
        orb.onpointermove =
        orb.onpointerup =
        orb.onpointercancel =
        orb.onkeydown =
          null;
    },
  };
}
