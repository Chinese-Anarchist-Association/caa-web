import {createRouter, createWebHashHistory,createMemoryHistory , createWebHistory} from 'vue-router';
import renderMode from "@/ts/env/renderMode.ts";
import {isServer} from "@/ts/env/ssr.ts";
import baseUrl from "@/ts/env/baseUrl.ts";
import lazyLoadGuard from "@/utils/router/lazyLoadGuard.ts";
import {ref, type Ref} from "vue";
import levelPageRouter from "@/router/levelPage.router.ts";
//import isTrueCaa from "@/ts/global/isTrueCaa.ts";

const router = createRouter({
    history: (()=>{
        switch (renderMode){
            case 'ssg':
                return isServer ? createMemoryHistory() : createWebHistory(baseUrl||'/');
            case 'spa':
                return createWebHistory(baseUrl||'/');
            case 'spa-hash':
                return createWebHashHistory();//hash模式，使用'#'内部导航，'#'及后面的内容不会发送给服务器，避免了非'/'时404的情况。
            default:
                throw new Error(`Unknown RENDER_MODE: ${renderMode}`);
        }
    })(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: lazyLoadGuard(() => import('@/views/Home/Home.vue')),
        },
        {
            path: '/no',
            name: 'nothing',
            component: lazyLoadGuard(() => import('@/views/Nothing/Nothing.vue')),
        },
        {
            path: '/j',
            name: 'joinUs',
            component: lazyLoadGuard(() => import('@/views/JoinUs/JoinUs.vue')),
            meta:{
                opt_hideFooter: true,
            }
        },
        {
            path: '/mm',
            name: 'motionMatrix',
            component: lazyLoadGuard(() => import('@/views/MotionMatrix/MotionMatrix.vue')),
        },
        {
            path: '/l',
            name: 'library',
            component: lazyLoadGuard(()=>import('@/views/BfcRedirect/BfcRedirect.vue')),
        },
        {
            path: '/ead',
            name: 'encAndDec',
            component: lazyLoadGuard(() => import('@/views/EncAndDec/EncAndDec.vue')),
        },
        {
            path: '/b',
            name: 'blog',
            component: lazyLoadGuard(()=>import('@/views/BfcRedirect/BfcRedirect.vue')),
            meta:{
                opt_hideFooter: true,//暂时禁用页脚，目前页脚在该页面上存在问题。以后修复
            }
        },
        {
            path: '/osv',
            name: 'onlineSelfVerificationor',
            component: lazyLoadGuard(()=>import('@/views/OnlineSelfVerificationor/OnlineSelfVerificationor.vue')),
        },
        {
            path:'/h/ap',//path:'/hidden/AParty',
            name: 'aParty',
            component: lazyLoadGuard(()=>import('@/views/AParty/AParty.vue')),
            meta:{
                opt_hideFooter: true,
            }
        },
        {
            path: '/p',
            name: 'posters',
            component: lazyLoadGuard(()=>import('@/views/BfcRedirect/BfcRedirect.vue')),
            meta:{
                opt_hideFooter: true,//暂时禁用页脚，目前页脚在该页面上存在问题。以后修复
            }
        },
        {
            path: '/sl',
            name: 'shareLink',
            component: lazyLoadGuard(()=>import('@/views/ShareLink/ShareLink.vue')),
        },
        {
            path: '/aya',
            name: 'areYouAn',
            component: lazyLoadGuard(()=>import('@/views/AreYouAn/AreYouAn.vue')),
            meta:{
                opt_hideFooter: true,
            }
        },
        {
            path: '/n',
            name: 'notice',
            component: lazyLoadGuard(()=>import('@/views/BfcRedirect/BfcRedirect.vue')),
            meta:{
                opt_hideFooter: true,//暂时禁用页脚，目前页脚在该页面上存在问题。以后修复
            }
        },
        {
            path: '/ai',
            name: 'llmAi',
            component: lazyLoadGuard(()=>import('@/views/llmAi/llmAi.vue')),
            meta:{
                opt_hideFooter: true,
            }
        },
        {
            path: '/hacv',
            name: 'halfAnonCombineVote',
            component: lazyLoadGuard(()=>import('@/views/HalfAnonCombineVote/HalfAnonCombineVote.vue'))
        },
        {
            path: '/le',
            name: 'level',
            component: lazyLoadGuard(()=>import('@/views/Level/Level.vue')),
        },
        ...levelPageRouter,



        {path:'/l/:pathMatch(.*)*',name:'libraryOld',component:lazyLoadGuard(()=>import('@/views/BfcRedirect/BfcRedirect.vue'))},
        {path:'/b/:pathMatch(.*)*',name:'blogOld',component:lazyLoadGuard(()=>import('@/views/BfcRedirect/BfcRedirect.vue'))},
        {
            path: '/404',//使预渲染工具构建一个404.html以供github page使用
            name: '404',
            component: lazyLoadGuard(()=>import('@/views/404.vue')),
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'notFound',
            component: lazyLoadGuard(()=>import('@/views/404.vue')),
        },
    ],
});
export const chunkIsLoading:Ref<boolean> = ref(false);
router.beforeEach((to, from) => {
    if (to.path !== from.path) chunkIsLoading.value=true;
});
router.afterEach(() => {
    chunkIsLoading.value=false;
});
router.onError(() => {
    chunkIsLoading.value=false;
});

export default router;