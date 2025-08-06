import { atom } from "jotai"

export const blockingAtom = atom<boolean>(false)
blockingAtom.debugLabel = 'meta/blockingAtom'

export const counterAtom = atom(0)
counterAtom.debugLabel = 'meta/counterAtom'
