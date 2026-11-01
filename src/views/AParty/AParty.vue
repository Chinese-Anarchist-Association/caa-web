<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {nextTick, onMounted, onUnmounted, ref, type Ref} from "vue";
import {allRes, loadRes, unloadRes} from "@/views/AParty/ts/resLoad.ts";
import {isDev} from "@/ts/env/packMode.ts";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const currView:Ref<'loading'|'wait'|'start'>=ref('loading');

async function pageLoading(){
  await loadRes();

  currView.value='wait';
}

onMounted(()=>{
  pageLoading();
});

onUnmounted(()=>{
  unloadRes();
});

const scene_func_audio:Ref<HTMLAudioElement|null> = ref(null);

async function start(){
  function back(){
    currView.value='wait';
  }
  currView.value = 'start';
  await nextTick();

  if (!(scene_func_audio.value)) {
    back();return;
  }

  //console.log(allRes[0]?.url)
  if (!(allRes[0]?.url)) {
    back();return;
  }
  scene_func_audio.value.src=allRes[0].url;
  await scene_func_audio.value.play();

  //console.log(scene_func_audio.value.volume)
}
</script>

<template>
<div id="aParty">
  <div v-if="currView=='loading'" id="loadingView" class="d-flex justify-content-center align-items-center">
    <div class="text-center">
      <div>
        <svg-a-anarchy class="loading-obj"/>
      </div>
      <div class="mt-2">
        <span>{{t('loadingView.loading')}}</span>
      </div>
    </div>
  </div>
  <div v-else-if="currView=='wait'" id="waitView" class="d-flex justify-content-center align-items-center">
    <div class="text-center">
      <div>
        <strong>{{t('waitView.clickMe_t')}}</strong>
      </div>
      <div>
        <strong>{{t('waitView.clickMe_l')}}</strong>
        <svg-a-anarchy class="wait-click" @click="start()"/>
        <strong>{{t('waitView.clickMe_r')}}</strong>
      </div>
      <div>
        <strong>{{t('waitView.clickMe_b')}}</strong>
      </div>
    </div>
  </div>
  <div v-else-if="currView=='start'" id="scene">
    <div id="func">
      <audio ref="scene_func_audio"
             loop
             :volume="isDev?.25:1"
      />
    </div>


    <div id="table"/>
    <div id="tableStep"/>
    <div id="speaker" class="a">
      <div class="circle c-s"></div>
      <div class="circle c-b"></div>
    </div>
    <div id="speaker" class="b">
      <div class="circle c-s"></div>
      <div class="circle c-b"></div>
    </div>
    <svg-a-anarchy id="a_dj" class="anarchist a-normal shake s-a"/>
    <svg-a-anarchy style="top: 500px;left: 600px;" class="anarchist a-syn shake s-c"/>
    <svg-a-anarchy style="top: 650px;left: 850px;" class="anarchist a-fem shake s-b"/>
    <svg-a-anarchy style="top: 550px;left: 1000px;" class="anarchist a-gre shake s-a"/>
    <svg-a-anarchy style="top: 600px;left: 700px;" class="anarchist a-pac shake s-d"/>
    <svg-a-anarchy style="top: 500px;left: 860px;" class="anarchist a-mut shake s-c"/>
    <svg-a-anarchy style="top: 620px;left: 525px;" class="anarchist a-que shake s-b"/>

    <div id="discoLight">
      <div id="discoLight_bulb">
        <svg-a-anarchy class="anarchist"/>
        <div class="bulb-light a"></div>
        <div class="bulb-light b"></div>
        <div class="bulb-light c"></div>
        <div class="bulb-light d"></div>
        <div class="bulb-light e"></div>
        <div class="bulb-light f"></div>
        <div class="bulb-light g"></div>
        <div class="bulb-light h"></div>
      </div>
    </div>
  </div>
</div>
</template>

<style scoped lang="scss" src="./scss/style.scss"/>
<style scoped lang="scss" src="./scss/objects.scss"/>

<i18n>
{
  "zh-CN": {
    "title": "安那其派对",
    "loadingView": {
      "loading": "加载资源中……"
    },
    "waitView": {
      "clickMe_t": "↓点我↓",
      "clickMe_l": "点我→",
      "clickMe_r": "←点我",
      "clickMe_b": "↑点我↑"
    }
  },
  "eo-001": {
    "title": "Anarkiisma Festivalo",
    "loadingView": {
      "loading": "Ŝarĝado..."
    },
    "waitView": {
      "clickMe_t": "↓Klaku min↓",
      "clickMe_l": "Klaku min→",
      "clickMe_r": "←Klaku min",
      "clickMe_b": "↑Klaku min↑"
    }
  }
}
</i18n>