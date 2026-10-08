import {ref, type Ref} from "vue";
import type {VoteListData} from "@/views/HalfAnonCombineVote/ts/createHacv.ts";
import {decryptString} from "@/utils/cryptoString.ts";
import voteListDataEncPw from "@/views/HalfAnonCombineVote/json/voteListDataEncPw.json";
import {rsaDec} from "@/utils/rsa.ts";
import type {DoVoteData} from "@/views/HalfAnonCombineVote/ts/doHacv.ts";

export default function (){
    const voteListDataEnc:Ref<string>=ref('');
    const voteListData:Ref<VoteListData|null>=ref(null);
    const prKeyEnc:Ref<string>=ref('');
    const prKey:Ref<string>=ref('');
    const alert_show:Ref<boolean> = ref(false);
    const alert_langKey:Ref<string>=ref('nothing');
    const checkVote_show:Ref<boolean>=ref(false);
    const dataInputGroup_isDis:Ref<boolean> = ref(false);
    const voteNum:Ref<number[]>=ref([]);
    const doVoteDataEnc:Ref<string>=ref('');
    const alert2_show:Ref<boolean> = ref(false);
    const alert2_langKey:Ref<string>=ref('nothing');

    //已有数据，用于避免重复数据
    const doVoteDataEnc_has:string[]=[];

    function checkData(){
        try{
            voteListData.value=JSON.parse(
                decryptString(voteListDataEnc.value,voteListDataEncPw.value)
            );
        }catch{
            alert_langKey.value='vldErr';
            alert_show.value=true;
            return;
        }
        function pkErr(){
            alert_langKey.value='pkErr';
            alert_show.value=true;
        }
        try {
            prKey.value=decryptString(prKeyEnc.value,voteListDataEncPw.value);
            {
                const verify = rsaDec(voteListData.value!.priKeyVerify,prKey.value);
                //console.log(verify)
                if (verify!=voteListDataEncPw.value) {
                    pkErr();
                    return;
                }
            }
        }catch{
            pkErr();
            return;
        }
        voteNum.value=[];
        voteListData.value?.voteItem.forEach(()=>{
           voteNum.value.push(0);
        });

        alert_show.value=false;
        checkVote_show.value=true;
        dataInputGroup_isDis.value=true;
    }

    function getAllVoteNum(){
        let avn=0;
        voteNum.value.forEach(vn=>{
           avn+=vn;
        });
        return avn;
    }

    function doVoteDataEnc_commit(){
        for (let dvdeh of doVoteDataEnc_has){
            if (doVoteDataEnc.value==dvdeh){
                alert2_langKey.value = 'dvdeRep';
                alert2_show.value=true;
                return;
            }
        }
        let dvd:DoVoteData;
        try{
            dvd = JSON.parse(decryptString(doVoteDataEnc.value,voteListDataEncPw.value));
        }catch{
            alert2_langKey.value = 'dvdeErr';
            alert2_show.value=true;
            return;
        }
        try{
            //console.log(rsaDec(dvd.indexEnc,prKey.value),dvd.indexEnc,prKey.value)
            voteNum.value[Number(rsaDec(dvd.indexEnc,prKey.value))]!++;
        }catch{
            alert2_langKey.value = 'dvdErr';
            alert2_show.value=true;
            return;
        }

        doVoteDataEnc_has.push(doVoteDataEnc.value);
        alert2_show.value = false;
        doVoteDataEnc.value='';
    }

    return {
        voteListDataEnc,prKeyEnc,alert_show,alert_langKey,checkVote_show,voteListData,prKey,dataInputGroup_isDis,voteNum,doVoteDataEnc,alert2_show,alert2_langKey,
        checkData,getAllVoteNum,doVoteDataEnc_commit,
    };
}