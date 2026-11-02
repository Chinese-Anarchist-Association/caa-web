<script setup lang="ts">
import {comIsLoading} from "@/utils/router/lazyLoadGuard.ts";
import {chunkIsLoading} from "@/router";
import {autoUseI18n} from "@/utils/i18nUtils.ts";

const {lt:t}=autoUseI18n();
</script>

<template>
  <div v-if="comIsLoading || chunkIsLoading" id="loading" class="d-flex justify-content-center align-items-center"><!--v-if="comIsLoading || chunkIsLoading"-->
    <div class="text-center">
      <div>
        <svg-a-anarchy id="rotateObj"/>
      </div>
      <div class="mt-2">
        <span id="ldTxtObj">{{t('loading')}}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
#loading{
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(var(--bs-body-bg-rgb),.5);
  padding-top: var(--view_margin-top);
  z-index: 100;

  @keyframes rotateObj_anim {
    from{
      transform: rotate(0deg);
    }
    to{
      transform: rotate(360deg);
    }
  }

  #rotateObj{
    stroke: var(--bs-body-color);
    fill: transparent;
    stroke-width: 4;
    width: 5rem;
    height: 5rem;
    animation: rotateObj_anim 1s infinite linear;
  }

  @keyframes ldTxtObj_after_anim {
    0%{
      content: '';
    }
    25%{
      content: '.';
    }
    50%{
      content: '..';
    }
    75%{
      content: '...';
    }
    100%{
      content: '....';
    }
  }
  #ldTxtObj{
    font-size: 1.5rem;
  }
  #ldTxtObj:after{
    content: '';
    position: absolute;
    animation: ldTxtObj_after_anim 1s infinite linear;
  }
}
</style>

<i18n>
{
  "zh-CN": {
    "loading": "正在加载页面"
  },
  "en-US": {
    "loading": "Loading..."
  },
  "eo-001": {
    "loading": "Ŝarĝante"
  }
}
</i18n>