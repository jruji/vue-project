// store/index.ts
// VueX を利用して global に値の受け渡しを実現する

import { createStore } from "vuex";
import { config } from "../../config";
import type { Log, NotificationData } from "../global.d";


const serverUrl =config.serverUrl1 ;

console.log("store init:",  { serverUrl });
const logArray: Log[] = []; // logを格納するarray
const notificationData: NotificationData = {
  path: "",
  body: "Body: ",
};

export default createStore({
  state: {
    serverUrl: serverUrl,
    request: "Request:",
    statusCode: "Response: status code",
    response: "Response: data",
    logId: 0,
    logArray: logArray,
    notificationData: notificationData,
    webSocketIsConnected: false,
  },
  getters: {
    serverUrl: (state) => state.serverUrl,
    request: (state) => state.request,
    statusCode: (state) => state.statusCode,
    response: (state) => state.response,
    logId: (state) => state.logId,
    logArray: (state) => state.logArray,
    notificationData: (state) => state.notificationData,
    webSocketIsConnected: (state) => state.webSocketIsConnected,
  },
  mutations: {

    setServerUrl: function (state, value) {
      state.serverUrl = value;
    },

    setRequest: function (state, value) {
      state.request = value;
    },
    setStatusCode: function (state, value) {
      state.statusCode = value;
    },
    setResponse: function (state, value) {
      state.response = value;
    },
    setLogId: function (state, value) {
      state.logId = value;
    },
    setLogArray: function (state, value) {
      state.logArray = value;
    },
    setNotificationData: function (state, value) {
      state.notificationData = value;
    },
    setWebSocketIsConnected: function (state, value) {
      state.webSocketIsConnected = value;
    },
  },
  actions: {

    setServerUrl: function ({ commit }, value) {
      commit("setServerUrl", value);
    },
    setRequest: function ({ commit }, value) {
      commit("setRequest", value);
    },
    setStatusCode: function ({ commit }, value) {
      commit("setStatusCode", value);
    },
    setResponse: function ({ commit }, value) {
      commit("setResponse", value);
    },
    setLogId: function ({ commit }, value) {
      commit("setLogId", value);
    },
    setLogArray: function ({ commit }, value) {
      commit("setLogArray", value);
    },
    setNotificationData: function ({ commit }, value) {
      commit("setNotificationData", value);
    },
    setWebSocketIsConnected: function ({ commit }, value) {
      commit("setWebSocketIsConnected", value);
    },
  },
  modules: {},
});
