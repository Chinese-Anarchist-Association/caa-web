<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {ref, type Ref} from "vue";
import createHav from "@/views/HalfAnonVote/ts/createHav.ts";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const currView:Ref<'start'|'create'|'check'>=ref('start');

const {
  voteListNum:crHav_voteListNum,
  createVoteListItem:crHav_createVoteListItem,
}=createHav();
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
      <div class="col-12">
        <div>
          <div v-for="index in crHav_voteListNum">
            <div class="input-group">
              <label class="input-group-text">{{`${t('crHav.item-index')}${index}`}}</label>
              <input type="text" class="form-control" :id="``"/>
              <button class="btn btn-primary">-</button>
            </div>
          </div>
          <button class="btn btn-primary" @click="crHav_createVoteListItem()">+</button>
        </div>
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
    "checkViewBtn": "查看投票",
    "crHav": {
      "item-index": "投票选项-"
    }
  }
}
</i18n>