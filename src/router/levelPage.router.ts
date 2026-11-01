import type {RouteRecordRaw} from "vue-router";
import lazyLoadGuard from "@/utils/router/lazyLoadGuard.ts";

export default [
    {
        path: "/lvp/l",
        name:'levelPage_list',
        component: lazyLoadGuard(() => import('@/views/levelPage/List/List.vue')),
    },

    {
        path: '/lvp/test/1',
        name: 'levelPage_test_1',
        component: lazyLoadGuard(() => import('@/views/levelPage/AealkLoader/AealkLoader.vue')),
        meta:{
            filePath: 't1.html'
        }
    },{
        path: '/lvp/test/2',
        name: 'levelPage_test_2',
        component: lazyLoadGuard(() => import('@/views/levelPage/AealkLoader/AealkLoader.vue')),
        meta:{
            filePath: 't2.html'
        }
    },{
        path: '/lvp/test/3',
        name: 'levelPage_test_3',
        component: lazyLoadGuard(() => import('@/views/levelPage/AealkLoader/AealkLoader.vue')),
        meta:{
            filePath: 't3.html'
        }
    },
] as RouteRecordRaw[];