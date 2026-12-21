/*
 * FreeLink auto update, through the background service (service-src/).
 *
 * When the app opens it starts the service, asks it whether a newer release
 * is on GitHub, and if so lets it install that release. Auto connect waits
 * for this check (updateGate), so the update is not cut off by a game.
 */
var updateGate = true; // maybeQuickStart() waits while this is true

(function () {
  'use strict';
  var SERVICE = 'http://127.0.0.1:8097';
  var GATE_MAX_MS = 12000;

  function openGate() { updateGate = false; }
  setTimeout(openGate, GATE_MAX_MS); // never hold auto connect for long

  function ask(path, cb, timeout) {
    var x = new XMLHttpRequest();
    x.timeout = timeout || 2000;
    x.onload = function () {
      var r = null;
      try { r = JSON.parse(x.responseText); } catch (e) {}
      cb(r);
    };
    x.onerror = x.ontimeout = function () { cb(null); };
    x.open('GET', SERVICE + path);
    x.send();
  }

  function appVersion() {
    try { return tizen.application.getCurrentApplication().appInfo.version; } catch (e) { return '0'; }
  }

  function toast(text) {
    if (typeof snackbarLogLong === 'function' && window.$) snackbarLogLong(text);
    else console.log('[updater] ' + text);
  }

  var launched = false;
  function launchService() {
    if (launched) return;
    launched = true;
    try {
      var pkg = tizen.application.getCurrentApplication().appInfo.packageId;
      tizen.application.launchAppControl(
        new tizen.ApplicationControl('http://tizen.org/appcontrol/operation/service'),
        pkg + '.FreeLinkService',
        function () {},
        function (e) { console.log('[updater] service launch failed: ' + e.message); openGate(); }
      );
    } catch (e) {
      console.log('[updater] service launch failed: ' + e.message);
      openGate();
    }
  }

  function install(version) {
    updateGate = true; // keep auto connect away while installing
    toast('새 버전 ' + version + ' 설치 중이에요. 1~2분 뒤 앱이 꺼지면 다시 켜 주세요.');
    ask('/update/install', function () {});
    (function watch() {
      setTimeout(function () {
        ask('/update?have=' + appVersion(), function (u) {
          if (u && u.state === 'failed') {
            toast('업데이트를 못 했어요. 지금 버전으로 계속해요. (' + u.error + ')');
            return openGate();
          }
          watch();
        }, 5000);
      }, 2000);
    })();
  }

  function checkUpdate() {
    ask('/update?have=' + appVersion(), function (u) {
      if (u && u.state === 'available' && u.latest) {
        if (u.sdb) return install(u.latest);
        toast('새 버전 ' + u.latest + ' 이 있어요. 자동 업데이트하려면 개발자 모드의 Host PC IP를 127.0.0.1로 바꾸고 재부팅해 주세요.');
      }
      openGate();
    }, 6000);
  }

  var started = Date.now();
  function waitForService() {
    ask('/status', function (r) {
      if (r) return checkUpdate();
      launchService();
      if (Date.now() - started > 8000) return openGate();
      setTimeout(waitForService, 500);
    }, 800);
  }

  window.addEventListener('load', function () {
    if (!window.tizen || !tizen.application) return openGate(); // not on a TV
    setTimeout(waitForService, 500);
  });
})();
