<script setup lang="ts">
import {useRoute} from "vue-router";
import {computed, onMounted, ref, type Ref} from "vue";
import {getFile} from "@/ts/global/aealk.ts";
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const route = useRoute();
const meta = computed(() => ({
  filePath: route.meta.filePath as string,
}));
//console.log(meta,meta.value.filePath)

const htmlContent:Ref<string|null>=ref(null);
const status:Ref<number>=ref(0);

onMounted(async ()=>{
  const ret:string|number=await getFile(meta.value.filePath);
  if (typeof ret === 'string'){
    if (ret!==''){
      htmlContent.value = ret;
      status.value=4;
      //console.log(ret)
    }else status.value=2;
  }else {
    if (ret>0 &&ret<4)
      status.value=ret;
    else
      status.value=5;
  }
});
</script>

<template>
  <span v-if="status==0" class="status-text">
    {{t('status.0')}}
  </span>
  <span v-else-if="status== 1" class="status-text">
    {{t('status.1')}}
  </span>
  <span v-else-if="status== 2" class="status-text">
    {{t('status.2')}}
  </span>
  <span v-else-if="status== 3" class="status-text">
    {{t('status.3')}}
  </span>
  <span v-else-if="status==5" class="status-text">
    {{t('status.5')}}
  </span>
<div v-else-if="status ==4" v-html="htmlContent">
</div>
</template>

<style scoped lang="scss">
.status-text{
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
</style>

<i18n>
{
  "zh-CN": {
    "title": "限制级页面",
    "status": {
      "0": "正在解密……",
      "1": "获取内容失败。",
      "2": "访问权限错误！",
      "3": "没有访问权限。",
      "5": "未知错误。"
    }
  },
  "eo-001": {
    "title": "Limigita paĝo",
    "status": {
      "0": "Malĉifrado estas en progreso……",
      "1": "Malsukcesis akiri la enhavon.",
      "2": "Eraro de alirpermeso!",
      "3": "Vi ne havas alirpermeson.",
      "5": "Nekonata eraro."
    }
  }
}
</i18n>