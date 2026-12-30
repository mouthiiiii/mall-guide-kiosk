<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useBrandQrcodeStore } from "../../store/brandQrcode";

import ImageShoppingBag from "../../assets/shopping-bag.svg";
import { brandByName as product } from "../../data/brands.js";
import { siteUrl } from "../../js/siteUrl.js";

const route = useRoute();
const router = useRouter();
const brandQrcodeStore = useBrandQrcodeStore();

const animationFadeIn = ref(false);
const isDetailShow = ref(false);
const showProduct = ref("all");
const floorGuideBrand = ref(null);
const productList = ref([]);
const recommendList = ref([
  {
    name: "",
    image: "",
  },
  {
    name: "",
    image: "",
  },
  {
    name: "",
    image: "",
  },
  {
    name: "",
    image: "",
  },
  {
    name: "",
    image: "",
  },
  {
    name: "",
    image: "",
  },
]);

function clickProduct(query) {
  if(!query.name) return
  showProduct.value = query.name;
  if (showProduct.value === "all") {
    productList.value = recommendList.value;
  } else {
    productList.value = recommendList.value.filter(
      (product) => product.name === showProduct.value
    );
  }
}

function clickShowDetail() {
  isDetailShow.value = !isDetailShow.value;
}

function clickCloseActiveProduct() {
  showProduct.value = "all";
  productList.value = recommendList;
}

onMounted(() => {
  brandQrcodeStore.setValue(
    siteUrl(`/BrandGuide/BrandGuideBrand?brand=${encodeURIComponent(route.query.brand)}`)
  );
  product[route.query.brand].product.forEach((e, i) => {
    recommendList.value[i] = e;
  });
  setTimeout(() => {
    animationFadeIn.value = true;
  }, 0);
});
</script>
<template>
  <div
    class="floor-guide-brand"
    :class="{ opacity_1: animationFadeIn }"
    ref="floorGuideBrand"
  >
    <div class="logo-wrapper">
      <img :src="product[route.query.brand].image" alt="" />
    </div>
    <hr />
    <div class="intro">
      <div class="info">
        <div class="title">{{ product[route.query.brand].name }}</div>
        <div class="type">-{{ product[route.query.brand].type }}-</div>
        <pre
          v-html="product[route.query.brand].intro"
          :class="{ show_all_detail: isDetailShow }"
        ></pre>
        <button class="intro-btn" type="button" @click="clickShowDetail()">
          {{ isDetailShow ? "收起全文" : "展開全文" }}
          <img
            src="../../assets/arrow-down.svg"
            :style="{ rotate: isDetailShow ? '-180deg' : '0deg' }"
            alt=""
          />
        </button>
      </div>
      <div class="extra">
        <div class="title"><img :src="ImageShoppingBag" alt="" />獨家推薦</div>
        <ul class="brand-wrapper">
          <li
            :style="{
              width:
                showProduct === 'all'
                  ? 'auto'
                  : showProduct === recommend.name
                  ? 'auto'
                  : '0',
            }"
            v-for="recommend in recommendList"
          >
            <button
              class="brand-link"
              :class="{ active: showProduct === recommend.name }"
              type="button"
              @click="clickProduct(recommend)"
            >
              <img
                :style="{
                  border:
                    showProduct !== 'all' && showProduct !== recommend.name
                      ? 'none'
                      : '1.2px solid #a9a9a9',
                  opacity:
                    showProduct !== 'all' && showProduct !== recommend.name
                      ? '0'
                      : '1',
                }"
                :src="recommend.image"
                alt=""
              />
            </button>
            <div
              class="product-intro"
              :style="{
                width: showProduct === recommend.name ? '495px' : '0',
                transition:
                  showProduct !== recommend.name ? 'width 0s' : 'width .3s',
              }"
            >
              <div class="close-wrapper">
                <button type="button" @click="clickCloseActiveProduct">
                  <div class="cross"></div>
                </button>
              </div>
              <div
                class="product-info"
                :style="{ opacity: showProduct === recommend.name ? '1' : '0' }"
              >
                {{ recommend.name }}
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.floor-guide-brand {
  margin-right: 40px;
  margin-left: 40px;
  padding-right: 40px;
  padding-left: 40px;
  width: 920px;
  height: 1500px;
  overflow-y: auto;
  overflow-x: hidden;
  opacity: 0;
  transition: opacity 0.3s;
  &.opacity_1 {
    opacity: 1 !important;
  }

  .logo-wrapper {
    width: 920px;
    margin-bottom: 36px;
    height: 540px;
    overflow-y: hidden;
    border: 1px solid #a9a9a9;
    box-sizing: border-box;
    img {
      width: 100%;
    }
  }
  .intro {
    .info {
      margin-top: 36px;
      margin-bottom: 48px;
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 48px;
        color: #303030;
        margin-bottom: 12px;
      }
      .type {
        font-family: Noto Sans TC;
        font-weight: 500;
        font-size: 32px;
        color: #333333;
        margin-bottom: 24px;
      }
      pre {
        font-family: "Noto Sans TC";
        font-weight: 500;
        font-size: 32px;
        line-height: 50px;
        color: #303030;
        white-space: pre-wrap;
        word-wrap: break-word;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        overflow: hidden;
        margin-bottom: 8px;
      }
      .show_all_detail {
        -webkit-line-clamp: 100 !important;
      }
      .intro-btn {
        width: 200px;
        height: 40px;
        font-family: "Noto Sans TC";
        font-size: 32px;
        font-weight: 500;
        background-color: transparent;
        color: #797979;
        font-weight: 500;
        padding: 0;
        display: flex;
        align-items: center;
        img {
          margin-left: 10px;
          transition: rotate 0.3s;
        }
      }
    }
    .extra {
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 32px;
        color: #222222;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        img {
          margin-right: 9px;
        }
      }
      .brand-wrapper {
        display: flex;
        justify-content: space-between;
        width: 100%;
        overflow-x: hidden;
        @for $i from 1 through 6 {
          // 假设最多有 10 个 li
          li:nth-child(#{$i}) {
            animation-delay: #{($i - 1) * 0.1}s; // 每个索引间隔 0.1s
          }
        }
        li {
          display: flex;
          height: 399px;
          transition: width 0.7s;
          transform: scale(0.3);
          opacity: 0;
          animation: largeIn 0.3s forwards;
          @keyframes largeIn {
            0% {
              transform: scale(0.3);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          .brand-link {
            width: 122.66px;
            height: 122.66px;
            background-color: transparent;
            transition: width 0.3s, height 0.3s;
            &.active {
              width: 399px;
              height: 399px;
              margin-right: 24px;
            }
            img {
              width: 100%;
              transition: opacity 0.3s;
              transition-delay: 0.3s;
            }
          }
          .product-intro {
            overflow: hidden;
            .close-wrapper {
              display: flex;
              justify-content: end;
              button {
                background-color: transparent;
                .cross {
                  --unit: 2.5px;
                  width: 27px;
                  height: 27px;
                  clip-path: polygon(var(--unit) 0, 50% calc(50% - var(--unit)), calc(100% - var(--unit)) 0, 100% var(--unit), calc(50% + var(--unit)) 50%, 100% calc(100% - var(--unit)), calc(100% - var(--unit)) 100%, 50% calc(50% + var(--unit)), var(--unit) 100%, 0 calc(100% - var(--unit)), calc(50% - var(--unit)) 50%, 0 var(--unit));
                  background-color: #A9A9A9;
                }
              }
            }
            .product-info {
              font-size: 32px;
              font-weight: 500;
              color: #393334;
              padding-right: 10px;
              transition: opacity 0.3s;
              transition-delay: 0.3s;
            }
          }
        }
      }
    }
    .qrcode {
      margin-top: -220px;
      transition: margin-top 0.3s;
      &.product-showing {
        margin-top: 56px;
      }
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 32px;
        color: #222222;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        img {
          margin-right: 9px;
        }
      }
    }
  }
}
</style>
