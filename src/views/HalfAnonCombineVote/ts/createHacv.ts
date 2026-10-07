import {ref, type Ref} from "vue";
import voteDataEncPw from '../json/voteDataEncPw.json';
import {getNewRsaKey} from "@/utils/rsa.ts";
import {encryptString} from "@/utils/cryptoString.ts";

export type VoteData={
    pubKey:string,
    voteItem:string[],
};

export default function (lang:string[]){
    //const voteListNum:Ref<number> = ref(0);
    const voteList:Ref<string[]>=ref([]);
    const prKey:Ref<string>=ref('');
    const prKeyEnc:Ref<string>=ref('');
    const voteData:Ref<VoteData|null>=ref(null);
    const voteDataEnc:Ref<string>=ref('');

    const runBtn_isDis:Ref<boolean>=ref(true);
    const toCheckViewBtn_isDis:Ref<boolean>=ref(true);

    function runBtn_isDis_update(){
        runBtn_isDis.value=
            !(voteList.value.length>0)
        ;
    }
    function toCheckViewBtn_isDis_update(){
        toCheckViewBtn_isDis.value=
            !(prKeyEnc.value!='' && voteDataEnc.value!='')
        ;
    }

    //新增项的独立标号，仅用于显示给用户，无任何作用
    let itemNum:number = 1;
    function createVoteListItem(){
        //voteList.value.push(`${lang[0]}${voteList.value.length+1}`)//(voteList.value.length.toString());
        //console.log(voteList.value)
        voteList.value.push(`${lang[0]}${itemNum}`);
        itemNum++;

        runBtn_isDis_update();
    }

    function removeVoteListItem(itemIndex:number){
        voteList.value.splice(itemIndex,1);

        runBtn_isDis_update();
    }

    function run(){
        const key = getNewRsaKey(16);
        voteData.value={
            pubKey:key.publicKey,
            voteItem:voteList.value,
        };
        voteDataEnc.value = encryptString(JSON.stringify(voteData.value),voteDataEncPw.value);
        prKey.value=key.privateKey;
        prKeyEnc.value = encryptString(prKey.value,voteDataEncPw.value);

        toCheckViewBtn_isDis_update();
    }

    async function prKey_copyBtn_click(){
        await navigator.clipboard.writeText(prKeyEnc.value);
    }
    async function voteData_copyBtn_click(){
        await navigator.clipboard.writeText(voteDataEnc.value);
    }

    function toCheckViewBtn_click(){

    }

    return{
        voteList,createVoteListItem,removeVoteListItem,run,runBtn_isDis,
        prKey,prKeyEnc,voteData,voteDataEnc,prKey_copyBtn_click,voteData_copyBtn_click,
        toCheckViewBtn_click,toCheckViewBtn_isDis,
    };
}