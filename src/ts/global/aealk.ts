import aealk from 'auto-encrypt-and-level-key/client';

const {
    initIsSu,
    getFile,
    getKeyFromCookie,
    getKeyLevel,
    checkAndInputKey,
}=await aealk({
    rootPath: '/aealk',
});

function give0Level(){
    checkAndInputKey(':)');
}

function checkLevel():number{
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