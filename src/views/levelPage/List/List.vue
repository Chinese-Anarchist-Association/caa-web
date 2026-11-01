<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {checkLevel} from "@/ts/global/aealk.ts";
import {ref, type Ref} from "vue";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const level:Ref<number>=ref(checkLevel());
</script>

<template>
<div class="text-center pt-3">
  <em v-if="level ==0">{{t('nothing')}}</em>

  <router-link :to="{name: 'levelPage_test_1'}" v-if="level>=1">测试页面1，1级权限</router-link>
  <br/>
  <router-link :to="{name: 'levelPage_test_2'}" v-if="level>=2">测试页面2，2级权限</router-link>
  <br/>
  <router-link :to="{name: 'levelPage_test_3'}" v-if="level>=3">测试页面3，3级权限</router-link>
  <br/>
</div>
</template>

<style scoped lang="scss">

</style>

<i18n>
{
  "zh-CN": {
    "title": "限制级页面列表",
    "nothing": "你没有权限访问任何页面"
  },
  "eo-001": {
    "title": "Limigita paĝa listo",
    "nothing": "Vi ne havas alirpermeson."
  }
}
</i18n>