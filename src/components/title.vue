<template>
  <div v-if="yamlData" style="margin-top:20px;">
    <h1>{{ yamlData.info.title }}</h1>
    <small>{{yamlData.info.version}}</small>
    <div class="row">
      <p v-html="convertedDescription"></p>
    </div>
    <br>
    <ul>
      <li v-if="yamlData.info.termsOfService"><a :href="yamlData.info.termsOfService">Term of Service</a></li>
      <li v-if="yamlData.info.contact.email"><a :href="`mailto:${yamlData.info.contact.email}`">Contact</a></li>
      <li v-if="yamlData.info.license.url"><a :href="yamlData.info.license.url">{{yamlData.info.license.name}}</a></li>
      <li v-if="yamlData.externalDocs"><a :href="yamlData.externalDocs.url">{{yamlData.externalDocs.description}}</a></li>
    </ul>
  </div>
  <div v-else>
    <p>Loading YAML data...</p>
  </div>
</template>

<script>
import yaml from 'js-yaml';
import { config } from '../../config';

export default {
  data() {
    return {
      yamlData: null,
    };
  },
  computed: {
    convertedDescription() {
      if (!this.yamlData?.info?.description) return '';
      return this.convertMarkdownLinks(this.yamlData.info.description);
    }
  },
  methods: {
    convertMarkdownLinks(text) {
      return text.replace(/\[([^\]]+)]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank">$1</a>').replaceAll('\n', '<br>');
    }
  },
  mounted() {
    fetch(config.input) // put input.yaml in public folder
      .then(response => response.text())
      .then(yamlText => {
        this.yamlData = yaml.load(yamlText);
      })
      .catch(error => {
        console.error('Error fetching YAML:', error);
      });
  },
};
</script>
