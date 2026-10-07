import {ref, type Ref} from "vue";

export default function (lang:string[]){
    //const voteListNum:Ref<number> = ref(0);
    const voteList:Ref<string[]>=ref([]);

    //新增项的独立标号，仅用于显示给用户，无任何作用
    let itemNum:number = 1;
    function createVoteListItem(){
        //voteList.value.push(`${lang[0]}${voteList.value.length+1}`)//(voteList.value.length.toString());
        //console.log(voteList.value)
        voteList.value.push(`${lang[0]}${itemNum}`);
        itemNum++;
    }

    function removeVoteListItem(itemIndex:number){
        voteList.value.splice(itemIndex,1);
    }

    return{
        voteList,createVoteListItem,removeVoteListItem,
    };
}