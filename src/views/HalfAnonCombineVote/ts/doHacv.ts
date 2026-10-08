import {ref, type Ref} from "vue";
import type {VoteListData} from "@/views/HalfAnonCombineVote/ts/createHacv.ts";
import {decryptString, encryptString} from "@/utils/cryptoString.ts";
import voteListDataEncPw from '../json/voteListDataEncPw.json';
import {rsaEnc} from "@/utils/rsa.ts";

export type DoVoteData={
  indexEnc:string,
};

export default function (){
    const voteListDataEnc:Ref<string>=ref('');
    const alert_show:Ref<boolean> = ref(false);
    const alert_langKey:Ref<string>=ref('nothing');
    const doVote_show:Ref<boolean>=ref(false);
    const voteListData:Ref<VoteListData|null>=ref(null);
    const selVoteItemIndexStr:Ref<string>=ref('-1');
    const voteListDataInputGroup_isDis:Ref<boolean>=ref(false);
    const doVoteBtn_isDis:Ref<boolean>=ref(true);
    const doVoteDataEnc:Ref<string>=ref('');

    function readData(){
        try{
            voteListData.value=JSON.parse(
                decryptString(voteListDataEnc.value,voteListDataEncPw.value)
            );
            //console.log(voteListData.value)

            alert_show.value=false;
            doVote_show.value=true;
            voteListDataInputGroup_isDis.value=true;
        }catch{
            alert_langKey.value='readFail';
            alert_show.value=true;
        }
    }

    function doVoteBtn_click(){
        if (voteListData.value) {
            const ie=rsaEnc(selVoteItemIndexStr.value.toString(), voteListData.value.pubKey);
            //console.log(ie, selVoteItemIndexStr.value, voteListData.value.pubKey);
            if (ie) {
                const dvd: DoVoteData = {
                    indexEnc: ie,
                };
                doVoteDataEnc.value=encryptString(JSON.stringify(dvd),voteListDataEncPw.value);
            }
        }
    }

    function selVoteItem_change(){
        doVoteBtn_isDis.value=!(selVoteItemIndexStr.value!='-1');
        //console.log(selVoteItemIndexStr.value)
    }

    async function doVoteDataEnc_copyBtn_click(){
        await navigator.clipboard.writeText(doVoteDataEnc.value);
    }

    return {
        voteListDataEnc,alert_show,alert_langKey,doVote_show,voteListData,selVoteItemIndexStr,voteListDataInputGroup_isDis,doVoteBtn_isDis,doVoteDataEnc,
        readData,doVoteBtn_click,selVoteItem_change,doVoteDataEnc_copyBtn_click,
    };
}