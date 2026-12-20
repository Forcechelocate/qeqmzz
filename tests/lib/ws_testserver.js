// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const wss = require('ws').Server;

module.exports = (port, cb) => {
  return new wss({ port }, cb);
};

