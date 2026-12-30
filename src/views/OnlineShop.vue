<script setup>
import onlineShop from '../assets/online_shop.svg'
</script>
<template>
    <div class="online-shop">
        <div class="header">
          <div class="intro">ONLINE SHOP</div>
          <div class="intro" style="--unit: 48px">線上購物</div>
        </div>
        <div>
            <img class="shop-image" :src="onlineShop" alt="">
        </div>
    </div>
  <router-view />
</template>
<style lang="scss" scoped>
.online-shop {

    .header {
      margin-top: 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-bottom: 64px;
      .intro {
        --unit: 40px;
        font-family: "SourceHanSerifTC";
        max-width: 600px;
        text-align: center;
        margin-right: auto;
        margin-left: auto;
        font-weight: 700;
        font-size: var(--unit);
        font-weight: 700;
        color: #222222;
        letter-spacing: calc(var(--unit) * 12 / 100);
      }
    }
    .shop-image {
      width: 100%;
    }
}
</style>