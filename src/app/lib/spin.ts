import { Nation, nations } from "./nations"

const delays = [50, 50, 60, 70, 80, 90, 100, 120, 140, 160, 180, 210, 240, 280, 320, 370, 420]

export function spinWheel(
  onTick: (nation: Nation) => void,
  onFinish: (nation: Nation) => void
) {
  let i = 0

  const tick = () => {
    const random = nations[Math.floor(Math.random() * nations.length)]
    onTick(random)
    i++
    if (i < delays.length) {
      setTimeout(tick, delays[i])
    } else {
      onFinish(random)
    }
  }

  setTimeout(tick, delays[0])
}