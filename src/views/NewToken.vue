<template>
  <div>
    <div class="form-side">
      <h2> Create New Token </h2>
      <br>
      <div v-if="this.cid != []" style="width:40%">
        <form @submit.prevent="createToken">

          <!-- <div class="input-group column" style="margin-bottom:40px">
            <label><strong>Device</strong></label>
          <select v-model="formData.deviceId" style="margin-left:10px; border-radius:5px; padding:2px">
            <option disabled value="">Please select one</option>
            <option v-for="dev of devList">{{dev}}</option>
            </select>
        </div>
         <div class=" column" style="margin-bottom:40px">
        <strong>Properties</strong>
        <div style="display:flex; gap:20px; justify-content:pace-evenly;">
          <text>Operation Status</text>
           <div class="item" style="display:flex; gap:30px; align-items:center; justify-content:pace-evenly;">
            <label for="get">get</label>
            <input type="checkbox" id="get" value="get" v-model="formData.operationStatus" />
            
<label for="set">set</label>
            <input type="checkbox" id="set" value="set" v-model="formData.operationStatus" /></div>
           </div>
         </div> -->
          <div v-for="device in devices" :key="device.devId" class="item">
            <strong> ID: {{ device.devId }}</strong>
            <div v-for="prop in device.properties" :key="prop">
              <label>
                {{ prop }}
                <div style="display:flex; gap:30px; align-items:flex-end; justify-content:space-evenly;">
                  <input type="checkbox" v-model="this.selected[device.devId][prop].get" /> Get
                  <input type="checkbox" v-model="this.selected[device.devId][prop].set" /> Set
                </div>
              </label>
            </div>
          </div>
          <button type="submit" class="login-button">Submit</button>
        </form>
      </div>

      <div v-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import Swal from 'sweetalert2'



export default {
  name: 'newToken',
  props: {
    umail: '',
    upw: '',
    uid: []
  },
  data() {
    return {
      cid: [],
      formData: {
        deviceId: '',
        operationStatus: []
      },
      errorMessage: '',
      uidList: [],
      devList: [],
      devices: [],
      selected: {}

    };
  },
  computed: {
    requestBody() {
      const body = {};
      for (const deviceId in this.selected) {
        body[deviceId] = {};
        for (const prop in this.selected[deviceId]) {
          body[deviceId][prop] = {
            get: this.selected[deviceId][prop].get,
            set: this.selected[deviceId][prop].set
          };
        }
      }
      // use uid prop
      body["owner_uid"] = Object.keys(this.uid)[0];
      return body;
    }
  },
  methods: {
    async createToken() {
      Swal.fire({
        title: 'New Token',
        text: JSON.stringify(this.requestBody, null, 2),
        showCancelButton: true,
        confirmButtonText: 'Submit Token',
        confirmButtonColor: "#73a0e9"
      }).then(async (result) => {
        if (result.isConfirmed) {
          this.request = this.$url + '/mgmt/atk_create?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;

          const response = await axios.post(this.request, this.requestBody);
          console.log("Token created:", response.data);
          this.$router.replace("/tokenPage");

        }
      })

    },

  },
  async mounted() {
    try {

      this.request = this.$url + '/mgmt/dev_show_byUid?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
      const response = await axios.get(this.request);

      this.cid = response.data;
      console.log(this.cid);
      this.request = this.$url + '/mgmt/owner_atk_show?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
      const response2 = await axios.get(this.request);
      const token = response2.data;

      for (let id in this.cid) {
        console.log("cid[id]" + this.cid[id].cid);
        for (let dev in this.cid[id].devs) {
          const devId = this.cid[id].devs[dev] + "@" + this.cid[id].cid;
          this.request = this.$url + '/elapi/v1/devices/' + devId + '/properties';
          const response = await axios.get(this.request, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });

          const props = response.data;
          const properties = [];
          for (const p in props) properties.push(p);

          this.devices.push({ devId, properties });
        }
      }
      console.log('Data submitted successfully: cid:', this.cid);
      console.log('devlist', this.devList);


      // Initialize selected structure
      this.devices.forEach((device) => {
        this.selected[device.devId] = {};
        device.properties.forEach((prop) => {
          this.selected[device.devId][prop] = { get: false, set: false };
        });
      });




    } catch (error) {
      console.error(" Error: ", error);
      this.errorMessage = error.code + '\n' + error.message;
    }
  }


};
</script>