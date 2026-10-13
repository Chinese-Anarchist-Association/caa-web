import audioFiles from "@/views/AParty/glob/audioFiles.ts";

export type Res={
  path:string,
  url?:string,
}
export const allRes:Res[]=[
  {
    path: audioFiles['/src/views/AParty/audio/pydjdj.aac'] as string,
  }
];

export async function loadRes(){
  for (let i=0;i<allRes.length;i++){
    //console.log(allRes[i]!.path)
    const res = await fetch(allRes[i]!.path);
    //console.log(res.headers.get('Content-Type'))
    allRes[i]!.url = URL.createObjectURL(new Blob([await res.blob()]));
  }
}

export function unloadRes(){
  allRes.forEach(res=>{
    if (res.url)
      URL.revokeObjectURL(res.url);
  });
}