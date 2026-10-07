<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {ref, type Ref} from "vue";
import createHacv from "@/views/HalfAnonCombineVote/ts/createHacv.ts";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const currView:Ref<'start'|'create'|'check'>=ref('start');

const {
  voteList:crHacv_voteList,
  createVoteListItem:crHacv_createVoteListItem,
  removeVoteListItem:crHacv_removeVoteListItem,
  prKey_copyBtn_click:crHacv_prKey_copyBtn_click,
  voteListData_copyBtn_click:crHacv_voteListData_copyBtn_click,
  run:crHacv_run,
  prKeyEnc:crHacv_prKeyEnc,
  voteListDataEnc:crHacv_voteListDataEnc,
  runBtn_isDis:crHacv_runBtn_isDis,
  toCheckViewBtn_click:crHacv_toCheckViewBtn_click,
  toCheckViewBtn_isDis:crHacv_toCheckViewBtn_isDis,
}=createHacv(
    [
        t('crHacv.lang.0'),
    ]
);
</script>

<template>
<div id="hacVote">
  <div v-if="currView==='start'" class="d-flex justify-content-center align-items-center h-100">
    <button class="btn btn-primary" @click="currView='create'">{{t('createViewBtn')}}</button>
    <button class="btn btn-primary" @click="currView='check'">{{t('checkViewBtn')}}</button>
  </div>
  <div class="container pt-3" v-else>
    <div class="row" v-if="currView==='create'">
      <div class="col-12 text-center">
        <h2>{{t('createViewBtn')}}</h2>
      </div>
      <div class="col-12 mt-2">
        <div>
          <div v-for="(_vc, index) in crHacv_voteList">
            <div class="input-group">
              <label class="input-group-text">{{`${t('crHacv.item-index')}${index+1}`}}</label>
              <input type="text" class="form-control" v-model="crHacv_voteList[index]"/><!--:id="`vli-${index}`"-->
              <button class="btn btn-primary" @click="crHacv_removeVoteListItem(index)">{{ t('crHacv.item-remove') }}</button>
            </div>
          </div>
          <button class="btn btn-primary w-100" @click="crHacv_createVoteListItem()">{{t('crHacv.add')}}</button>
        </div>
      </div>
      <div class="col-12 mt-2 text-center">
        <button class="btn btn-primary" @click="crHacv_run" :disabled="crHacv_runBtn_isDis">{{t('crHacv.run')}}</button>
      </div>
      <div class="col-12 col-md-6 mt-2">
        <div class="input-group">
          <label class="input-group-text">{{t('crHacv.prKey-title')}}</label>
          <textarea type="text" class="form-control" disabled>{{crHacv_prKeyEnc}}</textarea>
          <button class="btn btn-primary btn-outline-secondary" @click="crHacv_prKey_copyBtn_click">
            <svg-bsi-copy class="bi" width="16" height="16"></svg-bsi-copy>
          </button>
        </div>
      </div>
      <div class="col-12 col-md-6 mt-2">
        <div class="input-group">
          <label class="input-group-text">{{t('crHacv.voteListData-title')}}</label>
          <textarea type="text" class="form-control" disabled>{{crHacv_voteListDataEnc}}</textarea>
          <button class="btn btn-primary btn-outline-secondary" @click="crHacv_voteListData_copyBtn_click">
            <svg-bsi-copy class="bi" width="16" height="16"></svg-bsi-copy>
          </button>
        </div>
      </div>
      <div class="col-12 mt-2 text-center">
        <button class="btn btn-primary" @click="()=>{
          crHacv_toCheckViewBtn_click();
          currView='check';
        }" :disabled="crHacv_toCheckViewBtn_isDis">{{t('crHacv.toCheckViewBtn')}}</button>
      </div>
    </div>
    <div class="row" v-else-if="currView==='check'">
      <div class="col-12 text-center">
        <h2>{{t('checkViewBtn')}}</h2>
      </div>
    </div>
  </div>
</div>
</template>

<style scoped lang="scss">
#hacVote{
  height: calc(100vh - var(--view_margin-top));
}
</style>

<i18n>
{
  "zh-CN": {
    "title": "半匿名联合投票",
    "createViewBtn": "创建投票",
    "checkViewBtn": "查看投票",
    "crHacv": {
      "item-index": "投票选项-",
      "add": "新增投票选项",
      "item-remove": "移除",
      "lang": {
        "0": "新建投票-"
      },
      "run": "创建投票列表数据",
      "prKey-title": "密钥",
      "voteListData-title": "投票列表数据",
      "toCheckViewBtn": "查看投票"
    }
  }
}
</i18n>