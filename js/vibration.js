(function () {
  var r = document.querySelector("[data-gpt-vibration]");
  if (!r) return;
  var $ = function (s) {
      return r.querySelector(s);
    },
    pad = null;
  function set(t) {
    $("[data-support]").textContent = t;
  }
  function actuator() {
    return pad && pad.vibrationActuator;
  }
  function rumble(duration) {
    var a = actuator();
    if (!a || typeof a.playEffect !== "function") {
      set(
        "Vibration testing is not supported by this browser/controller combination.",
      );
      return;
    }
    var n = Number($("[data-intensity]").value) / 100;
    Promise.resolve(
      a.playEffect("dual-rumble", {
        duration: duration,
        strongMagnitude: n,
        weakMagnitude: n,
      }),
    )
      .then(function () {
        set("Vibration command sent to the controller.");
      })
      .catch(function () {
        set(
          "The browser rejected the vibration command. Try reconnecting the controller or using another browser.",
        );
      });
  }
  function stop() {
    var a = actuator();
    if (!a) {
      set(
        "Vibration testing is not supported by this browser/controller combination.",
      );
      return;
    }
    var result =
      typeof a.reset === "function"
        ? a.reset()
        : typeof a.playEffect === "function"
          ? a.playEffect("dual-rumble", {
              duration: 0,
              strongMagnitude: 0,
              weakMagnitude: 0,
            })
          : null;
    if (!result) {
      set(
        "Vibration testing is not supported by this browser/controller combination.",
      );
      return;
    }
    Promise.resolve(result)
      .then(function () {
        set("Vibration stopped.");
      })
      .catch(function () {
        set("The browser rejected the vibration stop command.");
      });
  }
  var e = new window.GamepadTesterEngine(function (x) {
    if (x.type !== "frame") return;
    pad = x.gamepad;
    var s = $("[data-status]");
    s.classList.toggle("is-connected", !!pad);
    s.textContent = pad ? "Controller connected" : "No controller detected";
    if (pad)
      set(
        actuator() && typeof actuator().playEffect === "function"
          ? "Vibration support is available."
          : "Vibration testing is not supported by this browser/controller combination.",
      );
  });
  ["intensity", "duration"].forEach(function (k) {
    $("[data-" + k + "]").addEventListener("input", function () {
      $("[data-" + k + "-value]").textContent =
        this.value + (k === "intensity" ? "%" : " ms");
    });
  });
  $("[data-start]").addEventListener("click", function () {
    rumble(Number($("[data-duration]").value));
  });
  $("[data-stop]").addEventListener("click", stop);
  e.start();
})();
