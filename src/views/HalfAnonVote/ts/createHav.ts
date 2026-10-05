import {ref, type Ref} from "vue";

export default function (){
    const voteListNum:Ref<number> = ref(0);

    function createVoteListItem(){
        voteListNum.value++;
    }

    return{
        voteListNum,createVoteListItem,
    };
}