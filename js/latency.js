(function () {
  var root = document.querySelector("[data-gpt-latency]");
  if (!root) return;
  var $ = function (selector) {
    return root.querySelector(selector);
  };
  var running = false;
  var lastTime = 0;
  var samples = [];
  var history = [];
  var maxHistory = 12;

  function reset() {
    lastTime = 0;
    samples = [];
    history = [];
    ["hz", "average", "min", "max", "delay"].forEach(function (key) {
      $("[data-" + key + "]").textContent = "—";
    });
    $("[data-history]").textContent = "Start measurement to collect samples.";
  }
  function render(milliseconds) {
    var hertz = 1000 / milliseconds;
    samples.push(hertz);
    if (samples.length > 600) samples.shift();
    history.push(hertz);
    if (history.length > maxHistory) history.shift();
    var sum = samples.reduce(function (total, value) {
      return total + value;
    }, 0);
    var minimum = Math.min.apply(null, samples);
    var maximum = Math.max.apply(null, samples);
    $("[data-hz]").textContent = hertz.toFixed(1);
    $("[data-average]").textContent = (sum / samples.length).toFixed(1);
    $("[data-min]").textContent = minimum.toFixed(1);
    $("[data-max]").textContent = maximum.toFixed(1);
    $("[data-delay]").textContent = milliseconds.toFixed(2) + " ms";
    $("[data-history]").textContent = history
      .map(function (value) {
        return value.toFixed(1) + " Hz";
      })
      .join(" · ");
  }
  var engine = new window.GamepadTesterEngine(function (event) {
    if (event.type !== "frame") return;
    var status = $("[data-status]");
    status.classList.toggle("is-connected", !!event.gamepad);
    status.textContent = event.gamepad
      ? "Controller connected"
      : "No controller detected";
    if (running && event.gamepad) {
      if (lastTime) render(event.time - lastTime);
      lastTime = event.time;
    }
  });
  $("[data-toggle]").addEventListener("click", function () {
    running = !running;
    this.textContent = running ? "Stop measurement" : "Start measurement";
    lastTime = 0;
  });
  $("[data-reset]").addEventListener("click", reset);
  engine.start();
})();
