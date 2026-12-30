<script setup>
import { ref, watch, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";

import aboutDot from "../assets/about-dot.svg";
import mallLogo from "../assets/mall-logo.svg";
import BrandGuide from "../assets/home/BrandGuide.svg";
import OnlineShop from "../assets/home/OnlineShop.svg";
import RecommendedBrand from "../assets/home/RecommendedBrand.svg";
import PhotoBooth from "../assets/home/PhotoBooth.svg";
import banner001 from "../assets/banner/banner001.svg";
import banner002 from "../assets/banner/banner002.svg";
import banner003 from "../assets/banner/banner003.svg";
import aboutKiosk from "../assets/about/kiosk.svg";
import aboutData from "../assets/about/data.svg";
import aboutChat from "../assets/about/chat.svg";

import { getBanner } from "../api/apiBanner";

import "swiper/css";

const modules = [Autoplay];

const router = useRouter();

const featureList = [
  { name: "互動導覽", image: aboutKiosk },
  { name: "數據報表", image: aboutData },
  { name: "線上小助手", image: aboutChat },
];

const featureTarget = [
  ["推薦品牌與商品", "趣味互動功能", "點擊紀錄"],
  ["報表模組", "分群標籤", "活動成效"],
  ["全天候回覆", "問答紀錄管理", "可調整介面"],
];

const portalList = [
  {
    name: "品牌導覽",
    nameEn: "BRAND GUIDE",
    image: BrandGuide,
    link: "/BrandGuide",
    fontSize: "36px",
  },
  {
    name: "品牌推薦",
    nameEn: "RECOMMENDED BRAND",
    image: RecommendedBrand,
    link: "/Recommendation",
    fontSize: "36px",
  },
  {
    name: "線上購物",
    nameEn: "ONLINE SHOP",
    image: OnlineShop,
    link: "/OnlineShop",
    fontSize: "24px",
  },
  {
    name: "拍貼機",
    nameEn: "PHOTO BOOTH",
    image: PhotoBooth,
    link: "/Sticker",
    fontSize: "36px",
  },
];

const slideList = [
  { type: "image", src: banner001, delay: 5000 },
  { type: "image", src: banner002, delay: 5000 },
  { type: "image", src: banner003, delay: 5000 },
];
const bonusCount = ref(0)
const bannerList = ref(["", ""]);
const slideCustomDelay = ref([]);

// 小白點的初始位置
const position = ref({ x: 936, y: 1420 });

// 是否正在拖動
const isDragging = ref(false);

// 用來記錄上一次觸控點的位置
const lastTouch = ref({ x: 0, y: 0 });

const isDialogOpen = ref(false);

const retSwipe = ref(null);

const retIndex = ref(0); // 彈窗當前索引值

const retComeon = ref(false)

const targetDOM = ref({
  0: "",
  1: "",
  2: "",
});

const qrcodeValue = ref("");

async function apiGetBanner() {
  try {
    const response = await getBanner();
    console.log(response.data)
    slideList.value = response.data;
  } catch (err) {
    console.error(err);
  }
}

// 開始觸控
const startDrag = (event) => {
  isDragging.value = true;

  // 獲取觸控點的初始位置
  const touch = event.touches[0];
  lastTouch.value = { x: touch.clientX, y: touch.clientY };
};

// 拖動過程
const onDrag = (event) => {
  if (!isDragging.value) return;

  const touch = event.touches[0];
  const deltaX = touch.clientX - lastTouch.value.x;
  const deltaY = touch.clientY - lastTouch.value.y;

  position.value.x += deltaX;
  position.value.y += deltaY;

  lastTouch.value = { x: touch.clientX, y: touch.clientY }; // 更新觸控點位置
};

// 結束觸控
const stopDrag = () => {
  isDragging.value = false;
};

const emitSwipe = (element, onSwipe) => {
  let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (event) => {
    touchStartX = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    touchEndX = event.changedTouches[0].clientX;
    const deltaX = touchEndX - touchStartX;
    const swipeThreshold = 30;

    if (Math.abs(deltaX) > swipeThreshold) {
      if (deltaX > 0) {
        onSwipe("right");
      } else {
        onSwipe("left");
      }
    }
  };

  element.addEventListener("touchstart", handleTouchStart);
  element.addEventListener("touchend", handleTouchEnd);

  return () => {
    element.removeEventListener("touchstart", handleTouchStart);
    element.removeEventListener("touchend", handleTouchEnd);
  };
};

// 滑動事件的邏輯
const swipeElement = ref(null);

const handleSwipe = (direction) => {
  if (direction === "left") {
    // 左滑邏輯
    if (retIndex.value === 2) {
      retIndex.value = 0;
    } else {
      retIndex.value++;
    }
  } else if (direction === "right") {
    // 右滑邏輯
    if (retIndex.value === 0) {
      retIndex.value = 2;
    } else {
      retIndex.value--;
    }
  }
};

function clickShowDialog() {
  const amount = 3
  isDialogOpen.value = !isDialogOpen.value;
  for(let i=0;i<=amount;i++) {

    setTimeout(() => {
      retIndex.value = i % amount
    }, i*300);
    setTimeout(() => {
      retComeon.value = true
    }, amount*300 + 300)
  }
  changeTargetText();
}

function clickCloseDialog() {
  isDialogOpen.value = false;
  retComeon.value = false
  retIndex.value = 0
}

function clickFeature(index) {
  retIndex.value = index;
}

function clickLink(path) {
  router.push({
    path: path,
  });
}

function clickBonus() {
  bonusCount.value++
  console.log(bonusCount.value)
  if(bonusCount.value >= 10) {
    window.location.reload();
  }
}

function onSlideChange(e) {
  const currentIndex = e.realIndex;
  const currentDelay = slideCustomDelay.value[currentIndex];

  // 动态更改 autoplay delay
  e.params.autoplay.delay = currentDelay || 5000;
  e.autoplay.start();

  // 暫停所有視頻
  const allVideos = document.querySelectorAll("video");
  allVideos.forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });

  // 播放當前視頻
  const activeVideo = document.getElementById(`video${currentIndex}`);
  if (activeVideo) {
    activeVideo.play();
  }
}

function changeTargetText() {
  targetDOM.value = {
    0: "",
    1: "",
    2: "",
  };
  const guideSpeed = 50;
  let timeoutIDs = []; // 用於存儲所有 timeout 的 ID
  const clearAllTimeouts = () => {
    timeoutIDs.forEach((id) => clearTimeout(id));
    timeoutIDs = []; // 清空 ID 數組
  };
  const updateTargetDOM = (targetArray, sourceArray, guideSpeed, index) => {
    const source = sourceArray[index];

    for (let i = 0; i < source.length; i++) {
      const timeoutID = setTimeout(() => {
        targetArray[index] += source[i]; // 更新內容
      }, i * guideSpeed);

      timeoutIDs.push(timeoutID); // 將 timeout ID 存起來
    }
  };

  const startAnimation = () => {
    clearAllTimeouts(); // 執行前清除之前的動畫

    const targetTexts = featureTarget[retIndex.value]; // 獲取數據來源
    targetDOM.value = ["", "", ""]; // 重置目標 DOM 值

    targetTexts.forEach((_, index) => {
      updateTargetDOM(targetDOM.value, targetTexts, guideSpeed, index);
    });
  };
  startAnimation()
}

let cleanup;
onMounted(() => {
  apiGetBanner()
  slideList.forEach((e, i) => {
    slideCustomDelay.value.push(e.delay);
  });
  if (retSwipe.value) {
    cleanup = emitSwipe(retSwipe.value, handleSwipe);
  }
});
onUnmounted(() => {
  cleanup && cleanup();
});

watch(retIndex, (newValue) => {
  changeTargetText();
});
</script>
<template>
  <div class="home">
    <button class="bonus-btn" type="button" @click="clickBonus"></button>
    <div
      class="draggable-dot"
      :style="{ left: position.x + 'px', top: position.y + 'px' }"
      @touchstart.passive="startDrag"
      @touchmove.passive="onDrag"
      @touchend="stopDrag"
      @touchcancel="stopDrag"
      @click="clickShowDialog"
    >
      <img class="dot-image" :src="aboutDot" alt="" />
      <div class="draggable-scribe">關於系統</div>
    </div>
    <div class="mask" v-if="isDialogOpen"></div>
    <div
      class="dot-content"
      :style="{
        transform: isDialogOpen ? 'scale(1)' : 'scale(0.3)',
        opacity: isDialogOpen ? '1' : '0',
      }"
    >
      <div class="header">
        <img :src="mallLogo" alt="" />
        <div class="title">
          這是一套商場互動導覽機台的展示版。畫面中的商場、品牌與商品皆為虛構，僅用來示範操作流程。
        </div>
      </div>
      <ul class="ret-wrapper" ref="retSwipe">
        <li
          :class="{
            active: retIndex === index,
            prev: retIndex === index - 1 || (index === 0 && retIndex === 2),
            next: retIndex === index + 1 || (index === 2 && retIndex === 0),
          }"
          v-for="(feature, index) in featureList"
        >
          <button type="button" @click="clickFeature(index)">
            <img :src="feature.image" alt="" />
          </button>
        </li>
      </ul>
      <div class="project-name" :style="{ height: retComeon ?'40px':'100px'}">
        <div
          class="feature-name"
          v-for="(feature, index) in featureList"
          :style="{ opacity: retIndex === index ? '1' : '0',
            fontSize: retComeon ? '36px' : '80px',
            lineHeight: retComeon ? '40px' : '100px'
          }"
        >
          {{ feature.name }}
        </div>
      </div>
      <!-- project-intro 的自動適應高度要手動調整 -->
      <div
        class="project-intro"
        :style="{ height: retIndex === 0 ? '136px' : '68px',
          opacity: retComeon ?'1':'0'
         }"
      >
        <div class="intro" :style="{ opacity: retIndex === 0 ? '1' : '0' }">
          在商場或活動現場使用的直立式觸控機台，把品牌導覽、品牌推薦、線上購物與拍貼機整合在同一個畫面，讓顧客自己操作就能找到想要的資訊
        </div>
        <div class="intro" :style="{ opacity: retIndex === 1 ? '1' : '0' }">
          把現場操作的點擊紀錄整理成容易閱讀的圖表，幫助營運人員了解哪些功能與品牌最常被點選
        </div>
        <div class="intro" :style="{ opacity: retIndex === 2 ? '1' : '0' }">
          以對話的方式回答樓層、營業時間、停車等常見問題，並支援語音輸入
        </div>
      </div>
      <ul class="project-target" :style="{ opacity: retComeon ?'1':'0'}">
        <li v-for="(target, index) in featureTarget[retIndex]">
          <div class="target" :style="{ maxWidth: target.length * 27 + 'px' }">
            <div class="target-len">{{ target }}</div>
            <div class="replace-target">
              {{ targetDOM[index] }}
            </div>
          </div>
        </li>
      </ul>
      <button class="close-btn" type="button" @click="clickCloseDialog">
        <div class="cross"></div>
        關閉
      </button>
    </div>
    <swiper
      class="swiper"
      :loop="true"
      :modules="modules"
      :allowTouchMove="true"
      :autoplay="{
        delay: 5000,
      }"
      @slideChange="onSlideChange"
      v-if="slideList.length"
    >
      <swiper-slide v-for="(slide, index) in slideList">
        <img :src="slide.src" alt="" v-if="slide.type === 'image'" />
        <div class="video-wrapper" v-if="slide.type === 'video'">
          <video :id="'video' + index" preload="auto" muted>
            <source :src="slide.src" type="video/mp4" />
          </video>
        </div>
      </swiper-slide>
    </swiper>
    <ul class="portal">
      <!-- <li>
        <button
          class="rect"
          type="button"
          @click="clickLink(portalList[0].link)"
        >
          <div class="rect-wrapper">
            <img :src="portalList[0].image" alt="" />
            <div>
              <div class="name">{{ portalList[0].name }}</div>
              <div class="name-en">{{ portalList[0].nameEn }}</div>
            </div>
          </div>
        </button>
      </li> -->
      <li>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[0].link)"
        >
          <img :src="portalList[0].image" alt="" />
          <div class="name">{{ portalList[0].name }}</div>
          <div class="name-en">{{ portalList[0].nameEn }}</div>
        </button>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[1].link)"
        >
          <img :src="portalList[1].image" alt="" />
          <div class="name">{{ portalList[1].name }}</div>
          <div class="name-en">{{ portalList[1].nameEn }}</div>
        </button>
      </li>
      <li>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[2].link)"
        >
          <img :src="portalList[2].image" alt="" />
          <div class="name">{{ portalList[2].name }}</div>
          <div class="name-en" style="--unit: 24px">
            {{ portalList[2].nameEn }}
          </div>
        </button>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[3].link)"
        >
          <img :src="portalList[3].image" alt="" />
          <div class="name">{{ portalList[3].name }}</div>
          <div class="name-en">{{ portalList[3].nameEn }}</div>
        </button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.home {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .bonus-btn {
    position: absolute;
    z-index: 999999;
    top: 50px;
    left: 43px;
    width: 25px;
    height: 50px;
    background-color: transparent;
  }
  .draggable-dot {
    position: absolute;
    z-index: 999;
    width: 136px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    img {
      width: 120px;
      // height: 120px;
    }
    .draggable-scribe {
      font-family: SourceHanSerifTC;
      font-weight: 900;
      font-size: 24px;
      color: #4197b9;
      margin-top: 4px;
    }
  }
  .mask {
    position: absolute;
    z-index: 1000;
    top: 180px;
    width: 100%;
    height: calc(100vh - 510px);
    background: #00000066;
  }
  .dot-content {
    position: absolute;
    z-index: 1001;
    width: 1000px;
    height: 1157px;
    background-color: #ffffff;
    border-radius: 10px;
    box-shadow: -8px 8px 24px 0px #0000001f;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: transform 0.3s;
    .header {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin-top: 48px;
      margin-left: 60px;
      margin-right: 60px;
      .title {
        font-family: Noto Sans TC;
        font-weight: 500;
        font-size: 24px;
        letter-spacing: 0.92px;
        color: #333333;
        margin-top: 48px;
        line-height: 33.6px;
      }
    }
    .ret-wrapper {
      display: flex;
      align-items: end;
      width: calc(100% - 120px);
      margin-top: 48px;
      margin-right: 60px;
      margin-left: 60px;
      height: 260px;
      li {
        position: absolute;
        transition: left 0.3s, right 0.3s, opacity 0.3s;
        &.active {
          left: 320px;
          z-index: 2;
          opacity: 1;
          button {
            img {
              height: 260px;
            }
          }
        }
        &.prev {
          left: 730px;
          z-index: 1;
          opacity: 0.4;
        }
        &.next {
          left: 60px;
          z-index: 1;
          opacity: 0.4;
        }
        button {
          background-color: transparent;
          img {
            height: 140px;
            transition: height 0.3s;
          }
        }
      }
    }
    .project-name {
      display: flex;
      justify-content: center;
      height: 40px;
      margin-top: 48px;
      transition: height 0.3s;
      .feature-name {
        position: absolute;
        font-weight: 700;
        letter-spacing: 4px;
        color: #67d5d9;
        transition: opacity 0.3s, font-size 0.3s;
      }
    }
    .project-intro {
      position: relative;
      width: calc(100% - 120px);
      margin-top: 36px;
      margin-right: 60px;
      margin-left: 60px;
      font-family: Noto Sans TC;
      font-weight: 500;
      font-size: 24px;
      letter-spacing: -0.48px;
      transition: height 0.3s, opacity 0.3s;
      .intro {
        position: absolute;
        transition: opacity 0.3s;
        line-height: 33.6px;
      }
    }
    .project-target {
      width: calc(100% - 120px);
      display: flex;
      justify-content: space-between;
      margin-top: 36px;
      transition: opacity 0.3s;
      li {
        height: 48px;
        display: flex;
        justify-content: center;
        align-items: center;
        .target {
          display: inline-block;
          height: 48px;
          display: flex;
          align-items: center;
          font-family: Noto Sans TC;
          font-weight: 700;
          font-size: 24px;
          line-height: 27.12px;
          letter-spacing: 0.48px;
          color: #67d5d9;
          width: fit-content;
          border-left: 8px solid #67d5d9;
          padding-left: 12px;
          box-sizing: border-box;
          white-space: nowrap;
          transition: max-width 0.3s;
          .target-len {
            opacity: 0;
          }
          .replace-target {
            position: absolute;
          }
        }
      }
    }
    .qrcode {
      position: absolute;
      bottom: 60px;
    }
    .close-btn {
      position: absolute;
      bottom: 20px;
      display: flex;
      align-items: center;
      font-family: Noto Sans TC;
      font-weight: 500;
      font-size: 32px;
      color: #a9a9a9;
      background-color: transparent;
      .cross {
        --unit: 2px;
        width: 27px;
        height: 27px;
        clip-path: polygon(
          var(--unit) 0,
          50% calc(50% - var(--unit)),
          calc(100% - var(--unit)) 0,
          100% var(--unit),
          calc(50% + var(--unit)) 50%,
          100% calc(100% - var(--unit)),
          calc(100% - var(--unit)) 100%,
          50% calc(50% + var(--unit)),
          var(--unit) 100%,
          0 calc(100% - var(--unit)),
          calc(50% - var(--unit)) 50%,
          0 var(--unit)
        );
        background-color: #a9a9a9;
        margin-right: 12px;
      }
    }
  }
  .swiper {
    width: 100%;
    height: 608px;
    .swiper-slide {
      display: flex;
      align-items: end;
      img {
        width: 100%;
        // aspect-ratio: 135/76;
      }
      .video-wrapper {
        background-color: black;
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
  }
  .portal {
    width: 100%;
    height: calc(100% - 1118px);
    // display: grid;
    // column-gap: 24px;
    // row-gap: 24px;
    // grid-template-columns: repeat(2, 1fr);
    // grid-auto-flow: dense;
    // background-color: #444444;
    li {
      width: 100%;
      height: calc((100vh - 510px - 1080px * 76 / 135) / 2);
      display: flex;
      border-bottom: 1px solid #a9a9a9;
      button {
        background-color: #ffffff;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        &.rect {
          width: 100%;
          height: 353px;
          border-bottom: 1px solid #a9a9a9;
          .rect-wrapper {
            display: flex;
            img {
              margin-right: 36px;
            }
          }
        }
        &.square {
          width: 50%;
          height: 100%;
          &:not(:last-of-type) {
            border-right: 1px solid #a9a9a9;
          }
        }
        .name {
          font-family: "SourceHanSerifTC";
          font-weight: 700;
          font-size: 48px;
          letter-spacing: 9.6px;
          color: #333333;
        }
        .name-en {
          --unit: 36px;
          font-family: "SourceHanSerifTC";
          font-weight: 500;
          font-size: var(--unit);
          letter-spacing: 1.44px;
          color: #333333;
        }
      }
    }
  }
}
</style>
