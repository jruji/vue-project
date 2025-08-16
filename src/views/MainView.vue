<template>
  <!-- <div v-if="umail!=''"> -->
  <h1>Devices</h1>
  <div class="input-group">
    <input type="search" v-model="search" placeholder="search for device type or owner's id" />
  </div>
  <ul style="list-style-type: none; padding:3pt; width:100%;" v-if="this.deviceList != []">
    <div v-for="dev of this.deviceList">
      <li class="item row" style="flex-direction: column; align-content:space-between;"
        v-if="search == '' || dev.name.toLowerCase().includes(search.toLowerCase()) || dev.cid.includes(search)">
        <div class="column " style="align-items:center;  height:100%; width:20%;  max-width:150px;">
          <img :src="`${dev.pic}`" width="80%" height="auto">
          <p style="text-align:center; text-transform: capitalize;">{{ dev.name }}</p>
        </div>
        <div class="column" style="width: 60%; ">
          <p><strong>Device id:</strong> {{ dev.id }}</p>
          <p><strong>Manufacturer:</strong> {{ dev.manufacturer.descriptions.en }}</p>
          <p><strong>Protocol:</strong> {{ dev.protocol.type }} version: {{ dev.protocol.version }}</p>
        </div>
        <div class="item center column" style="width: 15%; height:100%; text-align:center; ">
          <p>Owner Id: </p>
          <p style="word-break: break-all;">{{ dev.cid }}</p>
          <button @click="ownerContact(dev.cmail)" class="button"
            style=" border:2pt solid rgb(216, 225, 234)">Contact</button>
        </div>

      </li>

    </div>
  </ul>
  <MailPopup @CloseModal="closeModal" :isOpen.sync="showModal" :cmail="cmail" :cid="cid"></MailPopup>

  <!-- </div>
<div v-else>Log In</div> -->
</template>
<script>
import axios from 'axios'
import { config } from '../../config';
import { ref } from 'vue'
import MailPopup from './MailPopup.vue';




export default {
  name: 'mainPage',
  components: { MailPopup },
  watch: {
    showModal(val) {
      console.log('showModal changed to:', val);
    }
  },
  props: {
    umail: '',
    upw: '',
    uid: []
  },
  data() {
    return {
      deviceList: [],
      search: '',
      showModal: false,
      cmail: ''
    }

  },
  methods: {

    async login() {
      this.$emit('LoggedIn', { mail: this.umail, pw: this.upw, id: this.uidList });
    },
    ownerContact(cmail) {
      this.cmail = cmail;
      this.showModal = true;
    }
    ,
    closeModal() {
      this.showModal = false;
    }
  },
  async created() {
    try {
      const request = config.serverUrl1 + '/elapi/v1/devices';
      const response = await axios.get(request);

      const devList = response.data;
      console.log('Data submitted successfully:', this.devList);

      for (const dev of devList.devices) {
        const deviceType = dev.deviceType;
        let name = "";
        for (const c of deviceType) {
          if (c >= 'A' && c <= 'Z') name += ' ';
          name += c.toString();
        }
        const id = dev.id;
        const manufacturer = dev.manufacturer;
        const protocol = dev.protocol;
        var pic = '';
        if (deviceType.toLowerCase().includes('airconditioner')) pic = 'airConditioner.PNG';
        else if (deviceType.toLowerCase().includes('light')) pic = 'light.PNG';
        else if (deviceType.toLowerCase().includes('meter')) pic = 'meter.PNG';
        else if (deviceType.toLowerCase().includes('battery')) pic = 'battery.PNG';
        else if (deviceType.toLowerCase().includes('waterheater')) pic = 'waterHeater.PNG';
        else if (deviceType.toLowerCase().includes('shade')) pic = 'shade.PNG';
        else if (deviceType.toLowerCase().includes('evCharger')) pic = 'evCharger.PNG';
        else pic = deviceType + '.PNG';
        const cmail = dev.ownerEmail;
        const cid = dev.ownerID;


        this.deviceList.push({
          deviceType, id, manufacturer, protocol, pic, cmail, cid, name
        });
      }


    } catch (error) {
      console.error("show device Error:", error);
      this.errorMessage = error.code + '\n' + error.message;
    }
  }


}
</script>
<style scoped>
.item {

  cursor: pointer;
  padding: 10px;
  margin-bottom: 15px;
  width: 100%;
  height: 150px;
  text-align: left;
  outline: none;
  font-size: 14px;
  transition: 0.4s;
}

strong {
  font-weight: bold;
  padding-left: 30px;
}

p {
  font-size: 12px;
  text-overflow: ellipsis;
  margin: 1.5%;
  text-wrap: wrap;
  word-break: normal;
}

@media (max-width: 768px) {

  p {
    font-size: 12px;
    text-overflow: ellipsis;
    margin: 1.5%;
    text-wrap: wrap;
    word-break: normal;
  }

  button {
    margin: 0;
  }
}
</style>