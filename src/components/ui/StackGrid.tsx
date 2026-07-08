import { stack, type StackItem } from '@/constants/stack'
import { Tooltip } from './Tooltip'

function stackIconUrl(item: StackItem) {
  if (item.src) return item.src
  return `https://cdn.simpleicons.org/${item.icon}/${item.color}`
}

export function StackGrid() {
  return (
    <ul className="about-stack">
      {stack.map((item) => (
        <li key={item.id} className="about-stack__item" data-stack={item.id}>
          <Tooltip label={item.label} placement="cursor">
            <span className="about-stack__icon-wrap">
              <img
                src={stackIconUrl(item)}
                alt=""
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="about-stack__icon"
              />
            </span>
          </Tooltip>
        </li>
      ))}
    </ul>
  )
}
