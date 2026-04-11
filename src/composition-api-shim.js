// Vue 2.7 has Composition API built-in.
// This shim redirects all @vue/composition-api imports to Vue's native API.
export * from 'vue'
const VueCompositionAPI = { install() {} }
export default VueCompositionAPI
