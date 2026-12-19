<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {autoLoadLocale} from "@/utils/vue/autoLoadLocale.ts";
import {useTitle} from "@vueuse/core";
const {gt:t}=autoUseI18n();
const lp:string="view_JoinUs";
autoLoadLocale(lp,()=>{useTitle(`${t(`${lp}.title`)} - ${t('global.name')}`);});
</script>
<template>
<div id="joinUs" class="container py-5">
  <h1>{{t(`${lp}.title`)}}</h1>
  <p class="general-text">{{t(`${lp}.intro`)}}</p>
  <p class="general-text">{{t(`${lp}.how`)}}</p>
  <div class="contact-list">
    <p><b>{{t(`${lp}.emailLabel`)}}</b>：<a href="mailto:PRCAnAssn@proton.me">PRCAnAssn@proton.me</a></p>
    <p><b>{{t(`${lp}.xmppLabel`)}}</b>：<a href="https://xmpp.link/#prcanassn%40conference.conversations.im%3Fjoin">prcanassn@conference.conversations.im</a></p>
    <p><b>{{t(`${lp}.bfcLabel`)}}</b>：<a href="https://blackflagchina.notion.site/BlackFlagChina-3ded0e286c55802abdfeea7dc2a14b32" target="_blank" rel="noopener">blackflagchina.notion.site</a></p>
  </div>
  <p class="general-text">{{t(`${lp}.note`)}}</p>
</div>
</template>
<style scoped>
#joinUs{max-width:760px}
.contact-list{border-top:3px solid #c00;background:#141414;padding:20px;margin:24px 0;line-height:2}
</style>
