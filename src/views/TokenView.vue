<template>
    <div v-if="umail != ''">

        <div class="item" style="background-color: #f0f8ff; border-color: #c4dbee">
            <h5>Cid List</h5>
            <ul style="list-style: none;">
                <li v-if="devList != []" v-for="dev in devList"  style="margin-right: 10px;">
                    <details class="item" style="background-color: #f9fcff;">
                        <summary>
                            <strong>cid:</strong> {{ dev.id }} <strong>description:</strong> {{ dev.desc }} 
                        </summary>
                        <ul>
                            <div v-if="dev.devs != []" v-for="device of dev.devs" class="item" style="box-shadow: none; border:#c4dbee 1px solid; padding-left:20px">
                                <li><strong>{{ device.d }}</strong> 
                                    <p style="margin: 0;">Device Type: {{device.dType}} </p>
                                    <p>Installation Location: {{device.loc}}</p>
                                </li>
                            </div>
                        </ul>
                        <br>
                        <button @click="addDevice(id)" class="button">Add Device</button>
                    </details>



                </li>
                <li v-else>No cid</li>

                <br>
                <form @submit.prevent="createCid">
                    <div class="input-group">
                        <input v-model="cidDesc" ref="formdesc" placeholder="desciption" required style="width: 50%;" />
                        <button type="submit" class="button">Create Cid</button>
                    </div>
                </form>

            </ul>

        </div>

        <div class="item">
            <h5>Access Token List </h5>
            <ul style="list-style-type: none;">
                <li v-if="atkList.length > 0" v-for="atk in atkList" :key="atk" class="item" style="background-color: #eff4ff;">
                    <details>
                    <summary><strong>{{ atk.token }}</strong></summary>
                    <ul style="list-style: circle ; ">
                        <li v-for="(pms,dev) in atk.accept_list" :key="dev" style="padding-left: 10px;">
                        {{dev}}
                        <p v-for="(getset,prop) in pms" style="padding-left: 10px;"> {{prop}}: <small v-if="getset.get" style="border-radius: 2px; background-color: #b6decc">get</small> <small v-if="getset.set" style="border-radius: 2px; background-color: #ecd3ba">set</small></p>
                        </li>
                    </ul>
                    </details>
                </li>
                <li v-else>No atk</li>
                <br></br>
                <button @click="createToken" class="button">Create Token</button>
            </ul>

        </div>


        <!-- <button>Create New ID</button> -->
    </div>
    <div v-else>Log In</div>
</template>
<script>
import axios from 'axios'
import { RouterLink } from 'vue-router';
export default {
    name: 'tokenPage',
    props: {
        umail: '',
        upw: '',
        uid: []
    },
    data() {
        return {
            atk: [],
            atkList: [],
            cid: [],
            cidDesc: '',
            devList: [],
            owner_token: ''
        }

    },
    methods: {
        async login() {
            this.$emit('LoggedIn', { mail: this.formData.umail, pw: this.formData.upw, id: this.uidList });
        },
        async createCid() {
            try {

                this.request = this.$url + '/mgmt/cid_create?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw + '&desc=' + this.cidDesc;
                const response = await axios.post(this.request);
                console.log(response.statusText);
                this.request = this.$url + '/mgmt/cid_show?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
                const response2 = await axios.get(this.request);

                this.cid = response2.data;
                console.log('Data submitted successfully:', this.cid);
                this.$refs.formdesc.reset();


            } catch (error) {
                console.error("atk create Error:", error);
                this.errorMessage = error.code + '\n' + error.message;
            }
        },
        async createToken() {
            this.$router.replace("/newToken");
        },
        async addDevice(cid){
            this.$router.replace({ path: "/addDevice", query: { cid } });
        }

    },
    async mounted() {
        try {
            this.request = this.$url + '/mgmt/atk_show?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
            const response = await axios.get(this.request);

            this.atk = response.data;
            console.log('Data submitted successfully: atk:', this.atk);

            //atk info
            for(const token of this.atk){
                this.request = this.$url + '/mgmt/intro_atk?atk=' + token;
                const response1 = await axios.get(this.request);
                if(response1.data.owner_atk_type==true){
                    this.owner_token=token; continue;}
                const accept_list = response1.data.accept_list;

                this.atkList.push({token, accept_list});
            
            }

            //cid, device
            this.request = this.$url + '/mgmt/dev_show_byUid?uid=' + Object.keys(this.uid)[0] + '&upw=' + this.upw;
            const response2 = await axios.get(this.request, {
      headers: {
        'Authorization': `Bearer ${this.owner_token}`
      }
    });

            this.cid = response2.data;
            for(const id in this.cid){
                // console.log(this.cid[id]);
                const desc = this.cid[id].desc;
                const dev = this.cid[id].devs;
                const devs = []
                for(const d of dev){
                    this.request = this.$url + '/elapi/v1/devices/' + d+ '@' + id;
                    const response3 = await axios.get(this.request);
                    const dType = response3.data.deviceType;
                    const loc = response3.data.installationLocation.descriptions.en;
                    devs.push({d, dType, loc});
                }
                console.log(id, desc, devs);
                this.devList.push({id,desc,devs});
            }
            
            console.log('Data submitted successfully: cid:', this.cid);



        } catch (error) {
            console.error("atk create Error:", error);
            this.errorMessage = error.code + '\n' + error.message;
        }
    }


}
</script>

<style scoped>
.item {
    margin-top: 20px;
    border-color: rgb(213, 226, 255);
    background-color: rgb(234, 240, 252);
}
</style>