<!-- Modal.vue -->
<template>
  <div v-if="isOpen" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <button @click="closeModal" class="close-button">x</button>
      <form @submit.prevent="submitForm">
        <h2>Send Email</h2>
         <div class="input-group">
        
        <br>
        <p>Mail to: {{this.cmail}}</p>
    <!-- <label>Your Email:</label>
    <input type="email" id="fromEmail" placeholder="Your email" v-model="formData.fromEmail" required> -->
         </div>
<div class="input-group">
    <label>Subject:</label>
    <input type="text" id="emailSubject" placeholder="Subject" v-model="formData.emailSubject" required>
         </div>
<div class="input-group">
    <label>Message:</label>
    <textarea style="width:100%" id="emailBody" rows="10" placeholder="Write your message here..." v-model="formData.emailBody" required></textarea>
         </div>
        <!-- <button >Submit</button> -->
        <a type="submit" class="button" style="width:100%; text-align: center;" v-bind:href="'mailto:' + cmail+'?subject='+formData.emailSubject+'&amp;body='+formData.emailBody">email</a>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    cid:{
    type: String,
    required: true
  },
    cmail:{
    type: String,
    required: true
  },
    isOpen: {
      type: Boolean,
      required: true
    }
  },
  data() {
    return {
      formData: {
        fromEmail: '',
        emailSubject:'',
        emailBody:''
      }
    };
  },
  methods: {
    closeModal() {
          console.log('Closing modal...');

      this.$emit('CloseModal');
    },
    submitForm() {
      // Handle form submission logic
          window.location.href = this.mailText;

      console.log('Form submitted:', this.formData);
      this.closeModal();
    }
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
    width:500px;
    height:600px;
  background-color: white;
  padding: 20px;
  margin-left: 15%;
  margin-right: 15%;
  border-radius: 8px;
  position: relative;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
    background-color: #f7f7f7;
  border: 1px solid #301b00;
  color: #301b00;
  font-size: 16px;
  border-radius: 25px;
  transition: background-color 0.3s, color 0.3s, transform 0.3s;
}

@media (max-width: 768px) {
    .button{
        padding:10px;
    }
}
</style>