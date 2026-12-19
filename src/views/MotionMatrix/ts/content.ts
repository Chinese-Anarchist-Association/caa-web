import {ref, type Ref} from "vue";
import {marked} from "marked";
export default function (){
    const content:Ref<string>=ref((()=>{
        return marked(`
**黑旗中国网（资料库）**：https://blackflagchina.notion.site/BlackFlagChina-3ded0e286c55802abdfeea7dc2a14b32

**官网**：https://www.caanet.top/

**Linktree**：https://linktr.ee/CAA.CLCM

**X**：https://x.com/Gyroject_CAA

**Instagram**：https://www.instagram.com/chineseanarchistassociation

**Threads**：https://www.threads.com/@chineseanarchistassociation

**Facebook**：https://www.facebook.com/share/1BJyFNV3Pe/

**GitHub**：https://github.com/Chinese-Anarchist-Association

**Substack**：https://substack.com/@chineseanarchistassociation

**XMPP 公开房间**：https://xmpp.link/#prcanassn%40conference.conversations.im%3Fjoin

**邮箱**：PRCAnAssn@proton.me

We are everywhere. 我们无处不在——我们可以是你的邻里、朋友、同事。
        `) as string;
    })());
    return {content};
}
