// aealk 加密/等级密钥只在浏览器端初始化。
// SSG 预渲染（Node 环境）下不能 fetch 相对路径 /aealk/data.json，
// 也不能加载其依赖的 jsencrypt，故服务端用空壳占位，功能在浏览器端照常。
type AealkApi = {
    initIsSu: (...args: any[]) => any;
    getFile: (...args: any[]) => any;
    getKeyFromCookie: (...args: any[]) => any;
    getKeyLevel: (...args: any[]) => any;
    checkAndInputKey: (...args: any[]) => any;
};

let api: AealkApi | null = null;

if (typeof window !== 'undefined') {
    const {default: aealk} = await import('auto-encrypt-and-level-key');
    api = await aealk({
        rootPath: '/aealk',
    }) as unknown as AealkApi;
}

const initIsSu = (...args: any[]) => api?.initIsSu(...args);
const getFile = async (...args: any[]) => api ? api.getFile(...args) : 0;
const getKeyFromCookie = (...args: any[]) => api?.getKeyFromCookie(...args);
const getKeyLevel = (...args: any[]) => api?.getKeyLevel(...args);
const checkAndInputKey = (...args: any[]) => api?.checkAndInputKey(...args);

function give0Level(){
    checkAndInputKey(':)');
}

function checkLevel():number{
    if (!api) return 0;
    const key=getKeyFromCookie();
    if (key !==undefined){
        const lv=getKeyLevel(key);
        if (lv!==false && lv!==null){
            return lv;
        }else give0Level();
    }else give0Level();
    return 0;
}


function getLevelColor(lv:number){
    switch (lv){
        case 0: return 'white';
        case 1: return 'green';
        case 2: return 'blue';
        case 3: return 'red';
    }
}

export {
    initIsSu,
    getFile,
    getKeyFromCookie,
    getKeyLevel,
    checkAndInputKey,

    checkLevel,
    give0Level,

    getLevelColor,
};
