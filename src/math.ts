export const add = (a: number, b: number): number => a + b
export const sub = (a: number, b: number): number => a - b
export const mul = (a: number, b: number): number => a * b

export const div = (a: number, b: number): number => {
  if (b === 0)
    throw new Error('division by zero')
  return a / b
}
