<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {autoLoadLocale} from "@/utils/vue/autoLoadLocale.ts";
import {ref, type Ref} from "vue";
import {siteNum as siteNumber} from "@/ts/env/siteNum.ts";

const { gt:t } = autoUseI18n();
const lp:string="comp_footer";
autoLoadLocale(lp);

const siteNum:Ref<number>=ref(-1);
siteNum.value=siteNumber;
</script>

<template>
<footer id="footer">
  <div class="hat"></div>
  <div class="base">
    <div class="text-center">
      <strong class="big-font-0">CAA</strong>
      <br/>
      <span>{{t('global.name')}}</span>
    </div>
    <div class="mt-auto">
      <span>Copyright (C) 2026 CAA, All rights reserved.</span>
    </div>
    <div>
      <span>{{t(`${lp}.site.title`)}}</span>
      <span v-if="siteNum!=-1">{{`${siteNum==0?t(`${lp}.site.source`):`${t(`${lp}.site.mirror`)}${t(`${lp}.site.num`)}${siteNum}`}`}}</span>
    </div>
  </div>
</footer>
</template>

<style scoped lang="scss" src="./scss/footer.scss"/>