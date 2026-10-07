import {ref, type Ref} from "vue";
import voteListDataEncPw from '../json/voteListDataEncPw.json';
import {getNewRsaKey, rsaEnc} from "@/utils/rsa.ts";
import {encryptString} from "@/utils/cryptoString.ts";
import {isDev} from "@/ts/env/packMode.ts";

export type VoteListData={
    pubKey:string,
    voteItem:string[],
    voteTitle:string,
    //用于验证私钥是否正确的一串密文
    priKeyVerify:string,
};

export default function (lang:string[]){
    //const voteListNum:Ref<number> = ref(0);
    const voteList:Ref<string[]>=ref([]);
    const prKey:Ref<string>=ref('');
    const prKeyEnc:Ref<string>=ref('');
    const voteListData:Ref<VoteListData|null>=ref(null);
    const voteListDataEnc:Ref<string>=ref('');
    const voteTitle:Ref<string>=ref('');

    const runBtn_isDis:Ref<boolean>=ref(true);
    const toCheckViewBtn_isDis:Ref<boolean>=ref(true);

    function runBtn_isDis_update(){
        runBtn_isDis.value=
            !(voteList.value.length>0 && voteTitle.value!='')
        ;
    }
    function toCheckViewBtn_isDis_update(){
        toCheckViewBtn_isDis.value=
            !(prKeyEnc.value!='' && voteListDataEnc.value!='')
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
        try {
            const key = getNewRsaKey(512);
            //console.log(rsaEnc(voteListDataEncPw.value,key.publicKey))
            voteListData.value = {
                pubKey: key.publicKey,
                voteItem: voteList.value,
                voteTitle: voteTitle.value,
                priKeyVerify: rsaEnc(voteListDataEncPw.value, key.publicKey) as string,
            };
            voteListDataEnc.value = encryptString(JSON.stringify(voteListData.value), voteListDataEncPw.value);
            prKey.value = key.privateKey;
            prKeyEnc.value = encryptString(prKey.value, voteListDataEncPw.value);

            toCheckViewBtn_isDis_update();
        }catch (e){
            if (isDev) console.error(e);
        }
    }

    async function prKey_copyBtn_click(){
        await navigator.clipboard.writeText(prKeyEnc.value);
    }
    async function voteListData_copyBtn_click(){
        await navigator.clipboard.writeText(voteListDataEnc.value);
    }

    function toCheckViewBtn_click(){

    }

    function voteTitleBox_change(){
        runBtn_isDis_update();
    }

    return{
        voteList,createVoteListItem,removeVoteListItem,run,runBtn_isDis,voteTitle,voteTitleBox_change,
        prKey,prKeyEnc,voteListData,voteListDataEnc,prKey_copyBtn_click,voteListData_copyBtn_click,
        toCheckViewBtn_click,toCheckViewBtn_isDis,
    };
}