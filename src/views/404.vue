<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {onMounted, onUnmounted, ref, type Ref} from "vue";
import seedrandom from "seedrandom";
import dayjs from "dayjs";
import sleep from 'sleep';
import {isClient} from "@/ts/env/ssr.ts";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

let isAlive:boolean=true;

const view404:Ref<HTMLDivElement|null> = ref(null);
const bgFunNumSpan:Ref<HTMLSpanElement|null> = ref(null);

const bgFunNum:Ref<string> = ref('');
async function spawnBgFunNum(){
  const ran=seedrandom(dayjs().format('YYYYMMDD'));
  function getRanNum(){
    const min=0;
    const max=9;
    return Math.floor(ran() * (max - min + 1)) + min;
  }

  /*for (let i=0;i<10000;i++){
    bgFunNum.value+=getRanNum().toString();
    await sleep(1);
  }*/
  {
    let lastLine_height:number=-1;
    while (isAlive) {
      if (!(bgFunNumSpan.value!.offsetHeight <= view404.value!.offsetHeight)) {
        if (lastLine_height==-1){
          lastLine_height=bgFunNumSpan.value!.offsetHeight;
        }else if (lastLine_height!=bgFunNumSpan.value!.offsetHeight) {
          await sleep(500);
          continue;
        }
      }else{
        if (lastLine_height!=-1)
          lastLine_height=-1;
      }

      bgFunNum.value += getRanNum().toString();
      await sleep(1);
    }
  }
}

onMounted(()=>{
  if (isClient)
    spawnBgFunNum();
});

onUnmounted(()=>{
  isAlive=false;
});
</script>

<template>
  <div id="view404" ref="view404">
    <div id="bg-funNum" class="position-absolute w-100 h-100">
      <span ref="bgFunNumSpan">{{bgFunNum}}</span>
    </div>

    <div id="bg-404" class="position-absolute w-100 h-100 d-flex justify-content-center align-items-center">
      <span>404</span>
    </div>

    <div id="sub-title" class="position-absolute w-100 h-100 d-flex justify-content-center align-items-center">
      <span>{{t('subtitle')}}</span>
    </div>
  </div>
</template>

<style scoped lang="scss">
#view404{
  height: calc(100vh - var(--view_margin-top));
  width: 100%;
  position: relative;

  #bg-404{
    overflow: hidden;
    span{
      font-size: 80vmin;
      color: rgba(var(--bs-body-color-rgb),.04);
    }
  }

  #sub-title{
    overflow: hidden;
    span{
      font-size: 10vmin;
    }
  }

  #bg-funNum{
    overflow: hidden;
    span{
      color: rgba(var(--bs-body-color-rgb),.05);
      position: relative;
      display: block;
      width: 100%;
      font-size: 1vmax;
      line-height: 1;
      word-break: break-all;
    }
  }
}
</style>

<i18n>
{
  "zh-CN": {
    "title": "未找到页面",
    "subtitle": "未找到当前页面"
  },
  "en-US": {
    "title": "Not Found",
    "txt-0": "Back to Home"
  },
  "eo-001": {
    "title": "Ne trovita",
    "txt-0": "Reen al Hejmpaĝo"
  }
}
</i18n>