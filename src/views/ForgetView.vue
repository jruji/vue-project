<template>
    <div>
      <div class="form-side">
        <h1> Forget Password </h1>
        <br>
        
          <div class="input-group">
            <label>Email</label>
            <input type="email" id="umail" v-model="formData.umail" placeholder="email" required />
          </div>
          <div class="input-group">
            <label>Confirmation Code</label>
            <button @click="sendCode">send code</button>
            <input v-model="formData.confirm" placeholder="confirmation code" />
            <button @click="checkCode">check</button>
          </div>
        <form @submit.prevent="login"> 
              <div v-if="checked==true">
            <div class="input-group">
                <label>New Password</label>
                <input type="password" id="upw" v-model="formData.upw" placeholder="password" required />
            </div>
                  <div class="input-group">
                    <input type="password" placeholder="Confirm Password" v-model="formData.confirmPassword" required/>
                </div>
            <button type="submit" class="login-button">Log In</button>
          </div>
        </form>

        <div class="signup">
          <p>Don't have an account? <router-link to="/signup">Sign Up</router-link></p>
        </div>
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
      </div>
    </div>
  </template>

<script>
import axios from 'axios';
export default {
  name: 'forgetPassword',
  data() {
    return {
      formData: {
        umail: '',
        upw: ''
      },
      errorMessage: '',
      uidList:[],
      checked: false,
      sentCode:''

    };
  },
  methods: {
    async login(){
        if(this.checked)
      try {
            // this.request = this.$url+'/mgmt/uid_show?umail='+this.formData.umail+'&upw='+this.formData.upw;
            // const response = await axios.get(this.request);
            // if(response.status=='200'){
            //   this.uidList = response.data;
            //   this.$emit('LoggedIn', {mail: this.formData.umail, pw: this.formData.upw, id:this.uidList});
            //   this.$router.replace('/main');
            //   console.log(this.uidList);
            // }
            // else this.errorMessage = 'Try Again'+response.status;
                          this.$router.replace('/deviceList');

          } catch (error) {
            console.error('Error fetching data:', error);
          }
    },
    onEnter: function() {
       if(this.checked)
        this.login();
    }  ,
    sendCode(){
        this.sentCode = "1234";
    },
    checkCode(){
        if(!this.sentCode) this.errorMessage = "Please click send code"
        if(this.formData.confirm==this.sentCode){
            this.checked = true;
            console.log("checked");
        }else{
            this.errorMessage = "Wrong Code";
                        console.log("wrong");

        }
    }
  },

};
</script>


  