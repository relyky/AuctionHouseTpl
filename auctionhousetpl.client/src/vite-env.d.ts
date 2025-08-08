/// <reference types="vite/client" />

interface ILabelCode {
  label: string
  code: string
}

interface IBidder {
  bidderNum: string
  bidderName: string
  emailAddr: string
  phoneNum: string
  enable: string
}

type IAccountState = IBidder
