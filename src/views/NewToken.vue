<template>
    <div>
      <div class="form-side" >
        <h2> Create New Token </h2>
        <br><div v-if="cid!=[]" style="width:40%">
        <form @submit.prevent="createToken" >
          <!-- <div class="input-group">
            <label>Device ID</label>
            <input  v-model="formData.deviceId" placeholder="device id" required />
          </div> -->
          <div class="input-group column" style="margin-bottom:40px">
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
  props:{
    umail:'',
    upw:'',
    uid:[]
  },
  data() {
    return {
      formData: {
        deviceId: '',
        operationStatus: []
      },
      errorMessage: '',
      uidList:[],
      devList:[]

    };
  },
  methods: {
   async createToken() {
    Swal.fire({
        title: 'New Token',
        text: this.formData.deviceId+" "+this.formData.operationStatus,
        showCancelButton: true,
        confirmButtonText: 'Submit Token',
        confirmButtonColor: "#73a0e9"
    }).then((result) => {
        if (result.isConfirmed) {
            // Do the action
        }
    })
    return;
            try {

                this.request = this.$url + '/mgmt/atk_create?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
                const response = await axios.post(this.request);
                console.log(response.statusText);
                this.request = this.$url + '/mgmt/atk_show?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
                const response2 = await axios.get(this.request);

                this.atk = response2.data;
                console.log('Data submitted successfully:', this.atk);


            } catch (error) {
                console.error("atk create Error:", error);
                this.errorMessage = error.code + '\n' + error.message;
            }
        },

  },
  async mounted() {
        try {

            this.request = this.$url + '/mgmt/dev_show_byUid?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
            const response = await axios.get(this.request);

            const cid = response.data;
            console.log(cid);
            for(let id in cid){
                console.log(cid[id]);
                 for(let dev in cid[id].devs){
                this.devList.push(cid[id].devs[dev]);
                console.log('add', dev);
                 }
            }
            console.log('Data submitted successfully: cid:', cid);
            console.log('devlist', this.devList);



        } catch (error) {
            console.error(" Error:", error);
            this.errorMessage = error.code + '\n' + error.message;
        }
    }


};
</script>

  

  