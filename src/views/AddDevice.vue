<template>
    <div>
        <div class="form-side">
            <h2> Add New Device </h2>
            <br>
            <div v-if="this.cid != ''" style="width:40%">
                <form @submit.prevent="submitDevice">

                    <div class="input-group column" style="margin-bottom:40px">
                        <label><strong>Device Name</strong></label>
                        <input v-model="formData.deviceName" style="margin-left:10px; border-radius:5px; padding:2px" />
                    </div>

                    <div class="input-group column" style="margin-bottom:40px">
                        <label><strong>Device ID</strong></label>
                        <input v-model="formData.deviceId" style="margin-left:10px; border-radius:5px; padding:2px" />
                    </div>

                    <div class="input-group column" style="margin-bottom:40px">
                        <label><strong>Device Type</strong></label>
                        <select v-model="formData.deviceType" style="margin-left:10px; border-radius:5px; padding:2px" >
                            <option disabled value="">Please select one</option>
                            <option v-for="type of this.devTypeList">{{type}}</option>
                        </select>
                    </div>

                    <!-- <div class=" column" style="margin-bottom:40px">
                        <strong>Properties</strong>
                        <div style="display:flex; gap:20px; justify-content:pace-evenly;">
                            <text>Operation Status</text>
                            <div class="item"
                                style="display:flex; gap:30px; align-items:center; justify-content:pace-evenly;">
                                <label for="get">get</label>
                                <input type="checkbox" id="get" value="get" v-model="formData.operationStatus" />

                                <label for="set">set</label>
                                <input type="checkbox" id="set" value="set" v-model="formData.operationStatus" />
                            </div>
                        </div>
                    </div> -->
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
import Swal from 'sweetalert2';
import { config } from '../../config';



export default {
    name: 'addDevice',
    props: {
        umail: '',
        upw: '',
        uid: []
    },
    data() {
        return {
            cid: '',
            formData: {
                deviceName:'',
                deviceId: '',
                operationStatus: [],
                deviceType:''
            },
            errorMessage: '',
            uidList: [],
            devTypeList: []

        };
    },
    methods: {
        async submitDevice() {
            Swal.fire({
                title: 'Add Device',
                text: this.formData.deviceId + " " + this.formData.operationStatus,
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
        this.cid = this.$route.query.cid;
        console.log("cid:", this.cid);
        this.devTypeList = config.addDeviceList;
    }


};
</script>