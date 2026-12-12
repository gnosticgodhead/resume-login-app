import { createCn } from "cn/config"

/**
 * Склейка классов с учётом токенов темы из DESIGN.md.
 * Без этого cn принимает text-body / text-button за цвет текста
 * и выкидывает соседний text-primary-foreground.
 */
export const cn = createCn({
  extend: {
    theme: {
      text: ["large-title", "title", "body", "button", "code", "subhead", "caption"],
      radius: ["button", "field", "cell", "folder"],
      spacing: ["gutter", "control"],
    },
  },
})
