<template>
  <div>
    <div class="form-side">
      <br>
      <h2> Log In </h2>
      <br>
      <form @submit.prevent="login">
        <div class="input-group">
          <label>Email</label>
          <input type="email" id="umail" v-model="formData.umail" placeholder="email" required />
        </div>
        <div class="input-group">
          <label>Password</label>
          <input type="password" id="upw" v-model="formData.upw" placeholder="password" required />
        </div>
        <button type="submit" class="login-button">Log In</button>
      </form>
      <div class="signup">
        <p><router-link to="/forgetPassword">Forget Password?</router-link></p>
      </div>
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
  name: 'login',
  props: {
    umail: '',
    upw: '',
    uid: []
  },
  emits: ['LoggedIn'],
  data() {
    return {
      formData: {
        umail: '',
        upw: ''
      },
      errorMessage: '',
      uidList: [],

    };
  },
  methods: {
    async login() {
      try {
        this.request = this.$url + '/mgmt/uid_show?umail=' + this.formData.umail + '&upw=' + this.formData.upw;
        const response = await axios.get(this.request);
        // const response = await axios.get(this.$url+'/mgmt/uid_show', {
        // umail: this.formData.umail,
        // upw: this.formData.upw
        // });
        if (response.status == '200') {
          this.uidList = response.data;
          this.$emit('LoggedIn', { mail: this.formData.umail, pw: this.formData.upw, id: this.uidList });
          this.$router.replace('/tokenPage');
          console.log(this.uidList);
        }
        else this.errorMessage = 'Try Again' + response.status;
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    },
    onEnter: function () {
      this.login();
    }
  },

};
</script>