(function () {
  var graph = document.getElementById("graph");
  var curve = document.getElementById("curve");
  var equation = document.getElementById("equation");
  var eulerMark = document.getElementById("euler-mark");
  var live = document.getElementById("equation-live");
  var k = 1;
  var euler = false;

  function draw(announce) {
    if (!curve || !equation) return;
    if (euler) {
      curve.setAttribute("points", "");
      if (eulerMark) eulerMark.hidden = false;
      equation.textContent = "x\u00B2 + y\u00B2 = 1";
    } else {
      if (eulerMark) eulerMark.hidden = true;
      var left = 48;
      var right = 440;
      var mid = 270;
      var amp = 150;
      var points = [];
      var step;
      for (step = 0; step <= 96; step += 1) {
        var t = step / 96;
        var x = -Math.PI * 2 + t * Math.PI * 4;
        var y = Math.sin(k * x);
        var px = left + t * (right - left);
        var py = mid - y * amp;
        points.push(px.toFixed(1) + "," + py.toFixed(1));
      }
      curve.setAttribute("points", points.join(" "));
      equation.textContent = "y = sin(" + k.toFixed(2) + "x)";
    }
    if (announce && live) live.textContent = equation.textContent;
  }

  function kFromClientX(clientX) {
    var rect = graph.getBoundingClientRect();
    var t = (clientX - rect.left) / rect.width;
    var clamped = Math.min(1, Math.max(0, t));
    return 0.35 + clamped * 2.7;
  }

  if (graph) {
    draw(false);
    graph.addEventListener("pointermove", function (event) {
      if (euler) return;
      if (event.pointerType === "touch" && event.buttons === 0) return;
      k = kFromClientX(event.clientX);
      draw(false);
    });
    graph.addEventListener("pointerup", function () {
      draw(true);
    });
    graph.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        euler = false;
        k += event.key === "ArrowRight" ? 0.15 : -0.15;
        k = Math.min(3.05, Math.max(0.35, k));
        draw(true);
      }
      if (event.key === "e" || event.key === "E") {
        event.preventDefault();
        euler = !euler;
        draw(true);
      }
    });
  }

  var panels = Array.prototype.slice.call(document.querySelectorAll(".interest-panel"));
  var interestButtons = Array.prototype.slice.call(document.querySelectorAll(".interest"));
  var piano = document.getElementById("piano");
  var pianoButton = document.getElementById("interest-piano");
  var pianoClose = document.getElementById("piano-close");

  function closePanels(exceptId) {
    panels.forEach(function (panel) {
      var keep = panel.id === exceptId;
      panel.hidden = !keep;
    });
    interestButtons.forEach(function (button) {
      var controls = button.getAttribute("aria-controls") || "";
      var keeps = exceptId && controls.split(" ").indexOf(exceptId) !== -1;
      if (button === pianoButton && piano && !piano.hidden && exceptId === "panel-piano") {
        button.setAttribute("aria-expanded", "true");
        return;
      }
      button.setAttribute("aria-expanded", keeps ? "true" : "false");
    });
  }

  function setPiano(open) {
    if (!piano) return;
    piano.hidden = !open;
    document.body.classList.toggle("piano-open", open);
    if (pianoButton) pianoButton.setAttribute("aria-expanded", open ? "true" : "false");
    var panel = document.getElementById("panel-piano");
    if (panel) panel.hidden = !open;
  }

  interestButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var controls = (button.getAttribute("aria-controls") || "").split(" ");
      var panelId = controls.filter(function (id) { return id.indexOf("panel-") === 0; })[0];
      var panel = document.getElementById(panelId);
      var willOpen = panel && panel.hidden;
      if (button === pianoButton) {
        if (piano && !piano.hidden) {
          setPiano(false);
          closePanels(null);
          return;
        }
        closePanels("panel-piano");
        setPiano(true);
        var firstKey = piano.querySelector(".key");
        if (firstKey) firstKey.focus();
        return;
      }
      setPiano(false);
      if (!willOpen) {
        closePanels(null);
        return;
      }
      closePanels(panelId);
      button.setAttribute("aria-expanded", "true");
      if (panel) panel.hidden = false;
    });
  });

  if (pianoClose) {
    pianoClose.addEventListener("click", function () {
      setPiano(false);
      if (pianoButton) pianoButton.focus();
    });
  }

  document.querySelectorAll(".element").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".element").forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      var note = document.getElementById("element-note");
      if (note) note.textContent = button.getAttribute("data-fact") || "";
    });
  });

  var quiet = document.getElementById("quiet-note");
  var quietText = document.getElementById("quiet-note-text");
  if (quiet && quietText) {
    quiet.addEventListener("click", function () {
      var open = quiet.getAttribute("aria-expanded") === "true";
      quiet.setAttribute("aria-expanded", open ? "false" : "true");
      quietText.hidden = open;
    });
  }

  var audioCtx = null;
  var pointerPlayed = false;

  function play(freq) {
    var AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    var now = audioCtx.currentTime;
    osc.type = "sine";
    osc.frequency.value = Number(freq);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.52);
  }

  document.querySelectorAll(".key").forEach(function (key) {
    key.addEventListener("pointerdown", function () {
      pointerPlayed = true;
      key.classList.add("is-on");
      play(key.getAttribute("data-freq"));
    });
    key.addEventListener("pointerup", function () { key.classList.remove("is-on"); });
    key.addEventListener("pointerleave", function () { key.classList.remove("is-on"); });
    key.addEventListener("click", function () {
      if (pointerPlayed) {
        pointerPlayed = false;
        return;
      }
      play(key.getAttribute("data-freq"));
    });
  });
})();

 const cube = document.getElementById('cube');

document.addEventListener('mousemove', (e) => {
  // Calculate cursor position from -0.5 (left/top) to +0.5 (right/bottom)
  const xRatio = (e.clientX / window.innerWidth) - 0.5;
  const yRatio = (e.clientY / window.innerHeight) - 0.5;

  // Multiply by 360 so moving edge-to-edge rotates a full circle
  const rotateY = xRatio * 360;
  const rotateX = -yRatio * 360; // Inverted so moving up tilts the top forward

  cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});