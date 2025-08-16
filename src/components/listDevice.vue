<template>
  <h1>Devices openapi</h1>           
  <div class="col-md-2"><select id="deviceSelect" class="form-control" v-model="selectedDevice"
                  v-on:change="fetchYaml" style="font-size:18px; width:500px">
                  <option v-for="type in deviceList" :key="type">
                    {{ type }}
                  </option>
                </select>
              </div>
<br>
  <div v-if="allPath && Object.keys(allPath).length">
    <h4>Server url: </h4>
    <div v-for="(url) in yamlData.servers"> <p>{{url.url}}</p></div>
    <div v-for="(paths, tag) in allPath" :key="tag" style="padding:10pt">
      <div class="tag">
        <div class="text-truncate" style="display: flex; align-items: center; gap: 10px;">
          <div style="display: inline-flex; align-items: center; gap: 8px; ">
            <strong>{{ tag }}</strong>
            <small v-if="descriptionList[tag]" style="font-size: 10pt;">
              {{ descriptionList[tag] }}
            </small>
          </div>

          <div style="margin-left: auto;">
            <a v-if="externalDocs[tag]" :href="externalDocs[tag].url" target="_blank"
              style="font-size: 12px; white-space: nowrap;">
              {{ externalDocs[tag].description }}
            </a>
          </div>
        </div>

        <ul style="list-style-type: none; padding:3pt; width:100%;">

          <li v-for="(operation, index) in paths" :key="index" class="item"  :style="getMethodColor(operation.method)">
            <details>
              <summary style="width:max-content">
                <code class="item" style="padding: 1pt;">{{ operation.method.toUpperCase() }}</code>
                <strong style="padding-left: 10pt;"> {{ operation.path }}</strong>
                <small style="padding-left: 10pt;"> {{ operation.summary }}</small>
              </summary>
              <br>
              <div v-if="operation.operationId">Operation ID: {{operation.operationId}}</div>
              <div v-if="operation.description">Description: {{operation.description}}</div>
              <div v-if="operation.requestBody" style="margin: 10px; background-color: white; padding: 10px;">
                <strong>Request Body:</strong>
                <div style="padding-left: 30pt;">
                  <p v-if="operation.requestBody.description">{{ operation.requestBody.description }}</p>
                  <strong>Content:</strong>
                  <ul>
                    <li v-for="(media, type) in operation.requestBody.content" :key="type">
                      <p><em>Content-Type:</em> {{ type }}</p>

                      <div v-if="media.schema">
                        <pre>{{ JSON.stringify(media.schema, null, 2) }}</pre>
                      </div>

                      <div v-if="media.example">
                        <strong>Example:</strong>
                        <pre>{{ JSON.stringify(media.example, null, 2) }}</pre>
                      </div>
                    </li>
                  </ul>

                  <p><em>Required:</em> {{ operation.requestBody.required ? 'Yes' : 'No' }}</p>

                </div>
              </div>
              <div v-if="operation.responses" style="margin: 10px; background-color: white; padding:10px; width:100%;">
                <strong>Responses:</strong>
                <ul>
                  <li v-for="(response, name) in operation.responses" :key="name">
                    <strong>{{ name }}</strong>
                    <small style="padding-left: 10pt;" v-if="response.description">{{ response.description }}</small>
                    <div v-for="(media, type) in response.content" :key="type" style="padding-left: 20pt;">
                      <p><em>Content-Type:</em> {{ type }}</p>

                      <div v-if="media.schema" style="border: black solid 0.5px; padding:5px;">
                        <pre><code>{{ JSON.stringify(media.schema, null, 2) }}</code></pre>
                      </div>

                      <div v-if="media.example" >
                        <strong>Example:</strong>
                        <pre style="border: black solid 0.5px; padding:5px;"><code>{{ JSON.stringify(media.example, null, 2) }}</code></pre>
                      </div>
                    </div>
                  </li>
                </ul>

              </div>
              <div v-if="operation.security" style="margin: 10px; background-color: white; padding:10px;">
                <div v-for="(scheme, index) in operation.security" :key="index">
                  <div v-for="(auth, name) in scheme" :key="name">
                    <strong>{{ name }}</strong>
                    <ul>
                      <li v-for="type in auth">{{ type }}</li>

                    </ul>
                  </div>
                </div>
              </div>

            </details>
          </li>
        </ul>
      </div>
    </div>
  </div>
  <div v-else>
    <p>Loading or no paths found...</p>
  </div>
</template>

<script>
import yaml from 'js-yaml';
import { config } from '../../config';

export default {
  data() {
    return {
      yamlData: null,
      allPath: null,
      descriptionList: null,
      externalDocs: null,
      selectedDevice: config.addDeviceList[0],
      deviceList: config.addDeviceList
    };
  },
  methods: {
resolveRef(refPath) {
  if (!refPath.startsWith('#/')) return null;
  const parts = refPath.slice(2).split('/');
  let result = this.yamlData;
  for (const part of parts) {
    result = result?.[part];
    if (!result) break;
  }
  return result || null;
},
resolveSchema(schema) {
  if (schema?.$ref) {
    return this.resolveRef(schema.$ref);
  }
  return schema;
},
    tagDescription(tags) {
      const descriptionList = {};
      tags.forEach(tag => {
        descriptionList[tag.name] = tag.description || '';
      });
      return descriptionList;
    },
    getExternalDocs(tags) {
      const docsList = {};
      tags.forEach(tag => {
        if (tag.externalDocs) {
          docsList[tag.name] = {
            description: tag.externalDocs.description || 'External Documentation',
            url: tag.externalDocs.url
          };
        }
      });
      return docsList;
    },
    getMethodColor(method) {
      const colors = {
        get: '#d4f2ff',     // Blue
        post: '#a0e8c3',    // Green
        put: '#ffecb6',     // Orange
        delete: '#ffb2ab',  // Red
        patch: '#d2f7ee',   // Teal
        options: '#d7dbda', // Grey
      };

      return {
        backgroundColor: colors[method.toLowerCase()] || 'white',
        color: 'black',
        padding: '10px',
        margin: '5px',
        border: 'solid 2px colors[method.toLowerCase()]',
        fontWeight: 'bold',
      };
    },
    getPath(openapi) {
      const groups = {};
      var responses = {};




      for (const path in openapi.paths) {
        const pathItem = openapi.paths[path];

        for (const method in pathItem) {
          const operation = pathItem[method];
          const tags = operation.tags || ['untagged'];
          const operationId = operation.operationId;
          const description = operation.description;
          const requestBody = operation.requestBody || null;
          responses = operation.responses || null;
          const security = operation.security || null;
          var methodColor;
          switch(method){
            case "put": methodColor = "#ecc8ff"
            default: methodColor = "black"
          }
          for (const [statusCode, responseDef] of Object.entries(operation.responses || {})) {
            let resolved = responseDef.$ref? this.resolveRef(responseDef.$ref): responseDef;
            if (resolved?.content) {
              for (const [type, media] of Object.entries(resolved.content)) {
                if (media.schema?.$ref) {
                  resolved.content[type].schema = this.resolveSchema(media.schema);
                }
              }
            }
            responses[statusCode] = resolved;
          }
          tags.forEach((tag) => {
            if (!groups[tag]) {
              groups[tag] = [];
            }
            groups[tag].push({
              path,
              method,
              summary: operation.summary || '',
              operationId,
              description,
              requestBody,
              responses,
              security,
              methodColor
            });
          });
        }
      }

      return groups;
    },
    fetchYaml(){
      fetch("openapi/openapi_"+this.selectedDevice+".yaml") 
      .then(response => response.text())
      .then(yamlText => {
        this.yamlData = yaml.load(yamlText);
        this.allPath = this.getPath(this.yamlData);
        this.descriptionList = this.tagDescription(this.yamlData.tags || []);
        this.externalDocs = this.getExternalDocs(this.yamlData.tags || []);
      })
      .catch(error => {
        console.error('Error loading YAML:', error);
      });
    }
  },
  mounted() {
    this.fetchYaml();
  },
};


</script>
<style scoped>
details {
  width:500px; 


  @media (prefers-reduced-motion: no-preference) {
    interpolate-size: allow-keywords;
  }

  &::details-content {
    opacity: 0;
    block-size: 0;
    overflow-y: clip;
    transition: content-visibility 1s allow-discrete, opacity 1s, block-size 1s;
  }

  &[open]::details-content {
    opacity: 1;
    block-size: auto;
  }
}

.tag {
  background-color: #f3fbff;
  color: rgb(0, 0, 0);
  cursor: pointer;
  padding: 15px;
  width: 100%;
  text-align: left;
  outline: none;
  font-size: 20px;
  border-radius: 10pt;
  border: solid #c8ecff 0.5pt;
  align-items:center;
   box-shadow: 4px 4px 12px #9092946e,
               -4px -4px 12px #ffffff6a;
}


.item {
  background-color: #ffffff83;
  color: rgb(0, 0, 0);
  cursor: pointer;
  padding: 10px;
  width: 100%;
  text-align: left;
  outline: none;
  font-size: 14px;
  border-radius: 5pt;
    transition: 0.4s;
 box-shadow:none;
}

.active{
  background-color:rgb(164, 200, 228);
      transition: 0.4s;
}

.content {
  padding: 0 18px;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.2s ease-out;
  background-color: #f1f1f1;
}
summary{
  width:500px;
}
@media(max-width:768px){
  summary{
  width:300px;
}
details{
  width:300px;
}
}
</style>