import { getCurrentInstance } from 'vue'

// https://stackoverflow.com/questions/63471824/vue-js-3-event-bus
export default function useEmitter() {
  const internalInstance = getCurrentInstance();
  const emitter = internalInstance.appContext.config.globalProperties.emitter;

  return emitter;
}
