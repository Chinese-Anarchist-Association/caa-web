import {ref, type Ref} from "vue";
import type {VoteListData} from "@/views/HalfAnonCombineVote/ts/createHacv.ts";
import {decryptString} from "@/utils/cryptoString.ts";
import voteListDataEncPw from "@/views/HalfAnonCombineVote/json/voteListDataEncPw.json";
import {rsaDec} from "@/utils/rsa.ts";

export default function (){
    const voteListDataEnc:Ref<string>=ref('');
    const voteListData:Ref<VoteListData|null>=ref(null);
    const prKeyEnc:Ref<string>=ref('');
    const prKey:Ref<string>=ref('');
    const alert_show:Ref<boolean> = ref(false);
    const alert_langKey:Ref<string>=ref('nothing');
    const checkVote_show:Ref<boolean>=ref(false);
    const dataInputGroup_isDis:Ref<boolean> = ref(false);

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
                if (verify!=voteListDataEncPw.value) {
                    pkErr();
                    return;
                }
            }
        }catch{
            pkErr();
            return;
        }

        alert_show.value=false;
        checkVote_show.value=true;
        dataInputGroup_isDis.value=true;
    }

    return {
        voteListDataEnc,prKeyEnc,alert_show,alert_langKey,checkVote_show,voteListData,prKey,dataInputGroup_isDis,
        checkData,
    };
}