<script setup lang="ts">
import {autoUseI18n} from "@/utils/i18nUtils.ts";
import {useTitle} from "@vueuse/core";
import {ref, type Ref} from "vue";
import createHacv from "@/views/HalfAnonCombineVote/ts/createHacv.ts";
import doHacv from "@/views/HalfAnonCombineVote/ts/doHacv.ts";
import checkHacv from "@/views/HalfAnonCombineVote/ts/checkHacv.ts";

const {lt:t,gt}=autoUseI18n();

useTitle(`${t('title')} - ${gt('global.name')}`);

const currView:Ref<'start'|'create'|'check'|'do'>=ref('start');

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
  voteTitle:crHacv_voteTitle,
  voteTitleBox_change:crHacv_voteTitleBox_change,
}=createHacv(
    [
        t('crHacv.lang.0'),
    ]
);

const {
  voteListDataEnc:doHacv_voteListDataEnc,
  readData:doHacv_readData,
  alert_show:doHacv_alert_show,
  alert_langKey:doHacv_alert_langKey,
  doVote_show:doHacv_doVote_show,
  voteListData:doHacv_voteListData,
  selVoteItemIndexStr:doHacv_selVoteItemIndexStr,
  voteListDataInputGroup_isDis:doHacv_voteListDataInputGroup_isDis,
  doVoteBtn_isDis:doHacv_doVoteBtn_isDis,
  doVoteBtn_click:doHacv_doVoteBtn_click,
  selVoteItem_change:doHacv_selVoteItem_change,
  doVoteDataEnc:doHacv_doVoteDataEnc,
  doVoteDataEnc_copyBtn_click:doHacv_doVoteDataEnc_copyBtn_click,
}=doHacv();

const {
  voteListDataEnc:chHacv_voteListDataEnc,
  prKeyEnc:chHacv_prKeyEnc,
  checkData:chHacv_checkData,
  alert_show:chHacv_alert_show,
  alert_langKey:chHacv_alert_langKey,
  checkVote_show:chHacv_checkVote_show,
  voteListData:chHacv_voteListData,
  //prKey:chHacv_prKey,
  dataInputGroup_isDis:chHacv_dataInputGroup_isDis,
  voteNum:chHacv_voteNum,
  getAllVoteNum:chHacv_getAllVoteNum,
  doVoteDataEnc:chHacv_doVoteDataEnc,
  doVoteDataEnc_commit:chHacv_doVoteDataEnc_commit,
  alert2_show:chHacv_alert2_show,
  alert2_langKey:chHacv_alert2_langKey,
}=checkHacv();
</script>

<template>
<div id="hacVote">
  <div v-if="currView==='start'" class="d-flex justify-content-center align-items-center h-100" id="start">
    <div class="text-center w-75">
      <h1>{{t('title')}}</h1>
      <em>{{t('expl.0')}}</em>
      <p>{{t('expl.1')}}</p>
      <button class="btn btn-primary to-view-btn" @click="currView='create'">{{t('createViewBtn')}}</button>
      <button class="btn btn-primary to-view-btn" @click="currView='do'">{{t('doViewBtn')}}</button>
      <button class="btn btn-primary to-view-btn" @click="currView='check'">{{t('checkViewBtn')}}</button>
    </div>
  </div>
  <div class="container pt-3" v-else>
    <div class="row" v-if="currView==='create'">
      <div class="col-12 text-center">
        <h2>{{t('createViewBtn')}}</h2>
      </div>
      <div class="col-12 mt-2">
        <div class="input-group">
          <label class="input-group-text">{{t('crHacv.voteTitle-title')}}</label>
          <textarea type="text" class="form-control" v-model="crHacv_voteTitle" @change="crHacv_voteTitleBox_change()"/>
        </div>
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
          chHacv_voteListDataEnc=crHacv_voteListDataEnc;
          chHacv_prKeyEnc=crHacv_prKeyEnc;
        }" :disabled="crHacv_toCheckViewBtn_isDis">{{t('crHacv.toCheckViewBtn')}}</button>
      </div>

      <!--<div class="expl">
        <span>test</span>
      </div>-->
    </div>
    <div class="row" v-else-if="currView==='check'" id="chHacv">
      <div class="col-12 text-center">
        <h2>{{t('checkViewBtn')}}</h2>
      </div>
      <div class="col-12 mt-2">
        <div class="input-group">
          <label class="input-group-text">{{t('crHacv.voteListData-title')}}</label>
          <textarea type="text" class="form-control" v-model="chHacv_voteListDataEnc" :disabled="chHacv_dataInputGroup_isDis"/>
        </div>
        <div class="input-group">
          <label class="input-group-text">{{t('crHacv.prKey-title')}}</label>
          <textarea type="text" class="form-control" v-model="chHacv_prKeyEnc" :disabled="chHacv_dataInputGroup_isDis"/>
        </div>
        <div class="text-center mt-2">
          <button class="btn btn-primary" @click="chHacv_checkData()" :disabled="chHacv_dataInputGroup_isDis">{{t('chHacv.checkDataBtn')}}</button>
        </div>
        <div class="alert alert-danger mt-2" role="alert" v-show="chHacv_alert_show">{{t(`chHacv.alert.${chHacv_alert_langKey}`)}}</div>
      </div>
      <hr class="mt-4 mb-4"/>
      <div v-show="chHacv_checkVote_show">
        <div class="col-12">
          <p>{{chHacv_voteListData?.voteTitle}}</p>
        </div>
        <div class="col-12">
          <div class="input-group" v-for="(vi,index) in chHacv_voteListData?.voteItem">
            <label class="input-group-text">{{`${chHacv_voteNum[index]}${t('chHacv.votes')}`}}</label>
            <div class="form-control vote-context-item">
              <label>{{vi}}</label>
              <div class="vote-num-progbar" :style="{
                'width':`${((chHacv_voteNum[index]??0)/chHacv_getAllVoteNum())*100}%`
              }"/>
            </div>
          </div>
        </div>
        <div class="col-12 mt-2 text-center">
          <span>{{t('chHacv.total')}}<strong>{{`${chHacv_getAllVoteNum()}${t('chHacv.votes')}`}}</strong></span>
        </div>
        <div class="col-12 mt-2">
          <div class="input-group">
            <label class="input-group-text">{{t('doHacv.doVoteData-title')}}</label>
            <textarea type="text" class="form-control" v-model="chHacv_doVoteDataEnc"/>
            <button class="btn btn-primary" @click="chHacv_doVoteDataEnc_commit()">{{t('chHacv.commitDvdeBtn')}}</button>
          </div>
          <div class="alert alert-danger" role="alert" v-show="chHacv_alert2_show">{{t(`chHacv.alert2.${chHacv_alert2_langKey}`)}}</div>
        </div>
      </div>
    </div>
    <div class="row" v-else-if="currView=='do'">
      <div class="col-12 text-center">
        <h2>{{t('doViewBtn')}}</h2>
      </div>
      <div class="col-12 mt-2">
        <div class="input-group">
          <label class="input-group-text">{{t('crHacv.voteListData-title')}}</label>
          <textarea type="text" class="form-control" v-model="doHacv_voteListDataEnc" :disabled="doHacv_voteListDataInputGroup_isDis"/>
          <button class="btn btn-primary" @click="doHacv_readData()" :disabled="doHacv_voteListDataInputGroup_isDis">{{t('doHacv.readDataBtn')}}</button>
        </div>
        <div class="alert alert-danger" role="alert" v-show="doHacv_alert_show">{{t(`doHacv.alert.${doHacv_alert_langKey}`)}}</div>
      </div>
      <hr class="mt-4 mb-4"/>
      <div v-show="doHacv_doVote_show">
        <div class="col-12">
          <p>{{doHacv_voteListData?.voteTitle}}</p>
        </div>
        <div class="col-12">
          <div v-for="(item, index) in doHacv_voteListData?.voteItem">
            <div class="input-group">
              <div class="input-group-text">
                <input class="form-check-input mt-0" type="radio" name="doHacv_voteItem_radio" v-model="doHacv_selVoteItemIndexStr" :value="index" @change="doHacv_selVoteItem_change()">
              </div>
              <label class="form-control">{{item}}</label>
            </div>
          </div>
        </div>
        <div class="col-12 mt-2 text-center">
          <button class="btn btn-primary" @click="doHacv_doVoteBtn_click()" :disabled="doHacv_doVoteBtn_isDis">{{t('doHacv.doVoteBtn')}}</button>
        </div>
        <div class="col-12 mt-2">
          <div class="input-group">
            <label class="input-group-text">{{t('doHacv.doVoteData-title')}}</label>
            <textarea type="text" class="form-control" disabled>{{doHacv_doVoteDataEnc}}</textarea>
            <button class="btn btn-primary btn-outline-secondary" @click="doHacv_doVoteDataEnc_copyBtn_click">
              <svg-bsi-copy class="bi" width="16" height="16"></svg-bsi-copy>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
</template>

<style scoped lang="scss" src="./scss/hacv.scss"/>

<i18n>
{
  "zh-CN": {
    "title": "半匿名联合投票",
    "explain": "说明",
    "expl": {
      "0": "通过聊天平台辅助的一款半匿名去中心化投票工具。在投票期间，投票者将无法得知其它投票者的选择。投票结束后，所有投票者均可监督结果的真实性。",
      "1": "使用说明：首先创建者进行创建投票，完成后将获得“投票列表数据”与“密钥”，“密钥”在投票期间需保持私密，“投票列表数据”公布给投票者们。投票者们需将“投票列表数据”放入“进行投票”中，选择一个投票选项后将获得“投票数据”，随后将“投票数据”公布。投票结束后，创建者将“投票列表数据”与“密钥”放入“查看投票”中，再将所有“投票数据”一一提交后即可查看投票结果。将“密钥”公布后，所有投票者均可以使用上述方法查看投票结果以确认投票结果的真实性。"
    },
    "createViewBtn": "创建投票",
    "checkViewBtn": "查看投票",
    "doViewBtn": "进行投票",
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
      "toCheckViewBtn": "查看投票",
      "voteTitle-title": "投票标题"
    },
    "doHacv": {
      "readDataBtn": "开始投票",
      "alert": {
        "nothing": "",
        "readFail": "投票列表数据错误"
      },
      "doVoteBtn": "投票",
      "doVoteData-title": "投票数据"
    },
    "chHacv": {
      "checkDataBtn": "开始查看投票",
      "alert": {
        "nothing": "",
        "vldErr": "投票列表数据错误",
        "pkErr": "密钥错误"
      },
      "votes": "票",
      "commitDvdeBtn": "提交",
      "alert2": {
        "nothing": "",
        "dvdeErr": "投票数据损坏",
        "dvdeRep": "投票数据重复",
        "dvdErr": "投票数据错误"
      },
      "total": "总票数："
    }
  },
  "eo-001": {
    "title": "Duon-anonima kunligita voĉdado",
    "explain": "Ekspliko",
    "expl": {
      "0": "Ilo por duon-anonima, malcentralizita voĉdado helpata de babilplatformo. Dum la voĉdado, la voĉdonantoj ne povas scii la elektojn de la aliaj voĉdonantoj. Post la voĉdado, ĉiuj voĉdonantoj povas kontroli la rezultojn.",
      "1": "Uzinstrukcio: unue la kreinto kreas la voĉdonon. Post kompletigo, li ricevas la “voĉdada listodato” kaj la “ŝlosilon”. La ŝlosilo devas resti privata dum la voĉdado, kaj la “voĉdada listodato” estas publikigita por la partoprenantoj, por ke ili povu voĉdoni."
    },
    "createViewBtn": "Krei voĉdonon",
    "checkViewBtn": "Kontroli voĉdonon",
    "doViewBtn": "Voĉdoni",
    "crHacv": {
      "item-index": "Voĉdada opcio-",
      "add": "Aldoni voĉdan opcion",
      "item-remove": "Forigi",
      "lang": {
        "0": "Nova voĉdado-"
      },
      "run": "Krei voĉdan liston",
      "prKey-title": "Ŝlosilo",
      "voteListData-title": "Voĉdada listodato",
      "toCheckViewBtn": "Kontroli voĉdonon",
      "voteTitle-title": "Titolo de la voĉdado"
    },
    "doHacv": {
      "readDataBtn": "Komenci voĉdoni",
      "alert": {
        "nothing": "",
        "readFail": "La voĉdada listodato estas malvalida"
      },
      "doVoteBtn": "Voĉdoni",
      "doVoteData-title": "Voĉdada datumoj"
    },
    "chHacv": {
      "checkDataBtn": "Komenci kontroli voĉdonon",
      "alert": {
        "nothing": "",
        "vldErr": "La voĉdada listodato estas malvalida",
        "pkErr": "La ŝlosilo estas malvalida"
      },
      "votes": "voĉoj",
      "commitDvdeBtn": "Sendi",
      "alert2": {
        "nothing": "",
        "dvdeErr": "La voĉdada datumo estas difektita",
        "dvdeRep": "La voĉdada datumo estas ripetita",
        "dvdErr": "La voĉdada datumo estas malvalida"
      },
      "total": "Entute: "
    }
  }
}
</i18n>