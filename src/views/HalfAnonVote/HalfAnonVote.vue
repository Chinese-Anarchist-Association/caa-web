<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {ref, type Ref} from "vue";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const currView:Ref<'start'|'create'|'check'>=ref('start');
</script>

<template>
<div id="haVote">
  <div class="container pt-3">
    <div class="row" v-if="currView==='start'">
      <div class="col-12 mt-2 d-flex justify-content-center">
        <button class="btn btn-primary" @click="currView='create'">{{t('createViewBtn')}}</button>
        <button class="btn btn-primary" @click="currView='check'">{{t('checkViewBtn')}}</button>
      </div>
    </div>
    <div class="row" v-if="currView==='create'">
      <div class="col-12 text-center">
        <h2>{{t('createViewBtn')}}</h2>
      </div>
    </div>
    <div class="row" v-if="currView==='check'">

    </div>
  </div>
</div>
</template>

<style scoped lang="scss">

</style>

<i18n>
{
  "zh-CN": {
    "title": "半匿名投票",
    "createViewBtn": "创建投票",
    "checkViewBtn": "查看投票"
  }
}
</i18n>