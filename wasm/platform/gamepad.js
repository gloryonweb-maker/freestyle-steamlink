const Controller = (function() {
  let pollingInterval = null;

  const gamepads = {};

  // The left stick works like the D-pad. It has to move further to press than
  // to stay pressed, so that it does not flicker around one position.
  const STICK_PRESS = 0.6;
  const STICK_RELEASE = 0.4;
  const STICK_DIRECTIONS = [
    {button: 12, axis: 1, sign: -1}, // up
    {button: 13, axis: 1, sign: 1},  // down
    {button: 14, axis: 0, sign: -1}, // left
    {button: 15, axis: 0, sign: 1},  // right
  ];

  class Gamepad {
    constructor(gamepad) {
      this.stick = {};
      this.pressed = this.read(gamepad);
    }

    // Returns the pressed state of every button, with the stick mixed in.
    read(gamepad) {
      const pressed = [];
      for (let i = 0; i < gamepad.buttons.length; ++i) {
        pressed.push(gamepad.buttons[i].pressed);
      }
      for (const {button, axis, sign} of STICK_DIRECTIONS) {
        const value = (gamepad.axes[axis] || 0) * sign;
        this.stick[button] = value > (this.stick[button] ? STICK_RELEASE : STICK_PRESS);
        pressed[button] = !!pressed[button] || this.stick[button];
      }
      return pressed;
    }

    analyze(gamepad) {
      const oldPressed = this.pressed;
      this.pressed = this.read(gamepad);

      for (let i = 0; i < this.pressed.length; ++i) {
        if (!!oldPressed[i] !== !!this.pressed[i]) {
          window.dispatchEvent(
              new CustomEvent('gamepadbuttonpressed',
                  {
                    detail: {
                      key: i,
                      pressed: !!this.pressed[i],
                    },
                  }));
        }
      }
    }
  }

  function gamepadConnected(gamepad) {
    gamepads[gamepad.index] = new Gamepad(gamepad);
  }

  function gamepadDisconnected(gamepad) {
    delete gamepads[gamepad.index];
  }

  function analyzeGamepad(gamepad) {
    const pGamepad = gamepads[gamepad.index];

    if (pGamepad) {
      pGamepad.analyze(gamepad);
    } else {
      // Do not rely on the gamepadconnected event alone: a controller that was
      // connected before the app started may never send it.
      gamepadConnected(gamepad);
    }
  }

  function pollGamepads() {
    const gamepads =
        navigator.getGamepads ?
          navigator.getGamepads() :
          (navigator.webkitGetGamepads ? navigator.webkitGetGamepads : []);
    for (const gamepad of gamepads) {
      if (gamepad) {
        analyzeGamepad(gamepad);
      }
    }
  }

  function startWatching() {
    if (!pollingInterval) {
      window.addEventListener('gamepadconnected', function(e) {
        gamepadConnected(e.gamepad);
      });
      window.addEventListener('gamepaddisconnected', function(e) {
        gamepadDisconnected(e.gamepad);
      });
      pollingInterval = setInterval(pollGamepads, 5);
    }
  }

  function stopWatching() {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
  }

  return {startWatching, stopWatching};
})();
