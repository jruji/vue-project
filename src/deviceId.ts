import axios from "axios";
import { config } from "../config";
import HomeSendRequest from "./components/HomeSendRequest.vue";
async function getId(accessToken: string):Promise<String[]>{
const response = await axios.get(config.serverUrl1+'/elapi/v1/devices', {
  headers: {
    'Authorization': 'Bearer '+accessToken,
    'Content-Type': 'application/json'  }
});
const idMap = new Array<String>();
if(response.status==200){
    for (const dev of response.data.devices){
        idMap.push(dev.id,dev.deviceType);
    }
}
idMap.push("");
return idMap;
}
