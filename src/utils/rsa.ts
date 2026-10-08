import {JSEncrypt} from "jsencrypt";

export type RsaKey={
    publicKey:string,
    privateKey:string,
}
export function getNewRsaKey(size:number=2048):RsaKey{
    const jse = new JSEncrypt({
        default_key_size: size.toString(),
    });
    return {
        publicKey: jse.getPublicKey(),
        privateKey: jse.getPrivateKey(),
    }
}

export function rsaEnc(content:string, key:string):string|false{
    const jse=new JSEncrypt();
    jse.setPublicKey(key);
    return jse.encrypt(content);
}

export function rsaDec(content:string, key:string):string|false{
    const jse=new JSEncrypt();
    jse.setPrivateKey(key);
    return jse.decrypt(content);
}