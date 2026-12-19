/** The four forms an Arabic counted noun takes: one, two, 3–10, and 11 or more. */
export interface CountForms {
  one: string
  two: string
  few: string
  many: string
  /** 100, 101, 102, 200… when it is not the same word as `many` (مائة يوم, not مائة يومًا). */
  other?: string
}

const rules = new Intl.PluralRules('ar')

/** The phrase for `n`, with the number written only where Arabic writes it ("يومان", not "2 يومان"). */
export function arabicCount(n: number, f: CountForms): string {
  const c = rules.select(n)
  if (c === 'one') return f.one
  if (c === 'two') return f.two
  return `${n} ${c === 'few' ? f.few : c === 'many' ? f.many : (f.other ?? f.many)}`
}
