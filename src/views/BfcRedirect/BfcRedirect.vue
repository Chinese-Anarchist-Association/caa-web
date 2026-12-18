<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {autoLoadLocale} from "@/utils/vue/autoLoadLocale.ts";
import {useTitle} from "@vueuse/core";
const {gt:t}=autoUseI18n();
const lp:string="view_BfcRedirect";
autoLoadLocale(lp,()=>{useTitle(`${t(`${lp}.title`)} - ${t('global.name')}`);});
</script>
<template>
<div class="container text-center">
  <h2>{{t(`${lp}.title`)}}</h2>
  <p class="general-text">{{t(`${lp}.body`)}}</p>
  <a class="btn btn-primary" href="https://blackflagchina.notion.site/BlackFlagChina-3ded0e286c55802abdfeea7dc2a14b32" target="_blank" rel="noopener">{{t(`${lp}.btn`)}} ↗</a>
</div>
</template>
