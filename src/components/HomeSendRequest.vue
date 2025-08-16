<!-- components/HomeSendRequest.vue -->
<!-- Home page の Send Request component を作成する -->
<!-- Send ボタンの処理では、送信だけでなく受信処理も含む -->
<!-- Web socket の処理も含む -->

<template>
  <h1>Requests</h1>
  <div class="homeSendRequest" style="mar">
    <div class="card">
      <div class="card-header">
        <div class="row">
          <div class="col-auto h5 mt-2">Send Request</div>
          <div class="col-auto"></div>
          <!-- Display server URL -->
          <div class="col-auto mt-2">{{ serverUrl }}</div>
          <!-- Connect web socket ボタン for 実証システム-->
          <div class="col"></div>
          <!-- SENDボタン -->
          <div class="col-auto mt-1 pl-0">
            <button type="button" class="btn btn-secondary btn-sm fw-bold" title="Send request"
              v-on:click="sendButtonIsClicked">
              Send
            </button>
          </div>
        </div>
      </div>

      <div class="card-body pt-2 pb-2">
        <form>
          <div class="row g-1">
            <!-- Method selection -->
            <div class="col-md-1">
              <label for="inputMethod">Method</label>
              <select id="inputMethod" class="form-control" v-model="methodSelected" v-on:change="methodIsUpdated">
                <option v-for="method in methodList" :key="method">
                  {{ method }}
                </option>
              </select>
            </div>
            <!-- Service selection -->
            <div class="col-md-2">
              <label for="inputService">Service</label>
              <select id="inputService" class="form-control" v-model="serviceSelected" v-on:change="serviceIsUpdated">
                <option v-for="service in serviceList" :key="service">
                  {{ service }}
                </option>
              </select>
            </div>
            <!-- Id selection -->
            <div class="col-md-2">
              <label for="inputId">Id</label>
              <select id="inputId" class="form-control" title="Id" v-model="idSelected" v-on:change="idIsUpdated">
                <option v-for="idInfo in idInfoList" v-bind:title="idInfo.deviceType" :key="idInfo.id">
                  {{ idInfo.id }}
                </option>
              </select>
            </div>
            <!-- Resource type selection -->
            <div class="col-md-2">
              <label for="inputResourceType">Resource Type</label>
              <select id="inputResourceType" class="form-control" v-model="resourceTypeSelected"
                v-on:change="resourceTypeIsUpdated">
                <option v-for="resourceType in resourceTypeList" :key="resourceType">
                  {{ resourceType }}
                </option>
              </select>
            </div>
            <!-- Resource name selection -->
            <div class="col-md-3">
              <label for="inputResourceName">Resource Name</label>
              <select id="inputResourceName" class="form-control" v-model="resourceNameSelected"
                v-on:change="resourceNameIsUpdated">
                <option v-for="resourceName in resourceNameList" :key="resourceName">
                  {{ resourceName }}
                </option>
              </select>
            </div>
            <!-- URL parameters input -->
            <div class="col-md-2">
              <label for="inputQuery">URL Parameters</label>
              <input type="text" class="form-control" id="inputQuery" v-model="query" />
            </div>
          </div>
          <div><label for="inputQuery">Token</label>
            <div class="row">
              <div class="col-md-2"><select id="inputTokenType" class="form-control" v-model="tokenType"
                  v-on:change="tokenTypeIsUpdated">
                  <option v-for="type in tokenTypeList" :key="type">
                    {{ type }}
                  </option>
                </select>
              </div>
              <div class="col-lg-10"><input type="text" class="form-control" id="inputQuery" v-model="token" /></div>
            </div>
          </div>
          <!-- Display device type -->
          <div class="row" id="second-line">
            <div class="col-md-3"></div>
            <div class="col-md-2">
              <label>{{ deviceType }}</label>
            </div>
          </div>

          <div class="input-group mb-2">
            <span class="input-group-text">Body data</span>
            <input type="text" class="form-control" id="inputBody" v-model="body" />
            <button type="button" class="btn btn-secondary btn-sm fw-bold" title="Copy from Response"
              v-on:click="copyFromResponseButtonIsClicked">
              Copy from Response
            </button>
            <button type="button" class="btn btn-secondary btn-sm fw-bold ms-1" title="Clear"
              v-on:click="clearBodyButtonIsClicked">
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
  <HomeRequestResponse />
  <HomeLog />
</template>

<script lang="ts">
import type { Log, NotificationData, IdInfo } from "../global.d";
import HomeRequestResponse from "./HomeRequestResponse.vue";
import HomeLog from "./HomeLog.vue";
import "../deviceId";
import axios from "axios";
import { config } from "../../config";
import Swal from "sweetalert2";

console.log("HomeSendRequest init");
let g_statusCode = ""; // fetch API の statusCode を保持するため
const tokenTypeList: string[] = ['Bearer', 'Access', 'JWT'];
const idInfoList: IdInfo[] = []; // プロパティの初期化用データ
const resourceTypeList: string[] = []; // プロパティの初期化用データ
type ThingInfo = {
  deviceType: string;
  propertyList: string[];
  propertyListWritable: string[];
  actionList: string[];
};
let g_thingInfo: { [key: string]: ThingInfo } = {};
type Option = {
  method: string;
  headers: Headers;
  body?: string;
};

export default {
  name: "HomeSendRequest_",
  components: {
    HomeRequestResponse,
    HomeLog
  },

  data() {
    return {
      methodList: ["GET", "PUT", "POST", "DELETE"],
      methodSelected: "GET",
      serviceList: ["/elapi", "/elapi/v1", "/elapi/v1/devices"], // [/devices, /groups]
      serviceSelected: "",
      idInfoList: idInfoList, // [{deviceType:"/aircon", id:"0123"},... ] GET /devices, groups, bulk, histories のレスポンスを利用
      idSelected: "",
      idToolTip: "tool tip",
      deviceType: "",
      resourceTypeList: resourceTypeList, // [/properties, /actions]
      resourceTypeSelected: "",
      resourceNameList: [""], // [/airFlowLevel, /roomTemperature,...]
      resourceNameSelected: "",
      query: "",
      body: "",
      tokenTypeList: ["Bearer", "Access", "JWT"],
      tokenType: "",
      token: ""
    };
  },
  computed: {

    serverUrl: {
      get() {
        return this.$store.getters.serverUrl;
      },
      set(value: any) {
        this.$store.dispatch("setServerUrl", value);
      },
    },
    request: {
      get() {
        return this.$store.getters.request;
      },
      set(value: any) {
        this.$store.dispatch("setRequest", value);
      },
    },
    statusCode: {
      get() {
        return this.$store.getters.statusCode;
      },
      set(value: any) {
        this.$store.dispatch("setStatusCode", value);
      },
    },
    response: {
      get() {
        return this.$store.getters.response;
      },
      set(value: any) {
        this.$store.dispatch("setResponse", value);
      },
    },
    logId: {
      get() {
        return this.$store.getters.logId;
      },
      set(value: any) {
        this.$store.dispatch("setLogId", value);
      },
    },
    logArray: {
      get() {
        return this.$store.getters.logArray;
      },
      set(value: any) {
        this.$store.dispatch("setLogArray", value);
      },
    },
    notificationData: {
      get() {
        return this.$store.getters.notificationData;
      },
      set(value: any) {
        this.$store.dispatch("setNotificationData", value);
      },
    },
    webSocketIsConnected: {
      get() {
        return this.$store.getters.webSocketIsConnected;
      },
      set(value: any) {
        this.$store.dispatch("setWebSocketIsConnected", value);
      },
    },
  },
  methods: {
    async getId(accessToken: string): Promise<IdInfo[]> {
      const response = await axios.get(this.serverUrl + '/elapi/v1/devices', {
        headers: {
          'Authorization': 'Bearer ' + accessToken,
          'Content-Type': 'application/json'
        }
      });
      let idMap: IdInfo[] = [];
      if (response.status == 200) {
        for (const dev of response.data.devices) {
          idMap.push(dev.deviceType, dev.id);
        }
      }
      return idMap;
    },
    // SENDボタンがクリックされたときの処理
    sendButtonIsClicked: function () {
      // UI から path, url の作成
      let path = "";
      if (this.serviceSelected !== "") {
        path += this.serviceSelected;
        if (this.idSelected !== "") {
          path += this.idSelected;
          if (this.resourceTypeSelected !== "") {
            path += this.resourceTypeSelected;
            if (this.resourceNameSelected !== "") {
              path += this.resourceNameSelected;
              if (this.query !== "") {
                path += "?" + this.query;
              }
            }
          }
        }
      } else {
        Swal.fire({
          text: "Please select a Service",
          confirmButtonColor: "#73a0e9"
        });
        return;
      }
      const url = this.serverUrl + path;
      console.log("method: sendButtonIsClicked", { url });
      const headers = new Headers({
        "Content-Type": "application/json",
      });

        const parts = this.token.split('.');
        if (this.tokenType == "JWT" && parts.length != 3) {
          Swal.fire({
            text: "Invalid Token Format",
            confirmButtonColor: "#73a0e9"
          }); return;
        }
        headers.append("Authorization", "Bearer " + this.token);
      
      let option: Option = {
        method: this.methodSelected,
        headers: headers,
      };
      if (this.methodSelected !== "GET") {
        option.body = this.body;
      }

      // Request & Response の 表示内容設定
      this.request =
        "REQ: " + this.methodSelected + " " + url + "\n" + this.body;
      // Request を LOGに追加
      let log: Log = {
        id: String(this.logId++),
        timeStamp: timeStamp(),
        direction: "REQ",
        statusCode: "",
        data: this.methodSelected + " " + url,
        body: this.body,
      };
      this.logArray.push(log);

      // ECHONET Lite WebAPI Server へのアクセス
      fetch(url, option)
        .then((response) => {
          // Response 内容設定
          const statusCode = response.status + " " + response.statusText;
          this.statusCode = "RES: " + statusCode;
          g_statusCode = statusCode;
          if (this.methodSelected == "DELETE") {
            this.response = "";
            return;
          } else {
            return response.json();
          }
        })
        .then((data) => {
          console.log("Success:", { data });
          // Response の data 内容設定
          this.response = data;
          // RESPONSE を LOG に追加
          let log: Log = {
            id: String(this.logId++),
            timeStamp: timeStamp(),
            direction: "RES",
            statusCode: g_statusCode,
            data: data,
            body: "",
          };
          this.logArray.push(log);

          // ECHONET Lite WebApi Serverからの response 処理
          if (this.methodSelected == "GET") {
            // GET /elapi/v1 の場合
            // serviceListを新規に作成する
            let regex = /\/v1$/; // 正規表現：行末が'/v1'
            if (regex.test(url)) {
              // let serviceList = [""];
              if (data.v1 !== undefined) {
                for (let service of data.v1) {
                  // if(!this.serviceList.includes("/elapi/v1/" + service.name))
                  // this.serviceList.push("/elapi/v1/" + service.name);
                }
              }
              console.log("GET /elapi/v1 serviceListの更新:", this.serviceList);
              // this.serviceList = serviceList;
              // 入力フィールドserviceの表示項目の更新
              this.serviceSelected = this.serviceList[1] ? this.serviceList[1] : "";
            }

            // GET /elapi/v1/devices, groups, bulks, histories, resHistories の場合
            // idInfoListを新規に作成する
            let service = "";
            regex = /\/devices$/; // 正規表現：行末が'/devices'
            if (regex.test(url)) {
              service = "devices";
            }
            regex = /\/groups$/; // 正規表現：行末が'/groups'
            if (regex.test(url)) {
              service = "groups";
            }
            regex = /\/bulks$/; // 正規表現：行末が'/bulks'
            if (regex.test(url)) {
              service = "bulks";
            }
            regex = /\/histories$/; // 正規表現：行末が'/histories'
            if (regex.test(url)) {
              service = "histories";
            }
            regex = /\/resHistories$/; // 正規表現：行末が'/resHistories'
            if (regex.test(url)) {
              service = "resHistories";
            }

            if (service !== "") {
              this.idInfoList = [{ deviceType: "", id: "" }];
              if (data[service] !== undefined) {
                for (let thing of data[service]) {
                  const deviceType =
                    thing.deviceType !== undefined ? thing.deviceType : "";
                  const idInfo = { id: "/" + thing.id, deviceType: deviceType };
                  this.idInfoList.push(idInfo);
                }
              }

              this.idInfoList.sort(function (a, b) {
                var nameA = a.deviceType.toUpperCase(); // 大文字と小文字を無視する
                var nameB = b.deviceType.toUpperCase(); // 大文字と小文字を無視する
                if (nameA < nameB) {
                  return -1;
                }
                if (nameA > nameB) {
                  return 1;
                }
                return 0;
              });
              console.log(
                "GET /elapi/v1/devices idInfoListの更新:",
                idInfoList
              );

              // 入力フィールドidの表示項目の更新
              this.idSelected = "";
              // Device Typeの表示項目の更新
              this.deviceType = updateDeviceType(this.idSelected.slice(1));
              console.log("call updateDeviceType()", this.idSelected.slice(1));
            }

            // GET /elapi/v1/devices, groups, bulks, histories, resHistories/<id> の場合
            // responseはthing (device/group/bulk/history) description -> g_thingInfoに情報を追加
            // this.resourceTypeListにresource typeをpushする
            // this.resourceNameListにresource nameをpushする
            service = "";
            regex = /\/devices\/([0-9]|[a-z]|[A-Z]|-|-)+$/; // 正規表現'/devices/'の後、行末まで英数字
            if (regex.test(url)) {
              service = "devices";
            }
            regex = /\/groups\/([0-9]|[a-z]|[A-Z]|-)+$/; // 正規表現'/groups/'の後、行末まで英数字
            if (regex.test(url)) {
              service = "groups";
            }
            regex = /\/bulks\/([0-9]|[a-z]|[A-Z]|-)+$/; // 正規表現'/bulks/'の後、行末まで英数字
            if (regex.test(url)) {
              service = "bulks";
            }
            regex = /\/histories\/([0-9]|[a-z]|[A-Z]|-)+$/; // 正規表現'/histories/'の後、行末まで英数字
            if (regex.test(url)) {
              service = "histories";
            }
            regex = /\/resHistories\/([0-9]|[a-z]|[A-Z]|-)+$/; // 正規表現'/resHistories/'の後、行末まで英数字
            if (regex.test(url)) {
              service = "resHistories";
            }
            console.log("GET /elapi/v1/<service>/<id>", { service });

            if (service !== "") {
              const pathElements = url.split("/"); // pathを'/'で分割して要素を配列にする
              const thingId = pathElements[pathElements.length - 1]; // 配列の最後の要素が <id>

              // Thing Desvription をもとに g_thingInfo を更新する
              const thingDescription = data;
              const deviceType =
                thingDescription.deviceType !== undefined
                  ? thingDescription.deviceType
                  : "";
              let thingInfo = {
                deviceType: deviceType,
                propertyList: [""],
                propertyListWritable: [""],
                actionList: [""],
              };

              // propertyList,propertyListWritableの作成
              if (thingDescription.properties !== undefined) {
                for (let resourceName of Object.keys(
                  thingDescription.properties
                )) {
                  thingInfo.propertyList.push("/" + resourceName);
                  if (
                    thingDescription.properties[resourceName].writable === true
                  ) {
                    thingInfo.propertyListWritable.push("/" + resourceName);
                  }
                }
              }

              // actionListの作成
              if (thingDescription.actions !== undefined) {
                for (let resourceName of Object.keys(
                  thingDescription.actions
                )) {
                  thingInfo.actionList.push("/" + resourceName);
                }
              }

              thingInfo.propertyList.sort();
              thingInfo.propertyListWritable.sort();
              thingInfo.actionList.sort();
              g_thingInfo[thingId] = thingInfo;
              console.log({ thingId }, { thingInfo }, { g_thingInfo });

              // resourceTypeListを新規に作成する
              let resourceTypeList = [""];
              if (data.properties !== undefined) {
                resourceTypeList.push("/properties");
              }
              if (data.actions !== undefined) {
                resourceTypeList.push("/actions");
              }
              if (data.events !== undefined) {
                resourceTypeList.push("/events");
              }
              this.resourceTypeList = resourceTypeList;
              console.log("resourceTypeListの更新:", { resourceTypeList });

              // 入力フィールドResouce TypeとResource Nameの表示項目の更新
              const urn = updateResourceName("GET", thingId, "/properties");
              this.resourceNameSelected = urn[0];
              this.resourceNameList = urn[1];
              this.resourceTypeSelected = resourceTypeList[1]
                ? resourceTypeList[1]
                : "";

              // 入力フィールドidの下のdeviceTypeの更新
              this.deviceType = data.deviceType;
            }
          }
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    },



    // Copy from responseボタンがクリックされたときの処理
    copyFromResponseButtonIsClicked: function () {
      console.log(
        "serverUrl",
        this.serverUrl,

      );
      this.body = JSON.stringify(this.response);
    },

    // Clear Body ボタンがクリックされたときの処理
    clearBodyButtonIsClicked: function () {
      this.body = "";
    },

    // 入力フィールド Method の値が変更された場合の処理
    // resourceTypeListとresourceNameListをupdate
    methodIsUpdated: function () {
      // serviceとdevice idがblankでなく、device descriptionが存在する場合
      if (this.serviceSelected !== "" && this.idSelected !== "") {
        console.log("methodIsUpdated:idSelected", this.idSelected);
        const thingId = this.idSelected.slice(1); // remove "/" from idSelected
        let resourceNameList = [""];
        if (g_thingInfo[thingId] !== undefined) {
          switch (this.methodSelected) {
            case "GET":
            case "PUT":
              // this.body = "";
              resourceNameList = g_thingInfo[thingId].propertyList;
              this.resourceTypeSelected = "/properties";
              break;
            // case "PUT":
            //   resourceNameList = g_thingInfo[thingId].propertyListWritable;
            //   this.resourceTypeSelected = "/properties";
            //   break;
            case "POST":
              resourceNameList = g_thingInfo[thingId].actionList;
              this.resourceTypeSelected = "/actions";
              break;
            case "DELETE":
              break;
          }
          if (this.resourceTypeSelected !== "") {
            this.resourceNameList = resourceNameList;
          }
        }
      }
    },

    // 入力フィールド service の値が変更された場合の処理
    serviceIsUpdated: function () {
      // this.idInfoList = [{}];
      this.resourceTypeList = [""];
      this.resourceNameList = [""];
      this.idSelected = "";
      this.resourceTypeSelected = "";
      this.resourceNameSelected = "";
      this.deviceType = "";
      this.body = "";
    },

    // 入力フィールド id の値が変更された場合の処理
    // this.deviceTypeをthis.idInfoListを利用してupdateする
    // 選択されたidのdevice descriptionが存在する場合は、resourceTypeとresourceNameを更新する
    idIsUpdated: function () {
      console.log("method: idIsUpdated");
      const thingId = this.idSelected.slice(1); // remove "/"
      this.resourceTypeList = [""];
      this.resourceNameList = [""];
      this.deviceType = "";
      this.resourceTypeSelected = "";
      this.resourceNameSelected = "";
      this.deviceType = updateDeviceType(thingId);
      const deviceInfo = g_thingInfo[thingId];
      if (deviceInfo !== undefined) {
        let resourceTypeList = [""];
        if (deviceInfo.propertyList !== undefined) {
          resourceTypeList.push("/properties");
        }
        if (deviceInfo.actionList !== undefined) {
          resourceTypeList.push("/actions");
        }
        this.resourceTypeList = resourceTypeList;
        this.resourceTypeSelected = resourceTypeList[1]
          ? resourceTypeList[1]
          : "";
        updateResourceName(
          this.methodSelected,
          thingId,
          this.resourceTypeSelected
        );
        this.resourceNameSelected = this.resourceNameList[1]
          ? this.resourceNameList[1]
          : "";
      }
    },

    // 入力フィールド resourceType の値が変更された場合の処理
    //  resourceNameListをupdateする
    resourceTypeIsUpdated: function () {
      const urn = updateResourceName(
        this.methodSelected,
        this.idSelected.slice(1),
        this.resourceTypeSelected
      );
      this.resourceNameSelected = urn[0];
      this.resourceNameList = urn[1];
    },

    // 入力フィールド resourceName の値が変更された場合の処理
    resourceNameIsUpdated: function () {
      console.log("resourceNameIsUpdated");
    },
    tokenTypeIsUpdated: function () {
      console.log("tokenTypeIsUpdated");
    },
  },
  created: function () {
    console.log("HomeSendRequest is created");
    console.log(
      "serverUrl:",
      this.serverUrl,
 
    );
  },
};

function updateDeviceType(deviceId: string): string {
  for (const idInfo of idInfoList) {
    if (idInfo.id == "/" + deviceId) {
      return idInfo.deviceType;
    }
  }
  return "";
}

// return value: resourceNameList
function updateResourceName(
  methodSelected: string,
  idSelected: string,
  resourceTypeSelected: string
): [string, string[]] {
  let resourceNameList: string[] = [];
  let resourceNameSelected = "";
  if (resourceTypeSelected !== "") {
    const thingInfo = g_thingInfo[idSelected];
    if (thingInfo !== undefined) {
      if (resourceTypeSelected == "/properties" && methodSelected == "GET") {
        resourceNameList = thingInfo.propertyList;
      }
      if (resourceTypeSelected == "/properties" && methodSelected == "PUT") {
        resourceNameList = thingInfo.propertyListWritable;
      }
      if (resourceTypeSelected == "/actions" && methodSelected == "POST") {
        resourceNameList = thingInfo.actionList;
      }
      resourceNameSelected = resourceNameList[1] ? resourceNameList[1] : "";
      console.log({ resourceNameSelected }, { resourceNameList });
    }
  }
  console.log(
    "function updateResourceName(",
    { methodSelected },
    { idSelected },
    { resourceTypeSelected },
    ")",
    { resourceNameSelected },
    { resourceNameList }
  );
  return [resourceNameSelected, resourceNameList];
}

// 現在時刻を取得する
function timeStamp(): string {
  const date = new Date();
  let hour = date.getHours().toString();
  let minute = date.getMinutes().toString();
  let second = date.getSeconds().toString();
  hour = hour.length == 1 ? "0" + hour : hour;
  minute = minute.length == 1 ? "0" + minute : minute;
  second = second.length == 1 ? "0" + second : second;
  return hour + ":" + minute + ":" + second;
}
</script>

<style scoped>
.row {
  flex-direction: row;
}

</style>
