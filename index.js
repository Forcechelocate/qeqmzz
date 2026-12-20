// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
module.exports = exports = {
  PublicClient: require('./lib/clients/public.js'),
  WebsocketClient: require('./lib/clients/websocket.js'),
  AuthenticatedClient: require('./lib/clients/authenticated.js'),
  Orderbook: require('./lib/orderbook.js'),
  OrderbookSync: require('./lib/orderbook_sync.js'),
};

