import { describe, expect, it } from 'vitest'
import en from './en.json'
import hi from './hi.json'

describe('translation resources', () => {
  it('contains a Hindi translation for every English key', () => {
    expect(Object.keys(hi).sort()).toEqual(Object.keys(en).sort())
    expect(Object.values(hi).every((value) => typeof value === 'string' && value.length > 0)).toBe(true)
  })
})
