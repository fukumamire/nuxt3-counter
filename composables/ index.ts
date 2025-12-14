import { Ref } from 'vue'
// useXXX という名前は Nuxt / Vue のお約束
export const useCounterState = () => {
  // useState（状態を作る）'count' が同じなら どこから呼んでも同じ値
  const count = useState<number>('count', () => 0)

  return {
    // 直接変更を禁止　画面側から count を変更できなくする
    counter:readonly(count),
    countUp:countUp(count),
    countDown:countDown(count),
    Reset:Reset(count)
  }
}

const countUp = (count: Ref<number>) => () => {
  count.value++
}

// 0より大きい時だけ減らす　マイナス防止 🚫
const countDown = (count: Ref<number>) => () => {
  if (count.value > 0) {
    count.value--
  }
}

const Reset = (count: Ref<number>) => () => {
  count.value = 0
}