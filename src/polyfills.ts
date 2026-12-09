/**
 * 老版本 Chrome/Edge（90~106）运行时 API 兼容补丁。
 * 语法转译由 vite.config.ts 的 build.target: 'chrome87' 处理，
 * 这里只补构建工具无法转译的运行时 API，全部带特性检测避免覆盖原生实现。
 */

// 用 Record 视图访问原型属性，避免 tsconfig lib 不含 es2023/es2024 时的类型报错
const arrayProto = Array.prototype as unknown as Record<string, unknown>

// Array.prototype.at —— Chrome 92+
if (!arrayProto.at) {
  Object.defineProperty(Array.prototype, 'at', {
    writable: true,
    configurable: true,
    value(index: number) {
      const len = this.length
      const i = index >= 0 ? index : len + index
      return i >= 0 && i < len ? this[i] : undefined
    },
  })
}

// Array.prototype.findLast / findLastIndex —— Chrome 97+
if (!arrayProto.findLast) {
  Object.defineProperty(Array.prototype, 'findLast', {
    writable: true,
    configurable: true,
    value<T>(predicate: (item: T, index: number, arr: T[]) => unknown, thisArg?: unknown) {
      for (let i = this.length - 1; i >= 0; i--) {
        if (predicate.call(thisArg, this[i], i, this)) return this[i]
      }
      return undefined
    },
  })
}
if (!arrayProto.findLastIndex) {
  Object.defineProperty(Array.prototype, 'findLastIndex', {
    writable: true,
    configurable: true,
    value<T>(predicate: (item: T, index: number, arr: T[]) => unknown, thisArg?: unknown) {
      for (let i = this.length - 1; i >= 0; i--) {
        if (predicate.call(thisArg, this[i], i, this)) return i
      }
      return -1
    },
  })
}

// Array.prototype.toSorted / toReversed / toSpliced / with —— Chrome 110+
if (!arrayProto.toSorted) {
  Object.defineProperty(Array.prototype, 'toSorted', {
    writable: true,
    configurable: true,
    value(compareFn?: (a: unknown, b: unknown) => number) {
      return [...this].sort(compareFn)
    },
  })
}
if (!arrayProto.toReversed) {
  Object.defineProperty(Array.prototype, 'toReversed', {
    writable: true,
    configurable: true,
    value() {
      return [...this].reverse()
    },
  })
}
if (!arrayProto.toSpliced) {
  Object.defineProperty(Array.prototype, 'toSpliced', {
    writable: true,
    configurable: true,
    value(start: number, deleteCount: number, ...items: unknown[]) {
      const arr = [...this]
      arr.splice(start, deleteCount, ...items)
      return arr
    },
  })
}
if (!arrayProto.with) {
  Object.defineProperty(Array.prototype, 'with', {
    writable: true,
    configurable: true,
    value(index: number, value: unknown) {
      const len = this.length
      const i = index >= 0 ? index : len + index
      if (i < 0 || i >= len) throw new RangeError('Invalid index')
      const arr = [...this]
      arr[i] = value
      return arr
    },
  })
}

// Object.hasOwn —— Chrome 93+
if (!Object.hasOwn) {
  Object.defineProperty(Object, 'hasOwn', {
    writable: true,
    configurable: true,
    value(obj: object, key: PropertyKey) {
      return Object.prototype.hasOwnProperty.call(obj, key)
    },
  })
}

// Promise.withResolvers —— Chrome 119+
const promiseCtor = Promise as unknown as Record<string, unknown>
if (promiseCtor.withResolvers !== 'function') {
  Object.defineProperty(Promise, 'withResolvers', {
    writable: true,
    configurable: true,
    value<T>() {
      let resolve!: (value: T | PromiseLike<T>) => void
      let reject!: (reason?: unknown) => void
      const promise = new Promise<T>((res, rej) => {
        resolve = res
        reject = rej
      })
      return { promise, resolve, reject }
    },
  })
}

// globalThis.structuredClone —— Chrome 98+
// 仅用于结构化配置对象的深拷贝（不涉及 Map/Date 等特殊类型），JSON 往返足够
const globalObj = globalThis as unknown as Record<string, unknown>
if (typeof globalObj.structuredClone !== 'function') {
  globalObj.structuredClone = function structuredCloneFallback<T>(value: T): T {
    if (value === undefined) return value
    return JSON.parse(JSON.stringify(value)) as T
  }
}
