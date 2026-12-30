<script setup>
// 文字型 Dialog => 用於同意書底部需要與用戶互動
// mask 太大需要使用 overflow: hidden 修飾畫面
import closeIcon from "../../assets/closeIcon.svg";
import tick from "../../assets/tick.svg";

const props = defineProps({
  header: String,
  infoList: Array,
  dialogImage: String,
  dialogStyle: Object,
  tipToggle: Boolean,
  toggleButton: Boolean,
});
const emit = defineEmits(["closeModal", "agreeButton"]);

function clickMask() {
  // 點擊到遮罩的訊息傳遞到父元件
  emit("closeModal");
}

function agreeButton() {
  emit("closeModal");
  emit("agreeButton")
}
</script>

<template>
  <div class="modal" :style="{ paddingTop: dialogStyle?.marginTop }">
    <div
      class="mask"
      @click="clickMask"
      :style="{ marginTop: '-' + dialogStyle?.marginTop }"
    ></div>
    <div class="modal-content" :style="{ width: dialogStyle?.dialogWidth }">
      <div class="header">{{ header }}</div>
      <div class="info-wrapper">
        <ul class="info-content">
          <!-- 展示用範例文字，正式使用時請換成場域自己的同意書 -->
          <li>感謝您使用拍貼機。以下為展示用的個人資料同意書範例，本展示版不會蒐集或傳送您的個人資料。</li>
          <li><h2 style="font-size: 42px;">蒐集個人資料告知事項</h2>為了將照片寄送給您，本服務會請您提供電子郵件地址。</li>
          <li>一、蒐集目的：寄送您在拍貼機拍攝的照片。</li>
          <li>二、資料類別：電子郵件地址與您拍攝的照片。</li>
          <li>三、利用期間與方式：僅於寄送照片所需的期間內使用，不另作其他用途。</li>
          <li>四、您可以就自己的個人資料行使以下權利：
            <div>&nbsp;&nbsp;&nbsp;&nbsp;1. 查詢或請求閱覽。</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;2. 請求製給複製本。</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;3. 請求補充或更正。</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;4. 請求停止蒐集、處理及利用。</div>
            <div>&nbsp;&nbsp;&nbsp;&nbsp;5. 請求刪除。</div>
          </li>
          <li>五、您可以自由選擇是否提供資料；若不提供，將無法以電子郵件收到照片。</li>
          <li><h2 style="font-size: 42px;">個人資料之同意提供</h2></li>
          <li>本人已了解上述告知事項，並同意提供個人資料作為寄送照片之用。</li>
          <div class="consent-wrapper">
            <button type="button" @click="agreeButton">
              <img :src="tick" alt="" v-if="toggleButton" />
            </button>
            <div>我同意</div>
            <span class="T1-color">個人資料提供同意書</span
            >
          </div>
        </ul>
      </div>
      <button class="close-dialog_btn" @click="clickMask">
        <img :src="closeIcon" alt="" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal {
  position: absolute;
  z-index: 9999;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  .modal-content {
    position: absolute;
    top: 42px;
    width: 905px;
    height: 1313px;
    border-radius: 10px 10px 0 0;
    background: linear-gradient(to bottom, #84DADE 0, #84DADE 20px, #FFFFFF 20px, #FFFFFF 100%);

    .header {
      font-size: 48px;
      font-family: Noto Sans TC;
      font-weight: 700;
      color: #333333;
      width: 100%;
      display: flex;
      justify-content: center;
      margin-top: 40px;
      margin-bottom: 40px;
    }
    .info-wrapper {
      width: 100%;
      height: 1096px;
      font-family: Noto Sans TC;
      font-weight: 400;
      font-size: 32px;
      color: #333333;
      display: flex;
      justify-content: center;
      .info-content {
        width: 700px;
        padding-right: 30px;
        padding-left: 30px;
        overflow-y: scroll;
        li {
          margin-top: 45px;
          margin-bottom: 30px;
          &:first-of-type {
            margin-top: 0;
          }
        }
        .consent-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 36px;
          line-height: 36px;
          font-family: Noto Sans TC;
          padding-top: 30px;
          border-top: 1px solid #C4C4C4;

          button {
            width: 22px;
            height: 22px;
            background-color: transparent;
            border: 2.5px solid #333333;
            margin-right: 10px;
            display: flex;
            justify-content: center;

            img {
              background-color: #67D5D9;
              width: 18px;
              height: 18px;
            }
          }
        }
      }
    }
    .close-dialog_btn {
      position: absolute;
      top: 650px;
      right: -40px;
      width: 80px;
      height: 80px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      background-color: #FFFFFF;
      border: none;
    }
  }
  .mask {
    position: absolute;
    width: 100%;
    min-height: 1920px;
    height: 100%;
    background-color: #00000066;
  }
}
.T1-color {
  color: #002BFF;
}
</style>
