(function () {
  "use strict";
  var root = document.querySelector("[data-gpt-universal]");
  if (!root || !window.GamepadTesterEngine) return;
  var $ = function (s) {
      return root.querySelector(s);
    },
    U = window.GamepadTesterUtils;
  var status = $("[data-status]"),
    selector = $("[data-selector]"),
    buttonHost = $("[data-buttons]"),
    axisHost = $("[data-axes]");
  var buttonNodes = [],
    axisNodes = [],
    lastPad = null;
  function setStatus(text, connected) {
    status.textContent = text;
    status.classList.toggle("is-connected", !!connected);
  }
  function populate(pads) {
    var current = selector.value;
    selector.innerHTML =
      '<option value="">Auto-select first controller</option>';
    pads.forEach(function (p) {
      var o = document.createElement("option");
      o.value = p.index;
      o.textContent = "#" + p.index + " · " + p.id.slice(0, 45);
      selector.appendChild(o);
    });
    selector.value = current;
  }
  function createControls(pad) {
    buttonHost.innerHTML = "";
    axisHost.innerHTML = "";
    buttonNodes = [];
    axisNodes = [];
    pad.buttons.forEach(function (_, i) {
      var e = document.createElement("div");
      e.className = "gpt-button";
      e.innerHTML =
        "<span>" + U.buttonName(i, pad.mapping) + "</span><b>0%</b>";
      buttonHost.appendChild(e);
      buttonNodes.push(e);
    });
    pad.axes.forEach(function (_, i) {
      var e = document.createElement("div");
      e.className = "gpt-axis-row";
      e.innerHTML =
        "<span>Axis " +
        i +
        '</span><i class="gpt-track"><i class="gpt-fill"></i></i><b>0.00</b>';
      axisHost.appendChild(e);
      axisNodes.push(e);
    });
  }
  function render(pad) {
    if (!pad) {
      setStatus("No controller detected", false);
      $("[data-name]").textContent = "—";
      $("[data-index]").textContent = "—";
      $("[data-mapping]").textContent = "—";
      $("[data-counts]").textContent = "—";
      buttonHost.innerHTML = "";
      axisHost.innerHTML =
        '<p class="gpt-note">Axes appear after a controller is detected.</p>';
      buttonNodes = [];
      axisNodes = [];
      [
        ["0", "X 0.00 · Y 0.00"],
        ["1", "X 0.00 · Y 0.00"],
      ].forEach(function (s) {
        $('[data-stick="' + s[0] + '"]').style.transform = "translate(0,0)";
        $('[data-stick-value="' + s[0] + '"]').textContent = s[1];
      });
      lastPad = null;
      return;
    }
    if (
      !lastPad ||
      lastPad.index !== pad.index ||
      lastPad.buttons.length !== pad.buttons.length ||
      lastPad.mapping !== pad.mapping
    ) {
      createControls(pad);
      lastPad = pad;
    }
    setStatus("Controller connected", true);
    $("[data-name]").textContent = pad.id.slice(0, 42);
    $("[data-index]").textContent = "#" + pad.index;
    $("[data-mapping]").textContent = pad.mapping || "custom";
    $("[data-counts]").textContent =
      pad.buttons.length + " / " + pad.axes.length;
    pad.buttons.forEach(function (b, i) {
      var n = buttonNodes[i],
        v = U.percent(b.value);
      if (n) {
        n.classList.toggle("is-pressed", b.pressed);
        n.lastElementChild.textContent = v + "%";
      }
    });
    pad.axes.forEach(function (v, i) {
      var n = axisNodes[i];
      if (n) {
        n.querySelector(".gpt-fill").style.width = (v + 1) * 50 + "%";
        n.lastElementChild.textContent = U.number(v);
      }
    });
    [
      [0, 0, 1],
      [1, 2, 3],
    ].forEach(function (s) {
      var x = pad.axes[s[1]] || 0,
        y = pad.axes[s[2]] || 0,
        d = $('[data-stick="' + s[0] + '"]'),
        l = $('[data-stick-value="' + s[0] + '"]');
      d.style.transform = "translate(" + x * 70 + "px," + y * 70 + "px)";
      l.textContent = "X " + U.number(x) + " · Y " + U.number(y);
    });
  }
  var engine = new window.GamepadTesterEngine(function (e) {
    if (e.type === "connection") populate(e.pads);
    if (e.type === "frame") render(e.gamepad);
  });
  selector.addEventListener("change", function () {
    engine.select(this.value);
    lastPad = null;
  });
  $("[data-reset]").addEventListener("click", function () {
    lastPad = null;
    render(engine.getSelected());
  });
  $("[data-clear]").addEventListener("click", function () {
    setStatus(
      "Status cleared — press a controller button",
      !!engine.getSelected(),
    );
  });
  engine.start();
  window.GamepadTester = { engine: engine };
})();
