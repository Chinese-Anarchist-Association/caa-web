import {defineComponent, h, ref, type Ref, shallowRef} from "vue";

export const comIsLoading:Ref<boolean> = ref(false);

//懒加载守卫
function lazyLoadGuard(loader: () => Promise<{ default: any }>){
    return defineComponent({
        setup() {
            const comp = shallowRef<any>(null);

            async function load(){
                if (comp.value)
                    return;

                comIsLoading.value=true;

                comp.value = (await loader()).default;

                comIsLoading.value=false;
            }

            //初始加载一次
            load().then();

            return () => {
                if (comp.value)
                    return h(comp.value);
                else
                    return;
            }
        }
    });
}
export default lazyLoadGuard;
