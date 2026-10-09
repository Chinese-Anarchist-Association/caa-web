<script setup lang="ts">
import {comIsLoading} from "@/utils/router/lazyLoadGuard.ts";
import {chunkIsLoading} from "@/router";
import {autoUseI18n} from "@/utils/i18nUtils.ts";

const {lt:t}=autoUseI18n();
</script>

<template>
  <div v-if="comIsLoading || chunkIsLoading" id="loading" class="d-flex justify-content-center align-items-center"><!--v-if="comIsLoading || chunkIsLoading"-->
    <div>
      <span>{{t('loading')}}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
#loading{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(var(--bs-body-bg-rgb),.5);
}
</style>

<i18n>
{
  "zh-CN": {
    "loading": "正在加载……"
  },
  "en-US": {
    "loading": "Loading..."
  }
}
</i18n>