<script setup lang="ts">

import {getNewRsaKey, rsaEnc} from "@/utils/rsa.ts";

{
  const key=getNewRsaKey(512);
  console.log(rsaEnc('test',key.publicKey));
}
</script>

<template>

</template>

<style scoped lang="scss">

</style>