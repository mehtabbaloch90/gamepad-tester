(function (root) {
  "use strict";
  function GamepadEngine(onChange) {
    this.onChange = onChange || function () {};
    this.selectedIndex = null;
    this.lastIds = "";
    this.running = false;
    this.boundFrame = this.frame.bind(this);
    this.handleConnection = this.handleConnection.bind(this);
    window.addEventListener("gamepadconnected", this.handleConnection);
    window.addEventListener("gamepaddisconnected", this.handleConnection);
  }
  GamepadEngine.prototype.getPads = function () {
    return Array.prototype.filter.call(
      navigator.getGamepads ? navigator.getGamepads() : [],
      Boolean,
    );
  };
  GamepadEngine.prototype.start = function () {
    if (!this.running) {
      this.running = true;
      this.frame();
    }
  };
  GamepadEngine.prototype.stop = function () {
    this.running = false;
  };
  GamepadEngine.prototype.select = function (index) {
    this.selectedIndex = index === "" ? null : Number(index);
  };
  GamepadEngine.prototype.getSelected = function (pads) {
    pads = pads || this.getPads();
    if (this.selectedIndex !== null) {
      var selected =
        pads.filter(function (pad) {
          return pad.index === this.selectedIndex;
        }, this)[0] || null;
      if (selected) return selected;
      this.selectedIndex = null;
    }
    return pads[0] || null;
  };
  GamepadEngine.prototype.handleConnection = function () {
    this.onChange({ type: "connection", pads: this.getPads() });
  };
  GamepadEngine.prototype.frame = function (time) {
    if (!this.running) return;
    var pads = this.getPads();
    var ids = pads
      .map(function (p) {
        return p.index + ":" + p.id;
      })
      .join("|");
    if (ids !== this.lastIds) {
      this.lastIds = ids;
      this.onChange({ type: "connection", pads: pads });
    }
    this.onChange({
      type: "frame",
      time: time || performance.now(),
      pads: pads,
      gamepad: this.getSelected(pads),
    });
    root.requestAnimationFrame(this.boundFrame);
  };
  GamepadEngine.prototype.destroy = function () {
    this.stop();
    window.removeEventListener("gamepadconnected", this.handleConnection);
    window.removeEventListener("gamepaddisconnected", this.handleConnection);
  };
  root.GamepadTesterEngine = GamepadEngine;
})(window);
