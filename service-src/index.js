'use strict';

/*
 * FreeLink background service (same idea as CloudPlay's).
 *
 * It keeps FreeLink up to date without a PC: the app page asks it for the
 * latest GitHub release, and it downloads FreeLink.wgt and installs it
 * through the TV's developer daemon (sdbd, 127.0.0.1:26101), as the Tizen
 * Studio tools do (vd_appinstall).
 *
 * The app page talks to it over plain HTTP on 127.0.0.1:8097
 * (CloudPlay uses 8095/8096, so both apps can be installed together):
 *   GET /status                -> {"state": "ready", "sdb": true|false, "version": "..."}
 *   GET /update?have=1.0.6     -> {"state": "none"|"available"|..., "latest": "1.0.7"}
 *   GET /update/install        -> downloads and installs the latest release
 *
 * Needs: developer mode on, Host PC IP set to 127.0.0.1.
 */

var http = require('http');
var net = require('net');
var adbhost = require('adbhost');
var updater = require('./updater.js');

var PORT = 8097;
// Only for testing from a PC; on the TV this stays 127.0.0.1.
var HOST = process.env.FREELINK_TV_HOST || '127.0.0.1';

function log(s) { console.log('[freelink] ' + s); }

// Is the developer daemon reachable from here (Host PC IP = 127.0.0.1)?
var sdbOk = false;
function probeSdb(cb) {
  var s = net.connect(26101, HOST);
  var done = function (ok) {
    s.destroy();
    sdbOk = ok;
    if (cb) cb(ok);
  };
  s.setTimeout(1500);
  s.on('connect', function () { done(true); });
  s.on('error', function () { done(false); });
  s.on('timeout', function () { done(false); });
}

// Runs "shell:0 <cmd>" on the daemon; onData gets its output, onDone(err)
// runs once when the command ends or the connection fails.
function sdbShell(cmd, onData, onDone) {
  var done = false;
  var client;
  function finish(err) {
    if (done) return;
    done = true;
    try { client._stream.end(); } catch (e) {}
    onDone(err);
  }
  try {
    client = adbhost.createConnection({ host: HOST, port: 26101 });
  } catch (e) {
    return finish('sdb: ' + e.message);
  }
  client._stream.on('error', function (e) {
    finish('sdb: ' + (e.code || e.message) + ' (Host PC IP를 127.0.0.1로 설정해야 해요)');
  });
  client._stream.on('connect', function () {
    // Give the CNXN handshake a moment before opening a stream.
    setTimeout(function () {
      var sh = client.createStream('shell:0 ' + cmd);
      sh.on('data', function (d) { onData(d.toString()); });
      sh.on('end', function () { finish(); });
      sh.on('close', function () { finish(); });
    }, 800);
  });
  setTimeout(function () { finish('sdb: timeout'); }, 180000);
}

function serve() {
  http.createServer(function (req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');
    if (req.url.indexOf('/update/install') === 0) {
      if (!sdbOk) {
        updater.info.state = 'failed';
        updater.info.error = 'Host PC IP를 127.0.0.1로 설정해야 해요';
        return res.end(JSON.stringify(updater.info));
      }
      updater.install(sdbShell);
      return res.end(JSON.stringify(updater.info));
    }
    if (req.url.indexOf('/update') === 0) {
      var have = (/[?&]have=([0-9.]+)/.exec(req.url) || [])[1] || '0';
      var answered = false;
      var reply = function () {
        if (answered) return;
        answered = true;
        var out = {};
        Object.keys(updater.info).forEach(function (k) { out[k] = updater.info[k]; });
        out.sdb = sdbOk;
        res.end(JSON.stringify(out));
      };
      probeSdb(function () { updater.check(have, reply); });
      // Do not hold the app's start for a slow network.
      setTimeout(reply, 4000);
      return;
    }
    probeSdb(function (ok) {
      res.end(JSON.stringify({ state: 'ready', sdb: ok }));
    });
  }).listen(PORT, '127.0.0.1');
}

module.exports.onStart = function () {
  log('service started');
  serve();
  probeSdb(function (ok) { log('sdb ' + (ok ? 'reachable' : 'not reachable')); });
};

module.exports.onRequest = function () {};

module.exports.onExit = function () {};
