<script setup lang="ts">
import {
  checkLevel,
  checkAndInputKey,
  give0Level,
  getLevelColor,
} from '@/ts/global/aealk';
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {ref, type Ref} from "vue";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const level:Ref<number> =ref(checkLevel());

const ua_isSu:Ref<boolean>=ref(false);
const ua_isShow:Ref<boolean>=ref(false);
const ua_content:Ref<string>=ref('');
function useAlert(show:boolean, su:boolean,ctKey:string){
  ua_isShow.value=show;
  ua_isSu.value=su;
  ua_content.value=t(`ki_alert.${ctKey}`);
}

const keyInput:Ref<string>=ref('');
function keyInputEnter(){
  const ret = checkAndInputKey(keyInput.value);
  if (ret){
    useAlert(true, true, '0');
  }else{
    useAlert(true,false,'1');
    give0Level();
  }
  level.value=checkLevel();
}
</script>

<template>
  <div class="pt-3">
<div class="d-flex justify-content-center">
  <div>
    <div>
      <span>{{t('title')}}</span>
      <br/>
      <span class="level-num" :style="{'color':getLevelColor(level)}">{{level}}</span>
      <span>{{t('lv_')}}</span>
    </div>
    <div class="text-center">
      <strong :style="{'color':getLevelColor(level)}">{{t(`lv.${level}`)}}</strong>
    </div>
  </div>
</div>
    <div class="container">
      <div class="row">
        <div class="col-12">
          <div class="mt-4">
            <div class="input-group">
              <label class="input-group-text">{{t('keyInput')}}</label>
              <input class="form-control" type="password" v-model="keyInput"/>
              <button class="btn btn-primary" @click="keyInputEnter">{{t('keyInputEnter')}}</button>
            </div>
            <div class="alert" :class="{'alert-success':ua_isSu,'alert-danger':!ua_isSu}" role="alert" v-show="ua_isShow">
              {{ua_content}}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.level-num{
  font-size: 50vh;
  line-height: 1;
  margin-left: 2rem;
  margin-right: 2rem;
}
</style>

<i18n>
{
  "zh-CN": {
    "title": "访问权限",
    "level": "访问等级",
    "lv_": "级",
    "lv": {
      "0": "大众级",
      "1": "限制级",
      "2": "私密级",
      "3": "机密级"
    },
    "keyInput": "许可密钥",
    "keyInputEnter": "获取许可",
    "ki_alert": {
      "0": "访问等级已更变",
      "1": "密钥错误"
    }
  },
  "eo-001": {
    "title": "Alirpermeso",
    "level": "Alirnivelo",
    "lv_": "nivelo",
    "lv": {
      "0": "Publika nivelo",
      "1": "Limigita nivelo",
      "2": "Privata nivelo",
      "3": "Konfida nivelo"
    },
    "keyInput": "Permesa ŝlosilo",
    "keyInputEnter": "Akiri permeson",
    "ki_alert": {
      "0": "La alirnivelo estis ŝanĝita",
      "1": "Malĝusta ŝlosilo"
    }
  }
}
</i18n>